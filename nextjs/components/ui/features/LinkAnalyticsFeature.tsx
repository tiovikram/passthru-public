import Image from 'next/image';

import { Card, HStack, Text, VStack } from '@chakra-ui/react';
import { ViewIcon } from '@chakra-ui/icons';

import FeatureDisplay, { Mode } from '@/components/ui/features/FeatureDisplay';

export default function LinkAnalyticsFeature({}) {
  return (
    <FeatureDisplay
      mode={Mode.Standard}
      heading="Understand your Content Better with Link Analytics"
      subheading="View Analytics for each link and content preview"
      description="Passthru provides analytics and monitoring to help you understand the performance of each link and content preview"
      children={
        <Card
          bgColor="#11eeff0f"
          _hover={{ transform: 'scale(1.03)' }}
          marginX={{ base: 10, lg: 20 }}
          padding={5}
          shadow="dark-lg"
        >
          <VStack marginTop={5} paddingLeft={3}>
            <Image
              alt="Analytics preview"
              height={0}
              src="https://static.passthru.ai/analytics_preview.png"
              style={{ width: "350px" }}
              width={350}
            />
            <HStack>
              <ViewIcon fontSize="lg" textColor="gray.300" />
              <Text textColor="gray.300">548K clicks</Text>
            </HStack>
          </VStack>
        </Card>
      }
    />
  );
}
