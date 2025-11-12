import jsdom from "jsdom";

import { OpengraphProps, TwitterCardProps } from "@/components/ui/preview-validator-previews";

export type UrlMetadata = {
	title?: string,
	description?: string,
	ogTags: OpengraphProps | Object,
	twitterCardTags: TwitterCardProps | Object,
};

export async function extractMetadataTags(url: string): Promise<UrlMetadata> {
	const response = await fetch(url);
	if (response.status !== 200) {
		console.error(`Error ${url} fetch response was not 200_OK`)
	}

	const dom = new jsdom.JSDOM(await response.text());
	const headNodes = dom.window.document.head.childNodes;

	const urlMetadata: UrlMetadata = {
		title: undefined,
		description: undefined,
		ogTags: {}, 
		twitterCardTags: {}, 
	}

	const ogTags: any = {};
	const twitterCardTags: any = {};

	for (let node of headNodes) {
		if (node.nodeName === "TITLE") {
			urlMetadata.title = (node as HTMLTitleElement).text;
		} else if (node.nodeName === "META") {
			if ((node as HTMLMetaElement).name === "description") {
				urlMetadata.description = (node as HTMLMetaElement).content;
			} else if ((node as HTMLMetaElement).attributes.getNamedItem("property")?.nodeValue?.startsWith("og")) {
				const tagName = (node as HTMLMetaElement).attributes.getNamedItem("property")?.nodeValue?.split(":")[1];
				if (tagName && !ogTags[tagName]) {
					ogTags[tagName] = (node as HTMLMetaElement).attributes.getNamedItem("content")?.nodeValue;
				}
			} else if ((node as HTMLMetaElement).name.startsWith("twitter")) {
				const tagName = (node as HTMLMetaElement).name.split(":")[1];
				if (!twitterCardTags[tagName]) {
					twitterCardTags[tagName] = (node as HTMLMetaElement).attributes.getNamedItem("content")?.nodeValue;
				}
			}
		}
	}

	urlMetadata.ogTags = (ogTags as OpengraphProps);
	urlMetadata.twitterCardTags = (twitterCardTags as TwitterCardProps);
	return urlMetadata;
}