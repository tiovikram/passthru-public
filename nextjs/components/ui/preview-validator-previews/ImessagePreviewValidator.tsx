import Image from "next/image";

import { formatUrl } from "@/utils/preview";

import { OpengraphProps } from "./OpengraphProps";

export default function ImessagePreviewValidator({ opengraphMetadata }: {
	opengraphMetadata: OpengraphProps,
}) {
	return (
		<div className="max-w-md mx-auto font-sans p-4">
			<div className="flex flex-col">
				<text className="self-center text-gray-400 font-semibold text-xs">
					iMessage
				</text>
				<div className="flex self-center mb-4">
					<text className="text-gray-400 font-semibold text-xs mr-1">Today</text>
					<text className="text-gray-400 font-light text-xs">5:33 PM</text>
				</div>
				<a href={ opengraphMetadata.url } className="flex flex-col self-end rounded-xl overflow-hidden mb-1">
					<div className="relative aspect-[2/1]">
						<Image
							alt="Preview Image"
							fill
							src={ opengraphMetadata.image }
							style={{ objectFit: "cover" }}
						/>
					</div>
					<div className="flex flex-col bg-gray-200 py-2 px-4">
						<text className="text-black text-sm font-semibold">
							{ opengraphMetadata.title }
						</text>
						<text className="text-xs text-gray-500">
							{ formatUrl(opengraphMetadata.url) }
						</text>
					</div>
				</a>
				<text className="flex self-end font-semibold text-xs text-gray-400">Delivered</text>
			</div>
		</div>
	);
}
