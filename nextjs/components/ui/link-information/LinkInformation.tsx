import { useRouter } from 'next/navigation';

import { formatDistanceToNow } from "date-fns";

import {
  Card,
  Center,
  Flex,
  HStack,
  Icon,
  IconButton,
  Text,
  Tooltip
} from '@chakra-ui/react';

import {
  ArrowForwardIcon,
  DeleteIcon,
  EditIcon,
  LinkIcon,
  ViewIcon
} from '@chakra-ui/icons';

import { TbPointFilled } from 'react-icons/tb';
import { BsGraphUp } from 'react-icons/bs';

import { LinkInformationShort } from '@/models/link';

import PaywallWrapper from "@/components/ui/paywall/PaywallWrapper";
import { PlanType } from '@/models/plan';

export default function LinkInformation({
  linkData,
  openLinkPreview
}: {
  linkData: LinkInformationShort;
  openLinkPreview: (linkData: LinkInformationShort) => void;
}) {
  const router = useRouter();

  return (
    <Card padding={2} shadow="md" w="full">
      <HStack
        border={1}
        borderStyle="solid"
        borderRadius={5}
        borderColor="gray.200"
        paddingX={5}
        paddingY={3}
      >
        <Center marginRight={3} paddingY={5}>
          <LinkIcon fontSize="xl" textColor="gray.300" />
        </Center>
        <Flex direction="column">
          <Text
            fontWeight="bold"
            fontSize="md"
            maxWidth="250px"
            overflow="hidden"
            textOverflow="ellipsis"
            whiteSpace="nowrap"
          >
            {linkData.linkTitle}
          </Text>
          <Flex direction={{ base: 'column', md: 'row' }}>
            <Text
              fontSize="md"
              _hover={{
                textDecoration: 'underline',
                textColor: 'black'
              }}
              maxWidth="250px"
              overflow="hidden"
              textColor="gray.500"
              textOverflow="ellipsis"
              whiteSpace="nowrap"
            >
              {linkData.landingLink}
            </Text>
            <Flex justifyContent="flex-start" alignItems="center">
              <ArrowForwardIcon
                fontSize="lg"
                marginLeft={{ md: 2 }}
                marginRight={2}
                textColor="gray.500"
              />
              <Text
                fontSize="md"
                _hover={{
                  textDecoration: 'underline',
                  textColor: 'black'
                }}
                maxWidth="250px"
                overflow="hidden"
                textColor="gray.500"
                textOverflow="ellipsis"
                whiteSpace="nowrap"
              >
                {linkData.redirectLink}
              </Text>
            </Flex>
          </Flex>
          <Flex
            alignItems={{ base: 'flex-start', md: 'center' }}
            direction={{ base: 'column', md: 'row' }}
          >
            <Text
              fontSize="sm"
              _hover={{
                textDecoration: 'underline'
              }}
              textColor="gray.500"
            >
              Created {formatDistanceToNow(linkData.created, { addSuffix: true })}
            </Text>
            <Icon
              as={TbPointFilled}
              textColor="gray.500"
              display={{ base: 'none', md: 'inline' }}
            />
            <Text
              fontSize="sm"
              _hover={{
                textDecoration: 'underline'
              }}
              textColor="gray.500"
            >
              Modified {formatDistanceToNow(linkData.lastModified, { addSuffix: true })}
            </Text>
            <Icon
              as={TbPointFilled}
              display={{ base: 'none', md: 'inline' }}
              textColor="gray.500"
            />
            <Text
              fontSize="sm"
              _hover={{
                textDecoration: 'underline'
              }}
              textColor="gray.500"
            >
              {linkData.lastClicked
                ? 'Last Clicked ' + formatDistanceToNow(linkData.lastClicked, { addSuffix: true })
                : 'No visits yet'}
            </Text>
          </Flex>
        </Flex>
        <Flex justifyContent="flex-end" grow={1} alignSelf="center">
          <Flex direction={{ base: 'column', md: 'row' }}>
            <Tooltip label="Preview Link">
              <PaywallWrapper
                paywallProps={{
                  title: "Example",
                  subtitle: "Example",
                  minimumPlan: PlanType.Pro,
                  isActive: false,
                  closePaywall: () => {}
                }}
              >
              <IconButton
                aria-label="preview link"
                bgColor="#11eeff00"
                fontSize="md"
                _hover={{
                  bgColor: 'gray.200',
                  textColor: 'black'
                }}
                icon={<ViewIcon />}
                isRound={true}
                onClick={() => openLinkPreview(linkData)}
                size="sm"
                textColor="gray.500"
              />
              </PaywallWrapper>
            </Tooltip>
            <Tooltip label="View Analytics">
              <IconButton
                aria-label="view analytics"
                bgColor="#11eeff00"
                fontSize="md"
                _hover={{
                  bgColor: 'gray.200',
                  textColor: 'black'
                }}
                icon={<BsGraphUp />}
                isRound={true}
                onClick={() =>
                  router.push(`analytics?linkId=${linkData.linkId}`)
                }
                size="sm"
                textColor="gray.500"
              />
            </Tooltip>
            <Tooltip label="Edit Link">
              <IconButton
                aria-label="edit link"
                bgColor="#11eeff00"
                fontSize="md"
                _hover={{
                  bgColor: 'gray.200',
                  textColor: 'black'
                }}
                icon={<EditIcon />}
                isRound={true}
                size="sm"
                textColor="gray.500"
              />
            </Tooltip>
            <Tooltip label="Delete Link">
              <IconButton
                aria-label="delete link"
                bgColor="#11eeff00"
                fontSize="md"
                _hover={{
                  bgColor: 'gray.200',
                  textColor: 'black'
                }}
                icon={<DeleteIcon />}
                isRound={true}
                size="sm"
                textColor="gray.500"
              />
            </Tooltip>
          </Flex>
        </Flex>
      </HStack>
    </Card>
  );
}
