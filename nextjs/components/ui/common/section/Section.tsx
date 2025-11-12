import { Divider, Flex, Heading, Text, VStack } from '@chakra-ui/react';

export default function Section({
  sectionTitle,
  sectionDescription,
  children
}: {
  sectionTitle: string;
  sectionDescription: string;
  children: React.ReactNode;
}) {
  return (
    <Flex justifyContent="center">
      <VStack marginTop={3} marginBottom={5}>
        <Heading marginTop={5} textColor="white">
          {sectionTitle}
        </Heading>
        <Text marginBottom={{ base: 5, md: 8 }} textColor="gray.300">
          {sectionDescription}
        </Text>
        {children}
      </VStack>
    </Flex>
  );
}
