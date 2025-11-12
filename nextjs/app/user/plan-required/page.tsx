"use client"

import { Box, Text, VStack } from "@chakra-ui/react";

import Pricing from "@/components/ui/pricing/Pricing";

export default function PlanRequiredPage() {
    return (
        <>
            <VStack
                padding={5}
            >
                <Box
                    borderBottomColor="white"
                    borderBottomStyle="solid"
                    borderBottomWidth={1}
                    display="flex"
                    justifyContent="center"
                    paddingTop={4}
                    paddingBottom={6}
                    width="100%"
                >
                    <Text
                        textColor="white"
                        fontSize="2xl" 
                        fontWeight="bold"
                    >
                        Choose a Plan and Continue
                    </Text>
                </Box>
                <Pricing/>
            </VStack>
        </>
    );
}