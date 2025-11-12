import { FormEvent, useState } from 'react';

import {
  Box,
  HStack,
  IconButton,
  Text,
  Textarea,
  Tooltip,
  VStack,
  useClipboard
} from '@chakra-ui/react';

import { CloseIcon, CopyIcon, EditIcon } from '@chakra-ui/icons';

export default function ImagePromptEditor({
  prompt,
  setPrompt
}: {
  prompt: string;
  setPrompt: (prompt: string) => void;
}) {
  const [editMode, setEditMode] = useState<boolean>(false);
  const { onCopy, value, setValue, hasCopied } = useClipboard('');

  return (
    <>
      <HStack w="full">
        {editMode ? (
          <Textarea
            w="full"
            minHeight={132}
            overflowY="scroll"
            value={prompt}
            backgroundColor="#000000"
            onInput={($event: FormEvent<HTMLTextAreaElement>) => {
              setPrompt(($event.target as HTMLTextAreaElement).value);
              setValue(($event.target as HTMLTextAreaElement).value);
            }}
          />
        ) : (
          <Box
            bgColor="gray.100"
            borderRadius="5"
            minH={132}
            overflowY="scroll"
            padding={2}
            w="full"
          >
            <Text>{prompt}</Text>
          </Box>
        )}
        <VStack>
          <Tooltip label="Edit Image Prompt">
            <IconButton
              aria-label="edit image prompt"
              icon={<EditIcon />}
              onClick={() => setEditMode(true)}
            />
          </Tooltip>
          <Tooltip label="Copy Image Prompt">
            <IconButton
              aria-label="copy image prompt"
              icon={<CopyIcon />}
              onClick={onCopy}
            />
          </Tooltip>
          <Tooltip label="Clear Image Prompt">
            <IconButton
              aria-label="clear image prompt"
              icon={<CloseIcon fontSize="sm" />}
              onClick={() => {
                editMode ? setPrompt('') : '';
              }}
            />
          </Tooltip>
        </VStack>
      </HStack>
    </>
  );
}
