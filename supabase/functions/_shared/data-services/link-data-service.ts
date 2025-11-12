import { PostgresJsDatabase } from 'npm:drizzle-orm/postgres-js';

import { CreateLink } from "../models/create-link.ts";
import { GetLinkResponse } from "../models/get-link-response.ts";
import { Asset } from "../models/asset.ts";
import { ABTestItem } from "../models/ab-test-item.ts";
import { LinkDatabaseFormat } from "../models/link-database-format.ts";
import { ExpandedLinkDatabaseFormat } from "../models/expanded-link-database-format.ts";

import * as schema from "../schema.ts";
import { abTest, abTestItem, asset, link, linkActivity, linkSecurity, linkVisit, opengraphMetadata, spaces, twitterCardMetadata } from "../schema.ts";
import { and, asc, eq, gt } from "npm:drizzle-orm/expressions";

export class LinkDataService {

    public readonly MIN_UUID: string = "00000000-0000-0000-0000-000000000000";

    private database: PostgresJsDatabase<typeof schema>;

    constructor(database: PostgresJsDatabase<typeof schema>) {
        this.database = database;
    }

    public async getSpacesForUser(userId: string): Promise<string[]> {
        const spaces = await this.database.query.spaces.findMany({
            columns: {
                space_name: true,
            },
            where: (spaces, { eq }) => eq(spaces.user_id, userId),
        });
        return spaces.map((space) => space.space_name);
    }

    public async createSpaceForUser(userId: string, spaceName: string): Promise<string> {
        const createSpaceResponse = await this.database.insert(spaces).values({
            user_id: userId,
            space_name: spaceName,
        }).returning({spaceName: spaces.space_name});
        return createSpaceResponse[0].spaceName;
    }

    public async getSpaceOwner(spaceName: string) {
        const space = await this.database.query.spaces.findFirst({
            where: (spaces, { eq }) => eq(spaces.space_name, spaceName),
        });
        return space!.user_id;
    }

    public async getLink(spaceName: string, landingLink: string): Promise<GetLinkResponse[]> {
        const linkResponse = await this.database.query.link.findMany({
            with: {
                asset: {
                    with: {
                        opengraphMetadata: true,
                        twitterCardMetadata: true,
                    },
                    where: eq(asset.is_active, true),
                },
            },
            where: and(
                eq(link.space_name, spaceName),
                eq(link.landing_link, landingLink),
            ),
        });

        return linkResponse;
    }

    public async getLinkWithExpandedInfo(linkId: string) {
        const linkResponse = await this.database.query.link.findFirst({
            with: {
                asset: {
                    columns: {
                        id: true,
                        asset_url: true,
                        is_active: true,
                    },
                },
                abTest: {
                    with: {
                        abTestItem: {
                            columns: {
                                asset_id: true,
                                start_at: true,
                                end_at: true,
                            }
                        },
                    },
                    columns: {
                        start_at: true,
                        end_at: true,
                    }
                },
                linkSecurity: {
                    columns: {
                        link_passcode: true,
                        access_start_at: true,
                        access_end_at: true,
                    }
                },
                linkActivity: {
                    columns: {
                        user_action: true,
                        performed_at: true,
                    }
                }
            },
            where: eq(link.id, linkId),
        }) as ExpandedLinkDatabaseFormat;

        return {
            linkId: linkResponse.id,
            spaceName: linkResponse.space_name,
            landingLink: `passthru.ai/${linkResponse.space_name}/${linkResponse.landing_link}`,
            linkTitle: linkResponse.link_title,
            redirectLink: linkResponse.redirect_link,
            created: linkResponse.created_at,
            lastModified: linkResponse.modified_at,
            lastClicked: linkResponse.last_visited_at,
            assets: linkResponse.asset.map((asset) => {
                return {
                    assetUrl: asset.asset_url,
                    isActive: asset.is_active,
                }
            }),
            abTest: linkResponse.abTest.map((abTest) => {
                return {
                    startAt: abTest.start_at,
                    endAt: abTest.end_at,
                    abTestItems: abTest.abTestItem.map((abTestItem) => {
                        return {
                            startAt: abTestItem.start_at,
                            endAt: abTestItem.end_at,
                            assetUrl: linkResponse.asset.filter((asset) => asset.id == abTestItem.asset_id)[0].asset_url,
                        };
                    })
                };
            }),
            linkSecurity: {
                passcode: linkResponse.linkSecurity?.passcode,
                accessStartAt: linkResponse.linkSecurity?.access_start_at,
                accessEndAt: linkResponse.linkSecurity?.access_end_at,
            },
            linkActivity: linkResponse.linkActivity.map((linkActivity) => {
                return {
                    userAction: linkActivity.user_action,
                    performedAt: linkActivity.performed_at,
                };
            }),
        };
    }

