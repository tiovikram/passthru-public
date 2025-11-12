import Image from "next/image";

import { FaCaretDown } from "react-icons/fa";
import { IoMdPerson } from "react-icons/io";

import { OpengraphProps } from "./OpengraphProps";

import { formatUrl } from "@/utils/preview";

export default function SlackPreviewValidator({ favicon, opengraphMetadata, url } : {
	favicon: string,
	opengraphMetadata: OpengraphProps,
	url: string
}) {
	return (
		<div className="max-w-md mx-auto font-sans text-sm">
		<div className="flex p-2">
			<div className="min-w-10 min-h-10 max-w-10 max-h-10 rounded-lg text-4xl overflow-hidden bg-gray-300 mr-2 flex justify-center items-center mt-1">
				<IoMdPerson className="text-4xl text-white"/>
			</div>
			<div className="flex flex-col justify-start mt-1">
				<div className="flex items-end mb-0.5">
					<text className="font-semibold pr-2 text-black">Slack User</text>
					<text className="font-light text-xs text-gray-400 mb-[1px]">4:27 PM</text>
				</div>
				<a href={ url } className="mb-2">
					<text className="font-medium text-[#1264A3] hover:underline"> { url } </text>
				</a>
				<div className="flex">
					<div className="w-1.5 rounded-md h-full bg-gray-300 mr-3"/>
					<div className="flex flex-col space-y-0.5 mt-0.5">
						<div className="flex items-center">
							<div className="w-4 h-4 relative aspect-[1/1] overflow-hidden rounded-sm mr-2">
								<Image
									alt="Favicon image"
									fill
									src={ favicon }
									style={{ objectFit: "cover" }}
								/>
							</div>
							<text className="font-bold text-black"> { formatUrl(url) } </text>
						</div>
						<a href={ url }>
							<text className="text-[#1264A3] font-medium text-sm hover:underline"> { opengraphMetadata.title } </text>
						</a>
						<text className="flex items-center font-normal text-black text-sm text-ellipsis whitespace-nowrap">
		 						{ opengraphMetadata.description } (697 kB)
							<FaCaretDown className="text-[#1264A3]"/>
						</text>
						<a href={ url } className="pt-1">
							<div className="relative aspect-[2/1] rounded-lg overflow-hidden">
								<Image
									alt="Opengraph preview"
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
