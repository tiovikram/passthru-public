import Image from "next/image";

import { FaReply } from "react-icons/fa";
import { RiCheckDoubleFill } from "react-icons/ri";

import { formatUrl } from "@/utils/preview";

import { OpengraphProps } from "./OpengraphProps";

export default function WhatsappPreviewValidator({ opengraphMetadata, url, title }:{
	opengraphMetadata: OpengraphProps,
  url: string,
	title: string
}) {
	return (
		<div className="max-w-md mx-auto font-sans text-sm">
		  <div className="flex items-center">
				<div className="rounded-full text-2xl text-white bg-gray-300 flex justify-center items-center p-2 min-h-10 mr-3">
					<FaReply style={{ transform: "scaleX(-1)" }}/>
				</div>
				<div className="flex flex-col rounded-lg bg-[#D0FECE] p-1.5">
				  <a href={ url }>
						<div className="flex flex-col rounded-lg overflow-hidden">
							<div className="relative aspect-[1.91/1]">
								<Image
									alt="Preview Image"
									fill
									src={ opengraphMetadata.image }
									style={{ objectFit: "cover" }}
								/>
							</div>
							<div className="flex flex-col bg-[#CDF4CB] p-2">
								<text className="text-black font-semibold"> { opengraphMetadata.title } </text>
								<text className="text-xs font-semilight text-gray-500"> { title } </text>
								<text className="text-xs font-semilight text-gray-500"> { formatUrl(opengraphMetadata.url) } </text>
							</div>
						</div>
					</a>
					<a href={ url } className="py-0.5 px-1.5">
						<text className="text-[#118550] underline text-lg">{ url }</text>
					</a>
					<div className="w-full flex justify-end items-center">
						<text className="text-gray-500 text-light mr-1">2:42 PM</text>
						<RiCheckDoubleFill className="text-blue-400 text-xl"/>
					</div>
				</div>
			</div>
		</div>
	);
}
