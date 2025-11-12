import Image from "next/image";

import { BsDot } from "react-icons/bs";
import { IoMdPerson } from "react-icons/io";
import { GoArrowLeft } from "react-icons/go";
import { TbDots } from "react-icons/tb";

import { formatUrl } from "@/utils/preview";

import { OpengraphProps } from "./OpengraphProps";

export default function RedditPreviewValidator({ opengraphMetadata } :
	{ opengraphMetadata: OpengraphProps }
) {
	return (
		<div className="max-w-md mx-auto font-sans p-4">
			<div className="flex">
				<div className="flex justify-center items-center max-h-8 rounded-full bg-gray-200 text-2xl p-1 text-black mr-2">
					<GoArrowLeft/>
				</div>
				<div className="flex flex-col">
					<div className="flex justify-between">
						<div className="flex">
							<div className="flex justify-center items-center max-h-10 rounded-full bg-gray-200 text-2xl p-1 text-gray-600 mr-1.5">
								<IoMdPerson/>
							</div>
							<div className="flex flex-col">
								<div className="flex">
									<text className="text-xs font-semibold text-black hover:underline">r/socialmedia</text>
									<BsDot className="text-gray-400"/>
									<text className="text-xs text-gray-400 font-light">1 min. ago</text>
								</div>
								<text className="text-xs text-gray-400 font-medium hover:underline">username</text>
							</div>
						</div>
						<div className="text-gray-600">
							<TbDots/>	
						</div>
					</div>
					<text className="text-2xl text-black font-semibold py-1">
						Reddit Post Title
					</text>
					<div className="flex flex-col rounded-lg overflow-hidden border border-gray-300">
						<div className="relative aspect-[2/1]">
							<Image
								alt="Preview Image"
								fill
								src={ opengraphMetadata.image }
								style={{ objectFit: "cover" }}
							/>
						</div>
						<div className="flex py-2 px-4 justify-between">
							<text className="py-2 text-sm text-gray-500">
								{ formatUrl(opengraphMetadata.url) }
							</text>
							<div className="rounded-3xl border border-black py-2 px-3 text-black text-sm hover:bg-gray-200">
								Open
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
