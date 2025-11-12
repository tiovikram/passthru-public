import React from 'react';

import NextLink from 'next/link';

import { formatDistanceToNow } from "date-fns";

import {
  Button,
  Drawer,
  DrawerCloseButton,
  DrawerContent,
  DrawerOverlay,
  Flex,
  Icon,
  Skeleton,
  Text,
  Tooltip,
  VStack
} from '@chakra-ui/react';
import { EditIcon, DeleteIcon } from '@chakra-ui/icons';

import { BsGraphUp } from 'react-icons/bs';

import Section from '@/components/ui/link-summary-view/Section';
import SelectedPreviewsDisplay from '@/components/ui/selected-previews-display';
import LineItem from '@/components/ui/link-summary-view/LineItem';
import LinkActivityItem from '@/components/ui/link-summary-view/LinkActivityItem';
import ClickGraph from '@/components/ui/analytics/clicks';

import GeneratedImage from '@/models/generated-image';
import { ImmutableAsset } from '@/models/asset';
import { LinkInformationShort, LinkInformationExpanded } from '@/models/link';
import { LinkActivity } from '@/models/link-activity';

import { ImageSelectionService } from '@/services/image-selection-service';

export default function LinkSummaryView({
  imageSelectionService,
  isOpen,
  onClose,
  linkData
}: {
  imageSelectionService: ImageSelectionService;
  isOpen: boolean;
  onClose: () => void;
  linkData: LinkInformationShort;
}) {
  return (
    <Drawer
      isOpen={isOpen}
      onClose={onClose}
      placement="right"
      size={{ base: 'xs', sm: 'sm' }}
    >
      <DrawerOverlay />
      <DrawerContent
        borderLeftRadius={10}
        overflow="hidden"
        paddingTop={2}
        paddingRight={4}
        shadow="dark-lg"
      >
        <DrawerCloseButton
          alignSelf="flex-end"
          position="relative"
          marginRight={8}
          marginY={2}
        />
        <VStack
          alignItems="flex-start"
          overflowY="scroll"
          paddingBottom={2}
          paddingX={6}
          w="100%"
        >
          <Text
            borderBottom={1}
            borderBottomColor="black"
            borderBottomStyle="solid"
            fontSize="lg"
            fontWeight="bold"
            paddingBottom={1}
            paddingLeft={1}
            w="full"
            textOverflow="ellipsis"
          >
            {linkData.linkTitle}
          </Text>
          <Section
            sectionTitle="Link Information"
            children={
              <>
                {[
                  { name: 'Landing link', value: linkData.landingLink },
                  { name: 'Redirect link', value: linkData.redirectLink }
                ].map((lineItem) => (
                  <LineItem
                    key={lineItem.name}
                    name={lineItem.name}
                    value={lineItem.value}
                  />
                ))}
              </>
            }
          />
          <Section
            sectionTitle="Previews"
            children={
              <SelectedPreviewsDisplay
                imageSelectionService={imageSelectionService}
                images={
                  (linkData as LinkInformationExpanded).assets
                    ? (linkData as LinkInformationExpanded).assets.map(
                        (asset: ImmutableAsset) => {
                          return asset
                            ? {
                                imageUrl: asset.assetUrl,
                                imagePrompt: '',
                                isActive: asset.isActive
                              }
                            : null;
                        }
                      )
                    : []
                }
                isReadOnly={true}
                setImages={(images: (GeneratedImage | null)[]) => {}}
                setSelectedImages={(selectedImages: string[]) => {}}
                width="80px"
              />
            }
          />
          <Section
            sectionTitle="Analytics Summary"
            children={<ClickGraph linkId={linkData.linkId} />}
          />
          <Section
            sectionTitle="Metadata"
            children={
              <>
                {[
                  { name: 'Created', value: formatDistanceToNow(linkData.created, { addSuffix: true }) },
                  {
                    name: 'Last Modified',
                    value: formatDistanceToNow(linkData.lastModified, { addSuffix: true })
                  },
                  {
                    name: 'Last Clicked',
                    value: formatDistanceToNow(linkData.lastClicked, { addSuffix: true })
                  }
                ].map((lineItem) => (
                  <LineItem
                    key={lineItem.name}
                    name={lineItem.name}
                    value={lineItem.value}
                  />
                ))}
              </>
            }
          />
          <Section
            sectionTitle="Security"
            children={
              <>
                {[
                  {
                    name: 'Passcode',
                    value: (linkData as LinkInformationExpanded).linkSecurity
                      ?.passcode
                      ? (linkData as LinkInformationExpanded).linkSecurity
                          ?.passcode
                      : 'None'
                  },
                  {
                    name: 'Allow access from',
                    value: (linkData as LinkInformationExpanded).linkSecurity
                      ?.accessStartAt
                      ? (
                          linkData as LinkInformationExpanded
                        ).linkSecurity?.accessStartAt.toUTCString()
                      : 'None'
                  },
                  {
                    name: 'Allow access till',
                    value: (linkData as LinkInformationExpanded).linkSecurity
                      ?.accessEndAt
                      ? (
                          linkData as LinkInformationExpanded
                        ).linkSecurity?.accessEndAt.toUTCString()
                      : 'None'
                  }
                ].map((lineItem) => (
                  <LineItem
                    key={lineItem.name}
                    name={lineItem.name}
                    value={lineItem.value}
                  />
                ))}
              </>
            }
          />
          <Section
            sectionTitle="Activity History"
            children={
              <>
                {(linkData as LinkInformationExpanded).linkActivity ? (
                  (linkData as LinkInformationExpanded).linkActivity.map(
                    (linkActivity: LinkActivity) => {
                      return (
                        <LinkActivityItem
                          key={linkActivity.performedAt.toString()}
                          linkActivity={linkActivity}
                        ></LinkActivityItem>
                      );
                    }
                  )
                ) : (
                  <Skeleton>
                    <Flex w="full" height={20}></Flex>
                  </Skeleton>
                )}
              </>
            }
          />
          <Section
            sectionTitle="Quick Actions"
            children={
              <>
                {[
                  { href: '', icon: BsGraphUp, title: 'View Analytics' },
                  { href: '', icon: EditIcon, title: 'Edit Link' }
                ].map((action) => {
                  return (
                    <Button
                      key={action.title}
                      as={NextLink}
                      href={action.href}
                      paddingY={2}
                      w="full"
                    >
                      <Icon as={action.icon} fontSize="sm" marginRight={1} />
                      <Text fontSize="sm" fontWeight="semibold">
                        {action.title}
                      </Text>
                    </Button>
                  );
                })}
                <Button
                  bgColor="#d80000"
                  _hover={{ bgColor: '#c00000' }}
                  paddingY={2}
                  w="full"
                >
                  <DeleteIcon fontSize="sm" marginRight={1} textColor="white" />
                  <Text fontSize="sm" fontWeight="semibold" textColor="white">
                    {' '}
                    Delete Link{' '}
                  </Text>
                </Button>
              </>
            }
          />
          <Flex alignItems="flex-end" h="100%">
            <Tooltip label="Please include this info while reporting issues">
              <Text
                borderBottom={1}
                borderBottomColor="gray.400"
                borderBottomStyle="dashed"
                fontSize="xs"
                _hover={{ borderBottomColor: 'black', textColor: 'black' }}
                marginLeft={1}
                textColor="gray.400"
              >
                Debug Information: {linkData.linkId}
              </Text>
            </Tooltip>
          </Flex>
        </VStack>
      </DrawerContent>
    </Drawer>
  );
}
