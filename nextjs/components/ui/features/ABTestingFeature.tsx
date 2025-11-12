import Image from 'next/image';
import { Card, Flex, HStack, Text, VStack } from '@chakra-ui/react';

import { CheckCircleIcon, ViewIcon } from '@chakra-ui/icons';

import FeatureDisplay, { Mode } from '@/components/ui/features/FeatureDisplay';

export default function ABTestingFeature({}) {
  return (
    <FeatureDisplay
      mode={Mode.Reverse}
      heading="Automatically Maximize Engagement with A/B testing"
      subheading="A/B Test Multiple Thumbnails for the Best Engagement"
      description="Passthru automatically A/B tests multiple thumbnails for you and displays the best one"
      children={
        <Card
          bgColor="#11eeff0f"
          _hover={{ transform: 'scale(1.03)' }}
          marginX={{ base: 10, lg: 20 }}
          padding={5}
          shadow="dark-lg"
        >
          <Image
            alt="A/B testing preview"
            src="https://static.passthru.ai/ab_testing_preview.png"
            width={350}
            height={0}
            style={{ width: "350px" }}
          />
          <Flex
            alignItems="flex-start"
            justifyContent="space-around"
            marginBottom={1}
            marginTop={5}
            w="full"
          >
            <VStack>
              <HStack>
                <ViewIcon textColor="gray.300" />
                <Text textColor="gray.300">280K</Text>
              </HStack>
              <HStack>
                <Text fontWeight="extrabold" fontSize="lg" textColor="gray.300">
                  %
                </Text>
                <Text textColor="gray.300">46.6%</Text>
              </HStack>
            </VStack>
            <VStack>
              <HStack>
                <ViewIcon textColor="white" />
                <Text textColor="white">320K</Text>
              </HStack>
              <HStack marginBottom={2}>
                <Text fontSize="lg" fontWeight="extrabold" textColor="white">
                  %
                </Text>
                <Text textColor="white">53.4%</Text>
              </HStack>
              <CheckCircleIcon fontSize="lg" textColor="white" />
            </VStack>
          </Flex>
        </Card>
      }
    />
  );
}
