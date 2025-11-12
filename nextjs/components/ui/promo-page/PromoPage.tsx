"use client"

import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

import { Box, Button, Text, useToast } from "@chakra-ui/react";

import { ChakraProvider } from "@/app/providers"; 
import Pricing from "@/components/ui/pricing";
import getRedirectUrl from "@/server/get-redirect-url";

export default function PromoPage({ spaceName, landingLink }: {
    spaceName: string,
    landingLink: string,
}){
    const router = useRouter();
    const toast = useToast();
    const [ redirectUrl, setRedirectUrl ] = useState<string>();

    function redirectUserToUrl() {
        fetch(`${process.env.NEXT_PUBLIC_SITE_URL}/api/analytics/log-analytics`, {
            method: "POST",
            headers: {
              'Content-Type': "application/json",
              'User-Agent': navigator.userAgent,
            },
            body: JSON.stringify({
              spaceName,
              landingLink
            }),
        });
        redirectUrl ? router.push(redirectUrl) : "";
    }

    useEffect(() => {
        let gotRedirectUrl = false;
        if (!gotRedirectUrl) {
            getRedirectUrl(spaceName, landingLink, {}).then(
                (redirectUrl: string) => setRedirectUrl(redirectUrl),
                () => {
                    toast({
                        title: "Unable to find link. Redirecting you in 3s.",
                        description: `Link: ${process.env.NEXT_PUBLIC_SITE_URL}/${spaceName}/${landingLink}`,
                        status: "error",
                        isClosable: true,
                        duration: 3000,
                    });
                    setInterval(() => router.push('/not-found'), 3000);
                } 
            );
            gotRedirectUrl = true;
        }
        return () => { };
    }, [ redirectUrl ]);

    return (
        <ChakraProvider>
            <Box
                h="100vh"
                w="100wh"
                overflowY="scroll"
                padding={5}
                bgGradient="linear(to bottom right, #262254, #262254, #262254, #262254,#9a77cf, #ff004c)"
            >
                <Box
                    padding={5}
                    w="full"
                    display="flex"
                    flexDirection="column"
                    justifyContent="flex-start"
                    alignItems="center"
                >
                    <Box
                        borderBottom={1}
                        borderBottomWidth={1}
                        borderBottomStyle="solid"
                        borderBottomColor="white"
                        display="flex"
                        flexDirection="column"
                        justifyContent="flex-start"
                        alignItems="center"   
                        paddingY={10}
                        w="70%"
                    >
                        <a
                            href={`${process.env.NEXT_PUBLIC_SITE_URL}/`}
                        >
                            <Image
                                src="https://static.passthru.ai/passthru-logo.png"
                                width={175}
                                height={35}
                                alt="Passthru logo"
                                priority
                            ></Image>
                        </a>
                        <Button
                            bgColor="#ec4176" 
                            _hover={{bgColor: "#cf408f"}}
                            h="fit-content"
                            display="flex"
                            justifyContent="center"
                            marginTop={25}
                            marginBottom={15}
                            onClick={redirectUserToUrl}
                        >
                            <Text
                                paddingX={{ base: 0, sm: 30 }}
                                paddingY={3}
                                maxWidth={{base: "200px", sm: "350px", md: "600px"}}
                                textColor="white"
                                overflow="hidden"
                                textOverflow="ellipsis"
                                whiteSpace="nowrap"
                            >
                                Continue to {redirectUrl ? redirectUrl : "... loading redirect URL"}
                            </Text>
                        </Button>
                    </Box>
                    <Text
                        display="flex"
                        justifyContent="flex-start"
                        textColor="white"
                        fontSize="2xl"
                        fontWeight="semibold"
                        marginTop={7}
                    >
                        Interested in
                        <a
                            href={`${process.env.NEXT_PUBLIC_SITE_URL}/`}
                        >
                            <Image
                            src="https://static.passthru.ai/passthru-logo.png"
                            width={175}
                            height={35}
                            alt="Passthru logo"
                            style={{marginLeft: 10, marginRight: 10}}
                            priority 
                            ></Image>
                        </a>
                    </Text>
                    <Pricing/>
                </Box>
            </Box>
        </ChakraProvider>
    );
}