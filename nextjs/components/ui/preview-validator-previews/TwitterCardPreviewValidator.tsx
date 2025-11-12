import React from "react";
import Image from "next/image";
import { IoMdPerson } from "react-icons/io";
import { SlOptions } from "react-icons/sl";
import { AiOutlineRetweet } from "react-icons/ai";
import { BiBarChart } from "react-icons/bi";
import { FaRegComment, FaRegHeart } from "react-icons/fa";
import { FaRegBookmark } from "react-icons/fa6";
import { FiShare } from "react-icons/fi";

import { TwitterCardProps } from "./TwitterCardProps";

import { formatUrl } from "@/utils/preview";

export default function TwitterCardPreviewValidator({ twitterCardMetadata, url } : {
	twitterCardMetadata: TwitterCardProps,
	url: string,
}) {
  return (
    <div className="border border-gray-700 rounded-lg max-w-xl mx-auto font-sans bg-black text-gray-200">
      {/* Main Layout */}
      <div className="flex">
        <div className="flex pt-4 pl-4 pb-1 pr-1 w-full">
          {/* Profile Photo */}
          <div className="flex self-start justify-center rounded-full overflow-hidden">
            <div
              className="flex items-center justify-center px-2 py-1.5 text-4xl text-white bg-[#C0C0C0]"
            >
              <IoMdPerson className="text-white"/>
            </div>
          </div>

          <div className="flex-col w-full px-4">
            {/* Header Section */}
            <div className="flex justify-between mb-4">
              <div className="flex items-center">
                <span className="text-white font-bold text-md mr-2 hover:underline">Example User</span>
                <span className="text-gray-400 mr-1 hover:underline">@example</span>
                <span className="text-gray-400">· Dec 10, 2024</span>
              </div>
              <div className="self-center">
                <SlOptions className="text-gray-400" />
              </div>
            </div>

            {/* Image Section */}
						<a href={ url }>
							<div className="relative w-full aspect-[1.91/1] overflow-hidden">
								<Image
									src={ twitterCardMetadata.image! }
									alt="Tweet Content Image"
									fill
									style={{ objectFit: "cover" }}
									className="rounded-lg"
								/>
								{/* Overlay Text */}
								<div className="absolute bottom-2 left-2 bg-black bg-opacity-70 text-white px-2 py-0.5 rounded text-xs">
									{ twitterCardMetadata.title }
								</div>
							</div>
						</a>

						<a href={ url }>
							<text
								className="text-sm text-gray-400 hover:underline"
							>
								From { formatUrl(url) }
							</text>
						</a>

            {/* Footer Section */}
            <div className="flex justify-between py-2 mb-2 text-gray-400">
              <div className="flex items-center space-x-2 font-light">
                <FaRegComment />
              </div>
              <div className="flex items-center space-x-2 text-lg">
                <AiOutlineRetweet />
              </div>
              <div className="flex items-center space-x-2">
                <FaRegHeart />
              </div>
              <div className="flex items-center space-x-2 text-lg">
                <BiBarChart />
              </div>
              <div className="flex items-center space-x-2">
                <FaRegBookmark />
                <FiShare />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
