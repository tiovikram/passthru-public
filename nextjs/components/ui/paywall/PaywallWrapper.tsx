import React, { useEffect, useState } from "react";

import { useRouter } from "next/navigation";

import { useDisclosure, useToast } from "@chakra-ui/react";

import { PlanType } from "@/models/plan";

import Paywall, { PaywallProps } from "./Paywall";

import { createClient } from "@/utils/supabase/client";

export default function PaywallWrapper(
    { paywallProps, children }:
    { paywallProps: PaywallProps, children: React.ReactNode }
) {

    const router = useRouter();

    const [ planType, setPlanType ] = useState<PlanType>();

    const { isOpen, onToggle } = useDisclosure();
    const toast = useToast();

    useEffect(() => {
        if (!planType) {
            const supabase = createClient();
            supabase.auth.getUser().then(({ data, error }) => {
                if (error || !data.user?.id) {
                    toast({
                        title: "Unable to find user",
                        description: "Redirecting you in 3s",
                        status: "error",
                        duration: 3000,
                        isClosable: true
                    });
                    setTimeout(() => router.push("/"));
                }
                fetch(
                    `${process.env.NEXT_PUBLIC_SITE_URL}/api/user/get-user-plan/${data.user?.id}`
                ).then(async (response: Response) => {
                    const { plan } = JSON.parse(await response.json());
                    setPlanType(plan);
                })
            });
        }
    }, []);

    return (
        <div
            style={{
                minHeight: "fit-content",
                minWidth: "fit-content",
                zIndex: planType || 0 > paywallProps.minimumPlan ? 0 : 10,
            }}
            onClick={onToggle}
        >
            <Paywall
                title={paywallProps.title}
                subtitle={paywallProps.subtitle}
                minimumPlan={paywallProps.minimumPlan}
                isActive={isOpen}
                closePaywall={onToggle}
            ></Paywall>
            { children }
        </div>
    )

}