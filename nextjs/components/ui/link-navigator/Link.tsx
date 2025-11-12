import { useState } from "react";

import { Box, Heading, HStack, Text, VStack } from '@chakra-ui/react';

import { ArrowForwardIcon, LinkIcon } from '@chakra-ui/icons';

import { LinkInformationShort } from '@/models/link';

export default function Link({
  link,
  isSelected,
  setSelectedLinkId
}: {
  link: LinkInformationShort,
  isSelected: boolean,
  setSelectedLinkId: (linkId: string) => void,
}) {

  const [ isHoveredOver, setIsHoveredOver ] = useState<boolean>(false);

  return (
    <HStack
      borderBottomStyle="dashed"
      borderBottomColor="gray.500"
      borderBottomWidth={1}
      w="100%"
    >
      <Box
        alignItems="center"
        display="flex"
        bgColor={ isSelected ? "#f4f4f4" : "#ffffff" }
        _hover={{ bgColor: "#f4f4f4" }}
        onMouseEnter={() => setIsHoveredOver(true)}
        onMouseLeave={() => setIsHoveredOver(false)}
        onClick={() => setSelectedLinkId(link.linkId)}
        w="full"
      >
        <LinkIcon margin={3} marginLeft={5} color="gray.500"></LinkIcon>
        <VStack
          justifyContent="space-between"
          alignItems="flex-start"
          margin={2}
          maxWidth="calc(100% - 16px)"
          overflow="hidden"
        >
          <Heading
            color="gray.600"
            fontSize="md"
            overflow="hidden"
            textDecorationLine={
              isHoveredOver ? "underline" : "none"
            }
            textOverflow="ellipsis"
            whiteSpace="nowrap"
            w="full"
          >
            {' '}
            {link.linkTitle}{' '}
          </Heading>
          <Text
            color="gray.500"
            fontSize="sm"
            marginY={0}
            overflow="hidden"
            paddingY={0}
            textDecorationLine={
              isHoveredOver ? "underline" : "none"
            }
            textOverflow="ellipsis"
            whiteSpace="nowrap"
            w="full"
          >
            {' '}
            {link.landingLink}{' '}
          </Text>
          <HStack fontSize="sm" marginY={0} paddingY={0} maxWidth="100%">
            <ArrowForwardIcon
              color="gray.500"
              marginY={0}
              paddingY={0}
              textDecorationLine={
                isHoveredOver ? "underline" : "none"
              }
            />
            <Text
              color="gray.500"
              fontSize="sm"
              marginY={0}
              overflow="hidden"
              paddingY={0}
              textDecorationLine={
                isHoveredOver ? "underline" : "none"
              }
              textOverflow="ellipsis"
              whiteSpace="nowrap"
              w="full"
            >
              {' '}
              {link.redirectLink}{' '}
            </Text>
          </HStack>
        </VStack>
      </Box>
    </HStack>
  );
}
