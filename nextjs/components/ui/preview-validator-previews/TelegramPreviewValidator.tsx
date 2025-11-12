import Image from "next/image";

import { IoMdCheckmark, IoMdPerson } from "react-icons/io";

import { formatUrl } from "@/utils/preview";

import { OpengraphProps } from "./OpengraphProps";

export default function TelegramPreviewValidator({ opengraphMetadata, url }:{
	opengraphMetadata: OpengraphProps,
	url: string,
}) {
    return (
        <div className="max-w-md mx-auto font-sans text-sm">
            <div className="flex justify-between">
						  <div className="flex">
									<div className="flex justify-center items-center max-h-10 rounded-full bg-gray-300 text-2xl p-2">
										<IoMdPerson className="text-white"/>
									</div>
									<div className="flex flex-col ml-2">
										<text className="text-pink-500 font-semibold">Telegram User</text>
										<a href={ url } className="mb-1">
											<text className="text-blue-400 text-medium hover:underline">{ url }</text>
										</a>
										<a href={ url } className="bg-blue-100 rounded-md overflow-hidden">
											<div className="bg-[#fff0] border-l-[4px] border-solid border-blue-500 px-2 py-1 flex flex-col">
												<text className="text-blue-500 font-semibold hover:underline">{ opengraphMetadata.title }</text>
												<text className="text-black font-semibold">{ formatUrl(opengraphMetadata.url) }</text>
												<text className="text-black"> { opengraphMetadata.description }</text>
												<div className="relative rounded-md overflow-hidden aspect-[2/1]">
													<Image
														alt="Preview Image"
														fill
														src={ opengraphMetadata.image }
														style={{ objectFit: "cover" }}
													/>
												</div>
											</div>
										</a>
									</div>
								</div>
							<div className="flex">
								<IoMdCheckmark className="text-blue-500 mr-1"/>
								<text className="text-xs text-gray-400 whitespace-nowrap">2:27 PM</text>
							</div>
            </div>
        </div>
    );
}
