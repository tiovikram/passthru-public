"use client"

import { useState } from "react";

import { useRouter } from "next/navigation";

import { ChakraProvider } from "@/app/providers";
import CreateLinkSpeedDial from "@/components/ui/create-link-speed-dial";

export type LinkInputProps = {
	url: string,
};

export default function LinkInput(props: LinkInputProps) {

	const router = useRouter();
	const [ url, setUrl ] = useState<string>(props.url);

	return (
		<ChakraProvider>
			<CreateLinkSpeedDial
				linkAddress={url}
				setLinkAddress={setUrl}
				onSubmit={
					() => router.push(
						`${process.env.NEXT_PUBLIC_SITE_URL}/preview-validator?url=${encodeURIComponent(url)}`
					)
				}
			/>
		</ChakraProvider>
	);
}
