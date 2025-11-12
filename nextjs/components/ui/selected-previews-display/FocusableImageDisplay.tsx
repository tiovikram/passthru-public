import Image from 'next/image';
import { StaticImport } from 'next/dist/shared/lib/get-img-props';

import {
  AspectRatio,
  Box,
  Flex,
  IconButton,
  useDisclosure
} from '@chakra-ui/react';
import { ViewIcon, ViewOffIcon } from '@chakra-ui/icons';

export default function FocusableImageDisplay({
  image,
  isSelected,
  width,
  select,
  unselect
}: {
  image: string | StaticImport;
  isSelected: boolean;
  width: number | string;
  select: () => void;
  unselect: () => void;
}) {
  const { isOpen, onOpen, onClose } = useDisclosure();

  return (
    <Box
      borderRadius={5}
      h="fit-content"
      position="relative"
      overflow="hidden"
      w="fit-content"
      {...(isSelected
        ? {
            borderStyle: 'solid',
            borderColor: 'gray.400',
            margin: 0.5,
            padding: 0.5,
            borderWidth: 2
          }
        : {
            margin: 1.5
          })}
    >
      <AspectRatio ratio={1600 / 832} width={width}>
        <Image
          alt="one of selected images"
          width={0}
          height={0}
          sizes="100vw"
          src={image}
          style={{
            width: '100%',
            height: '100%'
          }}
        />
      </AspectRatio>
      <Box
        bgColor="#11eeff00"
        h="100%"
        _hover={{ bgColor: '#00000090' }}
        left={0}
        onMouseEnter={onOpen}
        onMouseLeave={onClose}
        position="absolute"
        top={0}
        w="full"
        zIndex={2}
      >
        <Flex alignItems="center" justifyContent="center" h="full" w="full">
          <IconButton
            aria-label="Select generated image"
            bgColor="#11eeff00"
            h="full"
            hidden={!isOpen}
            _hover={{
              bgColor: '#11eeff00'
            }}
            icon={isSelected ? <ViewOffIcon /> : <ViewIcon />}
            w="full"
            onClick={isSelected ? unselect : select}
            textColor="white"
          />
        </Flex>
      </Box>
    </Box>
  );
}
