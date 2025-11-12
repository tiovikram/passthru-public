"use client"

import { ChakraProvider } from "@/app/providers";
import { Button, Text, useDisclosure } from "@chakra-ui/react";

import { PlanType } from "@/models/plan";
import Paywall from "@/components/ui/paywall";


export default function Page({}) {

    const { isOpen, onToggle } = useDisclosure();

    return (
        <ChakraProvider>
            <Button
                color="black"
                onClick={onToggle}
            >
                <Text>Display Paywall</Text>
            </Button>
            <Paywall
                title=""
                subtitle=""
                minimumPlan={PlanType.Pro}
                isActive={isOpen}
                closePaywall={onToggle}
            ></Paywall>
        </ChakraProvider>
    );

}