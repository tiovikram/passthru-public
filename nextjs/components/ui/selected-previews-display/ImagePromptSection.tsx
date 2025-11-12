import { useState } from 'react';
import {
  Accordion,
  AccordionButton,
  AccordionIcon,
  AccordionItem,
  AccordionPanel,
  Button,
  HStack,
  Icon,
  Text,
  Tooltip
} from '@chakra-ui/react';

import { RepeatIcon } from '@chakra-ui/icons';
import { MdOutlineTextSnippet } from 'react-icons/md';

import ImagePromptEditor from './ImagePromptEditor';

export default function ImagePromptSection({ prompt }: { prompt: string }) {
  const [imagePrompt, setImagePrompt] = useState<string>(prompt);

  return (
    <Accordion allowToggle w="full">
      <AccordionItem>
        <AccordionButton>
          <Tooltip label="View and Edit the Image Prompt">
            <HStack justifyContent="space-between" w="full">
              <HStack>
                <Icon as={MdOutlineTextSnippet} />
                <Text>Image Prompt</Text>
              </HStack>
              <AccordionIcon />
            </HStack>
          </Tooltip>
        </AccordionButton>
        <AccordionPanel paddingX={2} paddingBottom={2}>
          <ImagePromptEditor prompt={imagePrompt} setPrompt={setImagePrompt} />
          <Button marginTop={2} w="full">
            <RepeatIcon fontWeight="normal" margin={2} />
            <Text fontWeight="normal">Regenerate Image</Text>
          </Button>
        </AccordionPanel>
      </AccordionItem>
    </Accordion>
  );
}