    public async getLinksWithBasicInfo(userId: string, linkKeyId: string | null, count: number) {
        const formattedLinkKeyId = linkKeyId ? linkKeyId : this.MIN_UUID;
        const linkResponse = await this.database.select().from(spaces).leftJoin(
            link, eq(link.space_name, spaces.space_name)
        ).where(
            and(eq(spaces.user_id, userId), gt(link.id, formattedLinkKeyId))
        ).limit(
            count
        ).orderBy(
            asc(link.id)
        );

        return linkResponse.map((link) => {
            const extractedLink = link.link as LinkDatabaseFormat;
            return {
                created: extractedLink.created_at,
                landingLink: `passthru.ai/${link.spaces.space_name}/${extractedLink.landing_link}`,
                lastClicked: extractedLink.last_visited_at,
                lastModified: extractedLink.modified_at,
                linkId: extractedLink.id,
                linkTitle: extractedLink.link_title,
                redirectLink: extractedLink.redirect_link,
            };
        });
    }

    public async getRedirectLink(spaceName: string, landingLink: string): Promise<string> {
        const { redirectLink } = (await this.database.select({
            redirectLink: link.redirect_link,
        }).from(link).where(
            and(
                eq(link.space_name, spaceName),
                eq(link.landing_link, landingLink),
            )
        ))[0];
        return redirectLink;
    }

    public async createLink(createLink: CreateLink) {
        const linkId = await this.database.transaction(async (transaction) => {
            const insertLinkResponse = await transaction.insert(link).values({
                space_name: createLink.spaceName,
                landing_link: createLink.landingLink,
                link_title: createLink.linkTitle,
                redirect_link: createLink.redirectLink,
            }).returning({ linkId: link.id });

            const linkId = insertLinkResponse[0].linkId;

            const insertAssetsResponse = await transaction.insert(asset).values(createLink.assets.map(
                (asset: Asset) => { return {
                    link_id: linkId,
                    asset_prompt: asset.assetPrompt,
                    asset_url: asset.assetUrl,
                    is_active: asset.isActive,
                };}
            )).returning({ assetId: asset.id, assetUrl: asset.asset_url });

            await transaction.insert(opengraphMetadata).values(insertAssetsResponse.map(
                (assetResponse: { assetId: string, assetUrl: string }) => { return {
                    asset_id: assetResponse.assetId,
                    og_title: createLink.linkTitle,
                    og_type: "website",
                    og_image: assetResponse.assetUrl,
                    og_url: `https://passthru.ai/${createLink.spaceName}/${createLink.landingLink}`,
                };}
            ));

            await transaction.insert(twitterCardMetadata).values(insertAssetsResponse.map(
                (assetResponse: { assetId: string, assetUrl: string }) => { return {
                    asset_id: assetResponse.assetId,
                    twitter_card_type: "summary_large_image",
                    twitter_title: createLink.linkTitle,
                    twitter_image: assetResponse.assetUrl,
                };}
            ));

            if (createLink.abTest) {
                const abTestId = (await transaction.insert(abTest).values({
                    link_id: linkId,
                    start_at: createLink.abTest.startAt,
                    end_at: createLink.abTest.endAt,
                }).returning({ abTestId: abTest.id }))[0].abTestId;

                const abTestAssetUrls = createLink.abTest.abTestItems.map(
                    (abTestItem: ABTestItem) => abTestItem.assetUrl
                );
                const abTestAssetIds = insertAssetsResponse.filter(
                    (asset: {assetId: string, assetUrl: string}) => abTestAssetUrls.includes(asset.assetUrl)
                ).map((asset: { assetId: string, assetUrl: string}) => asset.assetId);

                const abTestItemsToInsert : { assetId: string, startAt: Date, endAt: Date }[] = [];
                for (let i = 0; i < createLink.abTest.abTestItems.length; i++) {
                    abTestItemsToInsert.push({
                        assetId: abTestAssetIds[i],
                        startAt: createLink.abTest.abTestItems[i].startAt,
                        endAt: createLink.abTest.abTestItems[i].endAt,
                    });
                }

                await transaction.insert(abTestItem).values(
                    abTestItemsToInsert.map((abTestItem: { assetId: string, startAt: Date, endAt: Date }) => { return {
                            ab_test_id: abTestId,
                            asset_id: abTestItem.assetId,
                            start_at: abTestItem.startAt,
                            end_at: abTestItem.endAt,
                        }
                    }
                ));
            }
            
            if (createLink.linkSecurity) {
                await transaction.insert(linkSecurity).values({
                    link_id: linkId,
                    link_passcode: createLink.linkSecurity.linkPasscode,
                    access_start_at: createLink.linkSecurity.accessStartAt,
                    access_end_at: createLink.linkSecurity.accessEndAt,
                });
            }

            await transaction.insert(linkActivity).values({
                user_id: createLink.user.id,
                link_id: linkId,
                user_action: 'Created',
            });

            return linkId;
        });
        
        return {linkId: linkId};
    }

    public async visitLink(spaceName: string, landingLink: string, now: Date) {
        const { linkId } = (await this.database.select({ linkId: link.id }).from(link).where(
            and(eq(link.space_name, spaceName), eq(link.landing_link, landingLink))
        ))[0];
        await this.database.transaction(async (transaction) => {
            await transaction.update(link).set(
                { last_visited_at: new Date(now) }
            ).where(eq(link.id, linkId));
            await transaction.insert(linkVisit).values({
                link_id: linkId,
            })
        });
    }

}