interface OpengraphMetadata {
    id: string;
    asset_id: string;
    og_title: string;
    og_type: string;
    og_image: string;
    og_url: string;
};

interface TwitterCardMetadata {
    id: string;
    asset_id: string;
    twitter_card_type: string;
    twitter_site: string;
    twitter_title: string;
    twitter_description: string;
    twitter_image: string;
    twitter_image_alt: string;
};

interface Asset {
    id: string;
    link_id: string;
    original_asset_url: string;
    opengraphMetadata?: OpengraphMetadata;
    twitterCardMetadata?: TwitterCardMetadata;
};

export interface GetLinkResponse {
    id: string,
    space_name: string,
    landing_link: string,
    link_title: string,
    redirect_link: string,
    asset?: Asset;
};