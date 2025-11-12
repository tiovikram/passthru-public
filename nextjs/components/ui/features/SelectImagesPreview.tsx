import { Button, Card, Stack, Tooltip, VStack } from '@chakra-ui/react';

import GeneratedImagePreview from '@/components/ui/features/GeneratedImagePreview';

export default function SelectImagesPreview({
  incrementStep
}: {
  incrementStep: Function;
}) {
  return (
    <Card
      bgColor="#11eeff0f"
      shadow="dark-lg"
      padding={2}
      _hover={{
        transform: 'scale(1.02)'
      }}
    >
      <VStack>
        <Stack
          direction={{
            base: 'column',
            md: 'row'
          }}
        >
          <GeneratedImagePreview image="https://static.passthru.ai/select-images-preview1.jpg" />
          <GeneratedImagePreview image="https://static.passthru.ai/select-images-preview2.jpg" />
        </Stack>
        <Stack
          direction={{
            base: 'column',
            md: 'row'
          }}
        >
          <GeneratedImagePreview image="https://static.passthru.ai/select-images-preview3.jpg" />
          <GeneratedImagePreview image="https://static.passthru.ai/select-images-preview4.jpg" />
        </Stack>
        <Tooltip label="Confirm selected previews">
          <Button
            bgColor="#ec4176a0"
            color="white"
            _hover={{ bgColor: '#cf408fa0' }}
            marginBottom={1}
            onClick={() => incrementStep()}
            w="full"
          >
            Next
          </Button>
        </Tooltip>
      </VStack>
    </Card>
  );
}
