import { Text } from '@chakra-ui/react';
import React from 'react';

export default function Section({
  sectionTitle,
  children
}: {
  sectionTitle: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <Text
        borderBottom={1}
        borderBottomColor="black"
        borderBottomStyle="solid"
        fontWeight="semibold"
        marginTop={2}
        paddingBottom={1}
        paddingLeft={1}
        w="full"
        textOverflow="ellipsis"
      >
        {sectionTitle}
      </Text>
      {children}
    </>
  );
}
