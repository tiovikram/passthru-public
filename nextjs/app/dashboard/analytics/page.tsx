'use client';

import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';

import { Flex, HStack, Stack, VStack } from '@chakra-ui/react';

import ClickGraph from '@/components/ui/analytics/clicks';
import RegionGraph from '@/components/ui/analytics/region';
import PlatformGraph from '@/components/ui/analytics/platform';
import LinkNavigator from '@/components/ui/link-navigator';

function ClickGraphSuspenseWrapper({ selectedLinkId, defaultLinkId } : {
  selectedLinkId: string,
  defaultLinkId: string, 
}) {
  const searchParams = useSearchParams();

  return (
    <ClickGraph linkId={
      selectedLinkId ? selectedLinkId :
      searchParams.get("linkId") ? 
      searchParams.get("linkId") as string
      : defaultLinkId
    } />
  );
}

export default function Page({}) {

  const [linkId, setLinkId] = useState<string>("");

  return (
    <HStack alignItems="flex-start" h="full" w="full">
      <LinkNavigator
        defaultLinkId={linkId ? linkId : ''}
        selectedLinkId={linkId}
        setSelectedLinkId={setLinkId}
      />
      <Flex justifyContent="center" paddingTop={10} w="full">
        <VStack alignItems="center">
          <Suspense>
            <ClickGraphSuspenseWrapper
              selectedLinkId={linkId}
              defaultLinkId={linkId}
            />
          </Suspense>
          <Stack
            direction={{
              base: 'column',
              md: 'row'
            }}
          >
            <RegionGraph />
            <PlatformGraph />
          </Stack>
        </VStack>
      </Flex>
    </HStack>
  );
}