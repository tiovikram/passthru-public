"use client"

import { useEffect, Suspense} from "react";
import { useRouter } from "next/navigation";

import { Box, Text } from "@chakra-ui/react";

import { ChakraProvider } from "@/app/providers";
import { createClient } from "@/utils/supabase/client";

function RedirectUser({}) {

    const router = useRouter();

    useEffect(() => {
        let userRequestSent = false;

        if (!userRequestSent) {
            const supabase = createClient();

            supabase.auth.getUser().then((user) => {
                if (user) {
                    router.push("/dashboard/links");
                } else {
                    router.push("/user/login");
                }
            });
        }

        return () => { userRequestSent = false };
    }, [])

    return(
        <Suspense>
            <></>
        </Suspense>
    );

}

export default function BillingSuccessPage({}) {

    return (
        <ChakraProvider>
            <Box
                w="100wh"
                h="100vh"
                display="flex"
                bgGradient="linear(to bottom right, #262254, #262254, #262254, #262254,#9a77cf, #ff004c)"
                justifyContent="center"
            >
                <Text
                    alignSelf="center"
                    color="white"
                    fontWeight="bold"
                >
                    Payment successful. Redirecting...
                </Text>
                <RedirectUser></RedirectUser>
            </Box>
        </ChakraProvider>
    );

}