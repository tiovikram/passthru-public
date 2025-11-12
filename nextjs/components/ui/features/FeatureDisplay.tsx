import React from 'react';

import { Box, Flex, Text } from '@chakra-ui/react';

export enum Mode {
  Standard,
  Reverse
}

export default function FeatureDisplay({
  mode,
  heading,
  subheading,
  description,
  children
}: {
  mode: Mode;
  heading: string;
  subheading: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <Flex
      alignItems="center"
      direction={{ base: 'column', xl: mode ? 'row-reverse' : 'row' }}
      marginBottom={{ base: 5, xl: 10 }}
      minWidth={{ xl: 1200 }}
      justifyContent={{ xl: 'space-between' }}
      w={{ xl: 'full' }}
    >
      <Box
        justifyContent={{ base: 'center', lg: 'flex-start' }}
        marginX={10}
        marginY={{ base: 10, xl: 0 }}
        maxWidth={{ base: 'full', md: 500 }}
      >
        <Text
          textColor="white"
          fontSize={{ base: '2xl', md: '4xl' }}
          fontWeight="bold"
          lineHeight="none"
          marginBottom={8}
        >
          {heading}
        </Text>
        <Text
          textColor="white"
          fontSize={{ base: 'md', md: 'xl' }}
          marginBottom={2}
        >
          {subheading}
        </Text>
        <Text textColor="gray.300" fontSize={{ base: 'sm', md: 'md' }}>
          {description}
        </Text>
      </Box>
      {children}
    </Flex>
  );
}
