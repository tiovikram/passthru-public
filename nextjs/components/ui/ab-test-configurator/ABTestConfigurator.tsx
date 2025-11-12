import { StaticImport } from 'next/dist/shared/lib/get-img-props';

import {
  Button,
  HStack,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  Text,
  VStack
} from '@chakra-ui/react';
import { ChevronDownIcon } from '@chakra-ui/icons';

import ABTestItem from '@/components/ui/ab-test-item';
import ABTestSlot from '@/components/ui/ab-test-slot';

import calculateAbTestIntervals from '@/utils/ab-test/ab-test-interval-calculator';

type ImgSrc = string | StaticImport;

export default function ABTestConfigurator({
  abTestDuration,
  abTestItems,
  setAbTestDuration,
  setAbTestItems
}: {
  abTestDuration: string;
  abTestItems: ImgSrc[];
  setAbTestDuration: (abTestDuration: string) => void;
  setAbTestItems: (selectedImages: ImgSrc[]) => void;
}) {
  function swapPositions(index: number, otherIndex: number) {
    // Create a copy to preserve immutability and keep function pure for rendering
    const updatedAbTestItems = [...abTestItems];
    updatedAbTestItems[index] = abTestItems[otherIndex];
    updatedAbTestItems[otherIndex] = abTestItems[index];
    setAbTestItems(updatedAbTestItems);
  }

  const abTestIntervals = calculateAbTestIntervals(
    abTestDuration,
    abTestItems.length
  );

  return (
    <VStack alignItems="flex-start">
      <HStack paddingLeft={3} paddingTop={3}>
        <Text fontWeight="bold"> A/B Test Duration </Text>
        <Menu>
          <MenuButton as={Button} rightIcon={<ChevronDownIcon />}>
            {abTestDuration}
          </MenuButton>
          <MenuList paddingX={0}>
            <MenuItem onClick={() => setAbTestDuration('12h')}>12h</MenuItem>
            <MenuItem onClick={() => setAbTestDuration('24h')}>24h</MenuItem>
            <MenuItem onClick={() => setAbTestDuration('36h')}>36h</MenuItem>
            <MenuItem onClick={() => setAbTestDuration('48h')}>48h</MenuItem>
          </MenuList>
        </Menu>
      </HStack>
      {abTestItems.map((value: string | StaticImport, index: number) => {
        return (
          <ABTestSlot key={index} index={index} swapPositions={swapPositions}>
            <ABTestItem
              index={index}
              image={value}
              start={abTestIntervals[index]}
              end={abTestIntervals[index + 1]}
            ></ABTestItem>
          </ABTestSlot>
        );
      })}
    </VStack>
  );
}
