'use client';

import Image, { StaticImageData } from 'next/image';
import { useState } from 'react';

import { Box, Flex, IconButton, useDisclosure } from '@chakra-ui/react';

import { AddIcon, MinusIcon } from '@chakra-ui/icons';

export default function GeneratedImagePreview({
  image
}: {
  image: string | StaticImageData;
}) {
  const [isAdded, setIsAdded] = useState(false);
  const { isOpen, onOpen, onClose } = useDisclosure();

  return (
    <Box
      position="relative"
      w="fit-content"
      h="fit-content"
      borderRadius={5}
      overflow="hidden"
      {...(isAdded
        ? {
            borderStyle: 'solid',
            borderColor: 'gray.300',
            padding: 1,
            borderWidth: 4
          }
        : { margin: 2 })}
    >
      <Image
        alt="Generated image"
        width={200}
        height={0}
        src={image}
        style={{ width: "200px" }}
      />
      <Box
        w="100%"
        h="100%"
        position="absolute"
        top={0}
        left={0}
        zIndex={2}
        backgroundColor="#11eeff00"
        _hover={{ bgColor: '#00000090' }}
        onMouseEnter={onOpen}
        onMouseLeave={onClose}
      >
        <Flex w="full" h="full" justifyContent="center" alignItems="center">
          <IconButton
            aria-label="Select generated image"
            bgColor="#11eeff00"
            h="full"
            hidden={!isOpen}
            _hover={{
              bgColor: '#11eeff00'
            }}
            icon={isAdded ? <MinusIcon /> : <AddIcon />}
            w="full"
            onClick={() => setIsAdded(!isAdded)}
            textColor="white"
          />
        </Flex>
      </Box>
    </Box>
  );
}