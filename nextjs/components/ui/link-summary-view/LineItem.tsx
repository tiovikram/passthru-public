import React from 'react';

import { HStack, Text } from '@chakra-ui/react';

export default function LineItem<
  T1 extends React.ReactNode,
  T2 extends React.ReactNode
>({ name, value }: { name: T1; value: T2 }) {
  return (
    <HStack
      borderBottom={1}
      borderBottomColor="gray.400"
      borderBottomStyle="dashed"
      justifyContent="space-between"
      paddingBottom={1}
      paddingX={3}
      w="full"
    >
      <Text fontSize="sm">{name}</Text>
      <Text fontSize="sm"> {value} </Text>
    </HStack>
  );
}
