import Image from "next/image";

import {
	DiscordPreviewValidator,
	FacebookOpengraphPreviewValidator,
	ImessagePreviewValidator,
	LinkInput,
	LinkedInPreviewValidator,
	OpengraphProps,
	RedditPreviewValidator,
	SlackPreviewValidator,
	TelegramPreviewValidator,
	TwitterCardPreviewValidator,
	TwitterCardProps,
	WhatsappPreviewValidator
} from "@/components/ui/preview-validator-previews";

import { extractMetadataTags } from "@/utils/preview";

type SearchParams = Promise<{ url: string }>;

export default async function PreviewValidatorPage(props: {
	searchParams: SearchParams,
}) {
		const searchParams = await props.searchParams;
		const url = searchParams.url ? decodeURIComponent(searchParams.url) : "https://passthru.ai";
		const urlMetadata = await extractMetadataTags(url);

    return (
			<>
				<span>
					<div
						className="flex flex-col items-center w-full shadow-lg py-4"
					>
						<div className="relative h-full min-h-[25px] w-[126px]">
							<Image
								alt="Passthru Logo"
								fill
								src="https://static.passthru.ai/passthru-logo-black.png"
								style={{ objectFit: "contain" }}
							/>
						</div>
						<text className="text-xs font-light text-gray-500">PREVIEW VALIDATOR</text>
					</div>
				</span>
				<span className="flex justify-center items-center py-14">
					<div className="max-w-xl">
						<LinkInput url={url}/>
					</div>
				</span>
        <div className="base:w-full md:max-w-[50%] overflow-y-scroll bg-gray-100">
            <FacebookOpengraphPreviewValidator
							opengraphMetadata={urlMetadata.ogTags as OpengraphProps}
							url={url}
            />
            <TwitterCardPreviewValidator
							twitterCardMetadata={urlMetadata.twitterCardTags as TwitterCardProps}
							url={url}
						/>
            <LinkedInPreviewValidator
							opengraphMetadata={urlMetadata.ogTags as OpengraphProps}
							url={url}
						/>
            <SlackPreviewValidator
							favicon={"https://passthru.ai/favicon.ico"}
							opengraphMetadata={urlMetadata.ogTags as OpengraphProps}
							url={url}
						/>
            <TelegramPreviewValidator
							opengraphMetadata={urlMetadata.ogTags as OpengraphProps}
							url={url}
						/>
						<WhatsappPreviewValidator
							opengraphMetadata={urlMetadata.ogTags as OpengraphProps}
							url={url}
							title={urlMetadata.title!}
						/>
						<RedditPreviewValidator
							opengraphMetadata={urlMetadata.ogTags as OpengraphProps}
						/>
						<ImessagePreviewValidator
							opengraphMetadata={urlMetadata.ogTags as OpengraphProps}
						/>
						<DiscordPreviewValidator
							opengraphMetadata={urlMetadata.ogTags as OpengraphProps}
							url={url}
						/>
        </div>
			</>
	);
}
