import React from "react";
import Image from "next/image";
import { IoMdPerson } from "react-icons/io";
import { AiTwotoneLike } from "react-icons/ai";
import { FaHeart } from "react-icons/fa";
import { BsDot, BsSendFill } from "react-icons/bs";
import { FaGlobeAmericas } from "react-icons/fa";
import { PiHandsClappingBold } from "react-icons/pi";

import { SlLike } from "react-icons/sl";
import { TfiCommentAlt } from "react-icons/tfi";
import { AiOutlineRetweet } from "react-icons/ai";

import { OpengraphProps } from "./OpengraphProps";

import { formatUrl } from "@/utils/preview";

export default function LinkedInPreviewValidator({ opengraphMetadata, url }:{
	opengraphMetadata: OpengraphProps,
	url: string
}) {
  return (
    <div className="max-w-md mx-auto font-sans border rounded-lg p-4">
      {/* Header text */}
      <div className="flex flex-col items-start space-x-2 pb-4">
          {/* Natalie’s avatar placeholder */}
          <div className="flex">
            <div className="flex self-center rounded-full overflow-hidden mr-2">
                <div
                    className="flex items-center justify-center px-2 py-1.5 text-4xl text-white"
                    style={{ backgroundColor: "#C0C0C0" }}
                >
                    <IoMdPerson />
                </div>
            </div>
            <div>
            <div className="flex flex-col justify-start">
                <div className="flex">
                    <text className="text-md font-semibold text-black hover:underline">
											LinkedIn User
                    </text>
                    <text className="flex text-xs text-gray-400 self-end">
                        <BsDot className="text-lg"/>
                        1st
                    </text>
                </div>
                <text className="text-gray-400 text-xs">User @ LinkedIn</text>
                <div className="flex items-center">
                    <text className="text-xs text-gray-400">
                        4h
                    </text>
                    <BsDot className="text-gray-400"/>
                    <FaGlobeAmericas className="text-xs bg-white text-gray-400"/>
                </div>
            </div>
            </div>
          </div>
      </div>

      {/* Card preview */}
			<a href={ url }>
				<div className="border border-gray-300 rounded-[3px] overflow-hidden shadow shadow-gray-300">
					{/* Image with the 1.91:1 aspect ratio */}
					<div className="relative w-full aspect-[1.91/1] overflow-hidden">
						<Image
							src={ opengraphMetadata.image }
							alt="Snippet Preview Image"
							fill
							style={{ objectFit: "cover" }}
						/>
					</div>
					{/* Card text */}
					<div className="p-3">
						<p className="text-base font-semibold text-black">
							{ opengraphMetadata.title }
						</p>
						<p className="text-sm text-gray-500"> { formatUrl(opengraphMetadata.url) } </p>
					</div>
				</div>
			</a>
      <div className="text-sm text-gray-600">
      {/* Reactions & engagement row */}
      <div className="flex items-center justify-between py-1.5 mx-2 border-b border-gray-400">
        <div className="flex items-center">
          {/* Example “reaction” emojis; change or replace as needed */}
          <div className="flex relative pb-3">
            {
                [ <LikeReaction/>, <HeartReaction/>, <ClapReaction/> ].map((Reaction, index) => {
                    return (
                        <div key={index} style={{ position: "absolute", marginLeft: `${10*index}px` }}>
                            { Reaction }
                        </div>
                    )
                })
            }
          </div>
          
          {/* Who reacted */}
          <span className="text-gray-800 hover:underline" style={{ marginLeft: "40px" }}>
            LinkedIn User and 8 others
          </span>
        </div>
        <div className="text-gray-500 hover:underline">
          3 comments &middot; 1 repost
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex items-center justify-around pt-3">
        <button className="flex items-center space-x-1 px-2 py-2 rounded hover:bg-gray-200">
          <SlLike style={{ transform: "scaleX(-1)" }} className="text-lg" />
          <span>Like</span>
        </button>
        <button className="flex items-center space-x-1 px-2 py-3 rounded hover:bg-gray-200">
          <TfiCommentAlt className="text-lg" />
          <span>Comment</span>
        </button>
        <button className="flex items-center space-x-1 px-2 py-1 rounded hover:bg-gray-200">
          <AiOutlineRetweet className="text-lg" />
          <span>Repost</span>
        </button>
        <button className="flex items-center space-x-1 px-2 py-1 rounded hover:bg-gray-200">
          <BsSendFill className="text-lg" />
          <span>Send</span>
        </button>
      </div>
    </div>
    </div>
  );
}

export function LikeReaction() {
    return (
        <div className="flex justify-center items-center rounded-full bg-[#478FE9] overflow-hidden p-0.5">
            <AiTwotoneLike className="text-[#015884] text-xs" style={{ transform: "scaleX(-1)" }}/>
        </div>
    );
}

export function HeartReaction() {
    return (
        <div className="flex justify-center items-center rounded-full bg-[#CD704D] overflow-hidden p-0.5">
            <FaHeart className="text-[#FFF4F1]" style={{ fontSize: "12px" }}/>
        </div>
    );
}

export function ClapReaction() {
    return (
        <div className="flex justify-center items-center rounded-full bg-[#6CAD4E] overflow-hidden p-0.5">
            <PiHandsClappingBold className="text-[#1C570F] text-xs"/>
        </div>
    )
}
