'use client';

import { useState, useEffect } from 'react';

import { useRouter } from 'next/navigation';

import {
  Card,
  Center,
  Container,
  Divider,
  IconButton,
  Input,
  InputGroup,
  InputLeftAddon,
  InputRightAddon,
  Spinner,
  Tooltip,
  VStack,
  useDisclosure
} from '@chakra-ui/react';

import { SearchIcon } from '@chakra-ui/icons';
import { TbArrowsSort } from 'react-icons/tb';

import CreateLinkSpeedDial from '@/components/ui/create-link-speed-dial/CreateLinkSpeedDial';
import LinkInformation from '@/components/ui/link-information';
import LinkSummaryView from '@/components/ui/link-summary-view';

import { PlanNotFoundError } from "@/errors/plan-not-found-error";

import { LinkInformationShort, LinkInformationExpanded } from '@/models/link';

import { UserServiceProvider } from "@/providers/user-service-provider";

import getLinksWithBasicInfo from '@/server/get-links-with-basic-info';
import getLinkWithExpandedInfo from '@/server/get-link-with-expanded-info';

import { ImageSelectionService } from '@/services/image-selection-service';

import { DefaultUserServiceTestSettings } from "@/test-utils/user-service-test-settings";
import { PlanType } from '@/models/plan';

const NUM_SKELETON_IMAGES = 16;

const placeholderPreviewLink = {
  created: new Date(1970, 0, 1),
  landingLink: 'passthru.ai/placeholder',
  lastClicked: new Date(1970, 0, 1),
  lastModified: new Date(1970, 0, 1),
  linkId: 'placeholder-id',
  linkTitle: 'Placeholder Link',
  redirectLink: 'example.com/placeholder'
};

export default function LinksPage({}) {
  const router = useRouter();

  const [links, setLinks] = useState<LinkInformationShort[]>([]);
  const [imageSelectionService, setImageSelectionService] =
    useState<ImageSelectionService>();

  useEffect(() => {
    let loaded = false;
    if (!loaded) {
      getLinksWithBasicInfo().then((links: LinkInformationShort[]) =>
        setLinks(links)
      );
    }

    if (!imageSelectionService) {
      const userServiceProvider = new UserServiceProvider(process.env.ENVIRONMENT!);
      try {
        const userService = userServiceProvider.provideUserService(
          DefaultUserServiceTestSettings
        );
        setImageSelectionService(
          new ImageSelectionService(PlanType.Standard)
        );
      } catch (error) {
        console.log("error ", error);
        console.log("error type ", typeof(error));
        if (error instanceof PlanNotFoundError) {
          router.push("/");
        } else {
          throw error;
        }
      }
    }

    return () => {
      loaded = true;
    };
  }, []);

  const [speedDialLinkAddress, setSpeedDialLinkAddress] = useState<string>('');

  const [search, setSearch] = useState('');
  const [isSearchLoading, setSearchLoading] = useState(false);

  const [previewFocusLink, setPreviewFocusLink] =
    useState<LinkInformationShort>(placeholderPreviewLink);
  const { isOpen, onOpen, onClose } = useDisclosure();

  async function openLinkPreview(
    linkData: LinkInformationShort
  ): Promise<void> {
    const generateEmptyAssets = () => {
      const emptyAssets: null[] = [];
      for (let _ = 0; _ < NUM_SKELETON_IMAGES; _++) {
        emptyAssets.push(null);
      }
      return emptyAssets;
    };
    const linkDataWithEmptyAssets = {
      ...linkData,
      assets: generateEmptyAssets()
    };
    setPreviewFocusLink(linkDataWithEmptyAssets);
    onOpen();
    getLinkWithExpandedInfo(linkData.linkId).then(
      (expandedLinkData: LinkInformationExpanded) => {
        setPreviewFocusLink(expandedLinkData);
      }
    );
  }

  return (
    <Container minWidth="fit-content" maxWidth={573} overflowX="hidden">
      <Center marginTop="15%" paddingY={5}>
        <CreateLinkSpeedDial
          linkAddress={speedDialLinkAddress}
          setLinkAddress={setSpeedDialLinkAddress}
          onSubmit={() => {
            router.push(`/dashboard/create-link?link=${speedDialLinkAddress}`);
          }}
        />
      </Center>
      <Divider marginY={5} />
      <VStack
        paddingY={2}
      >
        <Card padding={1} borderColor="gray.300" shadow="md" w="full">
          <InputGroup
            border={1}
            borderRadius={5}
            borderStyle="solid"
            borderColor="gray.300"
          >
            <InputLeftAddon bgColor="#11eeff00" border="none">
              <SearchIcon fontSize="lg" textColor="gray.400" />
            </InputLeftAddon>
            <Tooltip label="Search for an existing link">
              <Input
                bgColor="#11eeff00"
                border="none"
                paddingX={0}
                placeholder="Search"
              />
            </Tooltip>
            <InputRightAddon bgColor="#11eeff00" border="none" paddingX={0}>
              {isSearchLoading ? (
                <Tooltip label="Loading search results">
                  <Spinner
                    color="gray.400"
                    emptyColor="gray.200"
                    size="md"
                    speed="0.5s"
                    thickness="2px"
                  />
                </Tooltip>
              ) : (
                <Tooltip label="Sort">
                  <IconButton
                    aria-label="sort"
                    fontSize="lg"
                    _hover={{
                      bgColor: 'gray.100',
                      textColor: 'gray.700'
                    }}
                    icon={<TbArrowsSort />}
                    isRound={true}
                    textColor="gray.500"
                    variant="ghost"
                  />
                </Tooltip>
              )}
            </InputRightAddon>
          </InputGroup>
        </Card>
        {links.map((link: LinkInformationShort) => (
          <LinkInformation
            key={link.linkId}
            linkData={{
              ...link
            }}
            openLinkPreview={openLinkPreview}
          />
        ))}
      </VStack>
      <LinkSummaryView
        imageSelectionService={imageSelectionService as ImageSelectionService}
        isOpen={isOpen}
        onClose={onClose}
        linkData={previewFocusLink}
      />
    </Container>
  );
}
