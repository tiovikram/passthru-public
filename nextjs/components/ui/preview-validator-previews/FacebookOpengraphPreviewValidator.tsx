import Image from "next/image";

import { AiOutlineLike } from "react-icons/ai";
import { BiShare } from "react-icons/bi";
import { BsDot } from "react-icons/bs";
import { FaRegComment, FaThumbsUp, FaSmile } from "react-icons/fa";
import { IoMdPerson } from "react-icons/io";
import { IoPeople } from "react-icons/io5";
import { SlOptions } from "react-icons/sl";

import { OpengraphProps } from "@/components/ui/preview-validator-previews/OpengraphProps";

import { formatUrl } from "@/utils/preview";

export default function FacebookOpengraphPreviewValidator({
  opengraphMetadata,
	url,
}: {
  opengraphMetadata: OpengraphProps,
	url: string,
}) {
  return (
    <div className="max-w-md mx-auto overflow-hidden rounded-lg p-4 bg-white">
      <div className="flex justify-between items-center w-full">
        <div className="flex items-center w-full">
          <div className="mr-2 flex items-center justify-center rounded-full overflow-hidden">
            <div
              className="flex items-center justify-center text-4xl text-white bg-[#C0C0C0]"
            >
              <IoMdPerson />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-black hover:underline">Example User</span>
            <div className="flex items-center text-gray-500 text-sm">
              <span>Just now</span>
              <div className="flex items-center">
                <BsDot />
                <IoPeople />
              </div>
            </div>
          </div>
        </div>
        <SlOptions className="text-lg text-gray-500" />
      </div>

			<a href={ url }>
				<div className="font-bold text-blue-600 mt-2 hover:underline">
					{ url }
				</div>
			</a>

			<a href={ url }>
				<div className="w-full mt-2">
					<div className="relative w-full aspect-[1.91/1]">
						<Image
							fill
							src={opengraphMetadata.image}
							style={{ objectFit: "cover" }}
							alt="Facebook Opengraph Preview"
						/>
					</div>
					<div
						className="flex flex-col px-3 py-2"
						style={{ backgroundColor: "rgba(240, 242, 245)" }}
					>
						<span className="text-sm text-gray-500 truncate">
							{formatUrl(opengraphMetadata.url).toUpperCase()}
						</span>
						<span className="text-lg font-bold text-black truncate">
							{opengraphMetadata.title}
						</span>
						<span className="text-gray-500 truncate">
							{"AB test and generate social media previews with AI"}
						</span>
					</div>
				</div>
			</a>
			<div className="flex justify-between border-b border-solid border-gray-300 mx-2 py-2">
				<div className="flex space-x-1">
					<LikeReaction/>
					<SmileReaction/>
					<text className="text-sm text-gray-500 ml-2 hover:underline">19K</text>
				</div>
				<div className="flex">
					<text className="text-sm text-gray-500 mr-2 hover:underline">172 comments</text>
					<text className="text-sm text-gray-500 hover:underline">1.8K shares</text>
				</div>
			</div>
			<div className="flex justify-around py-1">
				<div className="flex items-center text-gray-500 space-x-1 p-2 rounded-md overflow-hidden hover:bg-gray-200">
					<AiOutlineLike/>
					<text>Like</text>
				</div>
				<div className="flex items-center text-gray-500 space-x-1 p-2 rounded-md overflow-hidden hover:bg-gray-200">
					<FaRegComment />
					<text>Comment</text>
				</div>
				<div className="flex items-center text-gray-500 space-x-1 p-2 rounded-md overflow-hidden hover:bg-gray-200">
					<BiShare style={{ transform: "scaleX(-1)" }}/>
					<text>Share</text>
				</div>
			</div>	
    </div>
  );
}

export function LikeReaction() {
    return (
        <div className="flex justify-center items-center rounded-full bg-[#197CFF] overflow-hidden p-0.5">
            <FaThumbsUp className="text-white text-sm" />
        </div>
    );
}

export function SmileReaction() {
    return (
        <div className="flex justify-center items-center rounded-full overflow-hidden">
            <FaSmile className="text-[#FEDC79] text-xl"/>
        </div>
    );
}
