import React from 'react';

import NextLink from 'next/link';

import {
  Button,
  HStack,
  Text,
  VStack
} from '@chakra-ui/react';

export type FeatureNavigator = {
  name: string;
  link: string;
};

export type FeatureNavigationSectionProps = {
  groupTitle: string;
  groupIcon: React.ReactNode;
  features: FeatureNavigator[];
}[];

export default function FeatureNavigationSection({
  props,
  close
}: {
  props: FeatureNavigationSectionProps;
  close: () => void;
}) {
  return (
    <VStack
      alignItems="flex-start"
      gap={0}
      w="full"
    >
      <>
        {props.map((featureNavigationSection) => {
          return (
            <>
              <HStack
                borderBottom={1}
                borderBottomStyle="solid"
                borderBottomColor="gray.500"
                marginLeft={4}
                marginRight={7}
                marginTop={5}
                marginBottom={1}
                maxWidth={285}
                paddingLeft={2}
                paddingBottom={2}
                w="100%"
              >
                {featureNavigationSection.groupIcon}
                <Text fontSize="md" fontWeight="bold" textColor="black">
                  {featureNavigationSection.groupTitle}
                </Text>
              </HStack>
              {featureNavigationSection.features.map((feature) => {
                return (
                  <Button
                    as={NextLink}
                    fontSize="md"
                    fontWeight="lightbold"
                    justifyContent="flex-start"
                    href={feature.link}
                    onClick={close}
                    paddingLeft={12}
                    size="sm"
                    variant="ghost"
                    w="full"
                  >
                    {feature.name}
                  </Button>
                );
              })}
            </>
          );
        })}
      </>
    </VStack>
  );
}
