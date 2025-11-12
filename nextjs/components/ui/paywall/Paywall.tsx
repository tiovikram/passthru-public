import { Slide, Box, Flex, Button, Text } from "@chakra-ui/react";

import { IoIosCloseCircleOutline } from "react-icons/io";

import PricingCard from "@/components/ui/pricing/PricingCard";
import { plans } from "@/components/ui/pricing/pricingPlans";
import { Plan } from "@/components/ui/pricing/Plan";

import { PlanType } from "@/models/plan";

export type StaticPaywallProps = {
    title: string,
    subtitle: string,
    minimumPlan: PlanType,
}

export type PaywallProps = {
    title: string,
    subtitle: string,
    minimumPlan: PlanType,
    isActive: boolean,
    closePaywall: () => void,
};

export default function Paywall(props: PaywallProps) {
    return (
        <Slide
        direction="bottom"
        in={props.isActive}
        >
            <Box
                display="flex"
                flexDirection="column"
                alignItems="center"
                justifyContent={{base: "flex-start", md: "center"}}
                bgColor="#FFFFFFC0"
                height="100vh"
                zIndex={10}
                overflowY="scroll"
            >
                    <Flex
                        width="full"
                        height="fit-content"
                        justifyContent="center"
                        direction={{ base: 'column', md: 'row' }}
                        marginBottom={10}
                    >
                        {
                            plans.filter(
                                (plan: Plan) => plan.planType >= props.minimumPlan
                            ).map(
                                (plan: Plan) => 
                                <PricingCard
                                    plan={plan}
                                    pricingCardTheme={{
                                        backgroundColor: "#fff",
                                        titleTextColor: "gray.700",
                                        featuresTextColor: "gray.500",
                                        buttonColor: "black",
                                        buttonHoverColor: "black",
                                        buttonHoverOutlineColor: "black",
                                        buttonOutlineColor: "black",
                                        buttonTextColor: "white",
                                    }}
                                ></PricingCard>
                            )
                        }
                    </Flex>
                    <Button
                        bgColor="#00000000"
                        color="#545454"
                        _hover={{ bgColor: "#00000020" }}
                        onClick={props.closePaywall}
                        fontWeight="light"
                    >
                        <IoIosCloseCircleOutline/>
                        <Text
                            marginLeft={1}
                        >
                            RETURN TO PREVIOUS PAGE
                        </Text>
                    </Button>
            </Box>
        </Slide>
    )
}