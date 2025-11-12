import { As, Button, Icon, Text } from "@chakra-ui/react";

import Paywall, { StaticPaywallProps } from "@/components/ui/paywall/Paywall";

import { PlanType } from "@/models/plan";


export default function EnterLinkSectionButton(
    {
        buttonIcon,
        buttonText,
        displayPaywall,
        onClick,
        paywallProps,
        userPlan,
    }: {
        buttonIcon: As,
        buttonText: string,
        displayPaywall: (title: string, subtitle: string, minimumPlan: PlanType) => void,
        onClick: () => void,
        paywallProps?: StaticPaywallProps,
        userPlan: PlanType,
    }
) {

    return (
        <Button
            w="full"
            onClick={
                paywallProps && (userPlan >= paywallProps.minimumPlan)
                ? onClick : () => displayPaywall(
                    paywallProps ? paywallProps.title : "",
                    paywallProps ? paywallProps.subtitle : "",
                    paywallProps ? paywallProps.minimumPlan : PlanType.Free,
                ) 
            }
        >
            <Icon 
                as={buttonIcon}
                color={
                    paywallProps && (userPlan >= paywallProps.minimumPlan)
                    ? "black" : "gray"
                }
                margin={1}
            />
            <Text
                color={
                    paywallProps && (userPlan >= paywallProps.minimumPlan)
                    ? "black" : "gray"
                }
            >
                { buttonText }
            </Text>
        </Button>
    )
}