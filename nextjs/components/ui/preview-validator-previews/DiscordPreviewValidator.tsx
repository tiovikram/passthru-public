import Image from "next/image";

import { FaDiscord } from "react-icons/fa";

import { OpengraphProps } from "./OpengraphProps";

export default function DiscordPreviewValidator({ opengraphMetadata, url } : {
	opengraphMetadata: OpengraphProps,
	url: string,
}) {
	return (
		<div className="max-w-md mx-auto font-sans p-4 bg-[#313338]">
			<div className="flex">
				<div className="rounded-full max-h-12 bg-purple-800 text-white text-3xl p-2 mr-4">
					<FaDiscord/>
				</div>
				<div className="flex flex-col">
					<div className="flex items-end mb-0.5">
						<text className="text-white text-sm font-semibold mr-2">username</text>
						<text className="text-gray-400 text-xs">Today at 5:40 PM</text>
					</div>
					<text className="text-sm text-white mb-1">Testing some stuff here please ignore</text>
					<a href={ url }>
						<text className="text-sm text-blue-400 mb-0.5 hover:underline"> { url } </text>
					</a>
					<div className="rounded-sm overflow-hidden bg-[#2B2D31]">
						<div className="border-l-[4px] border-[#1E1F22] py-4 px-2 flex flex-col space-y-2">
							<text className="text-white text-xs"> { opengraphMetadata.title } </text>
							<a href={url}>
								<text className="text-blue-400 text-sm font-semibold hover:underline"> { opengraphMetadata.title } </text>
							</a>
							<text className="text-white text-xs"> { opengraphMetadata.description } </text>
							<a href={ url }>
								<div className="relative aspect-[2/1] rounded-sm overflow-hidden">
									<Image
										alt="Preview Image"
										fill
										src={ opengraphMetadata.image }
										style={{ objectFit: "cover" }}
									/>
								</div>
							</a>
						</div>
					</div>
				</div>
			</div>	
		</div>
	);
}
