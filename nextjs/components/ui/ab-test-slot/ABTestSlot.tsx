import React, { useState } from 'react';

import { Box, IconButton, VStack } from '@chakra-ui/react';
import { ChevronUpIcon, ChevronDownIcon } from '@chakra-ui/icons';

export default function ABTestSlot({
  index,
  swapPositions,
  children
}: {
  index: number;
  swapPositions: (index: number, otherIndex: number) => void;
  children: React.ReactNode;
}) {
  // hide underlying content when slot it dragged over
  const [hideContent, setHideContent] = useState<boolean>(false);
  const [borderStyle, setBorderStyle] = useState<string>('none');

  function handleDragover(event: DragEvent): void {
    event.preventDefault();
    event.dataTransfer!.dropEffect = 'move';
    setHideContent(true);
    setBorderStyle('dashed');
  }

  function handleDrop(event: DragEvent): void {
    event.preventDefault();
    const dropData = JSON.parse(
      event.dataTransfer?.getData('application/json') as string
    );
    const otherIndex = dropData.id;
    setHideContent(false);
    setBorderStyle('none');
    swapPositions(index, otherIndex);
  }

  function handleDragEnd(event: DragEvent): void {
    setHideContent(false);
    setBorderStyle('none');
  }

  return (
    <Box
      w="full"
      borderWidth={2}
      borderRadius={5}
      borderStyle={borderStyle}
      borderColor="gray.400"
      minWidth="100%"
      minHeight="100.55px"
      onDragEnd={($event) => handleDragEnd($event as unknown as DragEvent)}
      onDragLeave={($event) => handleDragEnd($event as unknown as DragEvent)}
      onDragOver={($event) => handleDragover($event as unknown as DragEvent)}
      onDrop={($event) => handleDrop($event as unknown as DragEvent)}
      padding={0.5}
    >
      {hideContent ? <Box w="full" h="full"></Box> : children}
    </Box>
  );
}
