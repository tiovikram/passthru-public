import Image from 'next/image';
import { StaticImport } from 'next/dist/shared/lib/get-img-props';

import { formatDistance, formatRelative } from "date-fns";

import { Box, HStack, Text, Tooltip, VStack } from '@chakra-ui/react';

import { CalendarIcon, TimeIcon } from '@chakra-ui/icons';

export default function ABTestItem({
  index,
  image,
  start,
  end
}: {
  index: number;
  image: string | StaticImport;
  start: Date;
  end: Date;
}) {
  function handleDragStart(event: DragEvent): void {
    event.dataTransfer?.setData(
      'application/json',
      JSON.stringify({ id: index })
    );
    if (event.dataTransfer) {
      event.dataTransfer.dropEffect = 'move';
    }
  }

  return (
    <Tooltip label="Drag and drop to change order">
      <Box
        borderColor="gray.500"
        borderRadius={5}
        borderWidth={2}
        draggable="true"
        onDragStart={($event) =>
          handleDragStart($event as unknown as DragEvent)
        }
        w="full"
      >
        <HStack>
          <Box borderRadius={5} margin={1.5} overflow="hidden">
            <Image
              alt="image"
              src={image}
              width={170}
              height={0}
              style={{ width: '170px', height: 'auto' }}
            ></Image>
          </Box>
          <VStack alignItems="flex-start" marginLeft={2}>
            <HStack>
              <CalendarIcon />
              <Text alignItems="center" fontSize="sm">
                Start: { formatRelative(start, new Date()) }
              </Text>
            </HStack>
            <HStack>
              <CalendarIcon />
              <Text alignItems="center" fontSize="sm">
                End: { formatRelative(end, new Date()) }
              </Text>
            </HStack>
            <HStack>
              <TimeIcon />
              <Text alignItems="center" fontSize="sm">
                Duration: { formatDistance(end, start) }
              </Text>
            </HStack>
          </VStack>
        </HStack>
      </Box>
    </Tooltip>
  );
}
