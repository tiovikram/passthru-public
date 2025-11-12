import {
  Button,
  Card,
  CardBody,
  CardHeader,
  Flex,
  HStack,
  Icon,
  SlideFade,
  Text,
  VStack,
  useDisclosure,
  useToast
} from '@chakra-ui/react';
import { CheckIcon } from '@chakra-ui/icons';

import { loadStripe } from "@stripe/stripe-js";

import { FaShoppingCart } from 'react-icons/fa';

import { PlanType } from "@/models/plan";

import { Plan } from './Plan';
import { PricingCardThemeProps, DEFAULT_PRICING_CARD_THEME } from "./PricingCardThemeProps";

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!
);


export default function PricingCard(
  { plan, pricingCardTheme = DEFAULT_PRICING_CARD_THEME }:
  { plan: Plan, pricingCardTheme : PricingCardThemeProps }
) {

  const toast = useToast();

  const { isOpen, onToggle } = useDisclosure();

  async function checkoutWithStripe() {

    function getPlanType(planName: string) {
      switch(planName) {
        case "Standard":
          return PlanType.Standard;
        case "Pro":
          return PlanType.Pro;
        default:
          return null;
      }
    }

    let planType: PlanType | null = getPlanType(plan.name);

    if (planType != null) {
      fetch(`${process.env.NEXT_PUBLIC_SITE_URL!}/billing`, {
        body: JSON.stringify({ planType: planType }),
        method: "POST"
      }).then(async (response: Response) => {
        const checkoutUrlParts = response.url.split("/"); 
        const sessionId = checkoutUrlParts[checkoutUrlParts.length - 1];
        console.log("sessionId: ", sessionId);
        (await stripePromise)?.redirectToCheckout({ sessionId });
      });
    } else {
      toast({
        title: "Unable to find billing plan",
        description: "Billing plan does not exist",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    }
    
  }

  return (
    <Card
      key={plan.name}
      _hover={{ transform: 'scale(1.03)' }}
      marginX={{ base: 5, md: 5 }}
      marginY={{ base: 5, md: 0 }}
      bgColor={ pricingCardTheme.backgroundColor } // 
      boxShadow="dark-lg"
    >
      <VStack>
        <CardHeader paddingBottom={0}>
          <Flex direction="column" alignItems="center" marginTop={2}>
            <Text
              fontSize={{ base: 'lg', md: 'xl' }}
              fontWeight="bold"
              textColor={ pricingCardTheme.titleTextColor }
            >
              {plan.name}
            </Text>
            <Flex justifyContent="flex-start" alignItems="flex-end">
              <Text
                fontWeight="bold"
                fontSize={{ base: '4xl', md: '5xl' }}
                textColor={ pricingCardTheme.titleTextColor }
              >
                ${plan.price}
              </Text>
              <Text
                paddingBottom={{ base: 2, md: 4 }}
                marginLeft={{ base: 0, md: 1 }}
                textColor={ pricingCardTheme.titleTextColor }
              >
                /mo
              </Text>
            </Flex>
          </Flex>
        </CardHeader>
        <CardBody>
          <Flex
            borderTopColor={ pricingCardTheme.featuresTextColor }
            borderBottomColor={ pricingCardTheme.featuresTextColor }
            borderStyle="solid"
            borderTopWidth={1}
            direction="column"
            alignItems="flex-start"
            paddingTop={5}
            marginBottom={5}
          >
            {plan.features.map((feature) => (
              <HStack key={feature} marginBottom={2}>
                <CheckIcon fontSize="md" textColor={ pricingCardTheme.featuresTextColor } />
                <Text textColor={ pricingCardTheme.featuresTextColor }>{feature}</Text>
              </HStack>
            ))}
          </Flex>
          <Flex
            borderTopWidth={1}
            borderStyle="solid"
            borderTopColor="white"
            justifyContent="center"
            paddingTop={5}
            width="full"
          >
            <Button
              w="full"
              borderColor={ pricingCardTheme.buttonOutlineColor }
              borderStyle="solid"
              borderWidth={2}
              bgColor={ pricingCardTheme.buttonColor }
              _hover={{ bgColor: pricingCardTheme.buttonHoverColor, borderColor: pricingCardTheme.buttonHoverColor }}
              onClick={() => checkoutWithStripe()}
              onMouseEnter={onToggle}
              onMouseLeave={onToggle}
              color={ pricingCardTheme.buttonTextColor }
            >
              { plan.promotionalMessage ? (
                isOpen ? (
                  <SlideFade in={isOpen}>
                    <Icon as={FaShoppingCart} marginRight={2} />
                    Buy Now
                  </SlideFade>
                ) : (
                  <>
                    <Icon as={FaShoppingCart} marginRight={2} />
                    <Text>{plan.promotionalMessage}</Text>
                  </>
                )
              ) : (
                <Text>Buy Now</Text>
              )}
            </Button>
          </Flex>
        </CardBody>
      </VStack>
    </Card>
  );
}
