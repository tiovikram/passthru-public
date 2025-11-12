'use client';

import { Flex, Heading, Text, VStack } from '@chakra-ui/react';

import { DEFAULT_PRICING_CARD_THEME } from "./PricingCardThemeProps";
import PricingCard from './PricingCard';
import { plans } from './pricingPlans';

export default function Pricing({}) {
  return (
    <Flex justifyContent="center">
      <VStack marginTop={3} marginBottom={5}>
        <Heading marginTop={5} textColor="white">
          Pricing
        </Heading>
        <Text marginBottom={{ base: 5, md: 8 }} textColor="gray.300">
          Find the plan that works for you.
        </Text>
        <Flex direction={{ base: 'column', md: 'row' }}>
          {plans.map((plan) => (
            <
              PricingCard
                key={plan.name}
                plan={plan}
                pricingCardTheme={DEFAULT_PRICING_CARD_THEME}
              ></PricingCard>
          ))}
        </Flex>
      </VStack>
    </Flex>
  );
}
