import {
  Card,
  IconButton,
  Input,
  InputGroup,
  InputRightAddon,
  Tooltip
} from '@chakra-ui/react';

import { ArrowForwardIcon } from '@chakra-ui/icons';

export default function SubmitLinkPreview({
  incrementStep
}: {
  incrementStep: Function;
}) {
  return (
    <Card
      bgColor="#11ffee0f"
      _hover={{ transform: 'scale(1.02)' }}
      maxWidth={600}
      minWidth={300}
      padding={2}
      rounded="xl"
      shadow="dark-lg"
      width="40%"
    >
      <Tooltip label="Click the Next button">
        <InputGroup
          border="1px"
          borderColor="gray.300"
          borderRadius="7px"
          size="md"
        >
          <Input
            border={0}
            placeholder="Enter your link"
            textColor="white"
            defaultValue="https://example.com"
          />
          <InputRightAddon bgColor="#11eeff00" border={0} paddingX={0}>
            <IconButton
              aria-label="Submit"
              bgColor="#ec4176a0"
              _hover={{ bgColor: '#cf408fa0' }}
              icon={<ArrowForwardIcon fontSize="xl" />}
              onClick={() => incrementStep()}
              textColor="white"
            />
          </InputRightAddon>
        </InputGroup>
      </Tooltip>
    </Card>
  );
}
