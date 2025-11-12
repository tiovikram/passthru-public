import { Box, Card, HStack, Text, Tooltip } from '@chakra-ui/react';

import { CopyIcon, LinkIcon } from '@chakra-ui/icons';

export default function ShareLinkPreview({}) {
  return (
    <Card
      bgColor="#11eeff0f"
      _hover={{ transform: 'scale(1.02)' }}
      padding={2}
      shadow="dark-lg"
    >
      <Tooltip label="The Passthru link will render with the preview">
        <Box
          borderColor="gray.300"
          borderRadius={7}
          borderStyle="solid"
          borderWidth={1}
          padding={3}
        >
          <HStack>
            <LinkIcon marginRight={2} textColor="gray.300" />
            <Text fontWeight="600" marginRight={10} textColor="gray.300">
              passthru.ai/demo/this-is-a-demo
            </Text>
            <CopyIcon textColor="gray.300" />
          </HStack>
        </Box>
      </Tooltip>
    </Card>
  );
}
