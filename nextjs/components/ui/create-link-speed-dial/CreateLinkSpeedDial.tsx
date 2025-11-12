import {
  Card,
  IconButton,
  Input,
  InputGroup,
  InputLeftAddon,
  InputRightAddon,
  Tooltip,
  useClipboard
} from '@chakra-ui/react';
import { ArrowForwardIcon, CloseIcon, LinkIcon } from '@chakra-ui/icons';

import { FaPaste } from 'react-icons/fa6';

export default function CreateLinkSpeedDial({
  linkAddress,
  setLinkAddress,
  onSubmit
}: {
  linkAddress: string;
  setLinkAddress: (linkAddress: string) => void;
  onSubmit: () => void;
}) {
  return (
    <Card padding={1} borderColor="gray.300" shadow="md" w="full">
      <InputGroup
        border={1}
        borderRadius={5}
        borderStyle="solid"
        borderColor="gray.300"
      >
        <InputLeftAddon bgColor="#11eeff00" border="none">
          <LinkIcon fontSize="md" textColor="gray.400" />
        </InputLeftAddon>
        <Tooltip label="Enter a link address">
          <Input
            bgColor="#11eeff00"
            border="none"
            onChange={($event) => setLinkAddress($event.target.value)}
            paddingX={0}
            placeholder="Create a new link"
            textColor="gray.500"
            value={linkAddress}
          />
        </Tooltip>
        <InputRightAddon bgColor="#11eeff00" border="none" padding={0}>
          <Tooltip label="Paste from clipboard">
            <IconButton
              aria-label="Paste from clipboard"
              fontSize="lg"
              _hover={{
                bgColor: 'gray.100',
                textColor: 'gray.700'
              }}
              icon={<FaPaste />}
              isRound={true}
              onClick={async () => {
                try {
                  setLinkAddress(await navigator.clipboard.readText());
                } catch (error) {}
              }}
              textColor="gray.500"
              variant="ghost"
            />
          </Tooltip>
          {linkAddress !== '' ? (
            <Tooltip label="Clear link">
              <IconButton
                aria-label="Create link"
                fontSize="xs"
                _hover={{
                  bgColor: 'gray.100',
                  textColor: 'gray.700'
                }}
                icon={<CloseIcon />}
                isRound={true}
                onClick={() => setLinkAddress('')}
                textColor="gray.500"
                variant="ghost"
              />
            </Tooltip>
          ) : (
            <> </>
          )}
          <Tooltip label="Create link">
            <IconButton
              aria-label="Create link"
              fontSize="lg"
              _hover={{
                bgColor: 'gray.100',
                textColor: 'gray.700'
              }}
              icon={<ArrowForwardIcon />}
              isRound={true}
              onClick={onSubmit}
              textColor="gray.500"
              variant="ghost"
            />
          </Tooltip>
        </InputRightAddon>
      </InputGroup>
    </Card>
  );
}
