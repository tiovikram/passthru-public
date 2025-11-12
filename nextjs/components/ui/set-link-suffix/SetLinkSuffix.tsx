import {
  Button,
  HStack,
  Icon,
  IconButton,
  Input,
  Text,
  VStack
} from '@chakra-ui/react';
import { CopyIcon, LinkIcon } from '@chakra-ui/icons';

export default function SetLinkSuffix({
  mode,
  username,
  setLink,
  submitLink
}: {
  mode: string;
  username: string;
  setLink: (link: string) => void;
  submitLink: (now: Date) => Promise<void>;
}) {
  return (
    <VStack justifyContent="flex-start" paddingTop={3}>
      <HStack w="full">
        <Icon as={LinkIcon} fontSize="sm" fontWeight="bold" />
        <Text fontWeight="bold">Set the Link Suffix</Text>
      </HStack>
      <HStack w="full">
        <Text fontWeight="bold" minWidth="fit-content">
          {`passthru.ai / ${username} /`}
        </Text>
        <Input
          bgColor="white"
          onChange={($event) => setLink($event.target.value)}
        ></Input>
        <IconButton
          aria-label="Copy link to clipboard"
          icon={<CopyIcon />}
          variant="ghost"
        />
      </HStack>
      <Button
        marginTop={2}
        w="full"
        onClick={async () => {
          submitLink(new Date());
        }}
      >
        {`${mode} Link`}
      </Button>
    </VStack>
  );
}
