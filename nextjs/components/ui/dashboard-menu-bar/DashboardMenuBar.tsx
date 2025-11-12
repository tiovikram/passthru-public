'use client';

import React, { useState, useEffect } from 'react';

import Image from 'next/image';
import { useRouter } from "next/navigation";

import {
  Box,
  Drawer,
  DrawerCloseButton,
  DrawerContent,
  DrawerOverlay,
  Flex,
  HStack,
  IconButton,
  Tooltip,
  useDisclosure,
  useToast,
} from '@chakra-ui/react';

import { HamburgerIcon, SettingsIcon } from '@chakra-ui/icons';
import { RiLogoutBoxRLine } from 'react-icons/ri';

import { ChakraProvider } from '@/app/providers';

import StandardFeatureMenu from '@/components/ui/feature-menu/StandardFeatureMenu';
import ProFeatureMenu from '@/components/ui/feature-menu/ProFeatureMenu';

import { PlanType } from '@/models/plan';

import { createClient } from "@/utils/supabase/client";

export default function DashboardMenuBar({
  children
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const toast = useToast();

  const [ planType, setPlanType ] = useState<PlanType>();

  useEffect(() => {
    if (!planType) {
        const supabase = createClient();
        supabase.auth.getUser().then(
          ({ data, error }) => {
            if (error || !data.user) {
              toast({
                title: "Unable to get user",
                description: "Failed to get user information",
                status: "error",
                duration: 3000,
                isClosable: true,
              });
            }
            fetch(
              `${process.env.NEXT_PUBLIC_SITE_URL!}/api/user/get-user-plan/${data.user?.id}`
            ).then(async (response: Response) => {
              if (response.status !== 200) {
                useToast({
                  title: "Unable to get user plan",
                  description: "Unable to retrieve details about user plan",
                  status: "error",
                  duration: 3000,
                  isClosable: true,
                });
              }
              response.json().then((serializedData: string) => {
                const deserializedData : { plan: PlanType }
                  = JSON.parse(serializedData);
                setPlanType(deserializedData.plan);
              });
            })
          }
        );
    }
  }, []);

  const { isOpen, onOpen, onClose } = useDisclosure();

  function signOut() {
    const supabase = createClient();

    supabase.auth.signOut().then(() => {
      router.push("/");
    });
  }

  return (
    <ChakraProvider>
      <Box bgColor="#fbfbfb" h="100vh" overflowY="scroll" w="100wh">
        <Box
          bgColor="white"
          borderBottom={1}
          borderStyle="solid"
          borderColor="gray.200"
          boxShadow="xs"
          paddingX={5}
          paddingY={2}
          position="sticky"
          w="full"
        >
          <Flex justifyContent="space-between" alignItems="center">
            <Tooltip label="Menu">
              <IconButton
                aria-label="menu"
                fontSize="lg"
                icon={<HamburgerIcon />}
                isRound={true}
                onClick={onOpen}
                variant="ghost"
              />
            </Tooltip>
            <Box
              paddingTop={1}
              paddingLeft={{base: 0, md: 10}}
            >
              <Image
                alt="Passthru logo"
                height={0}
                src="https://static.passthru.ai/passthru-logo-black.png"
                style={{ width: "100px" }}
                width={100}
                priority
              ></Image>
            </Box>
            <HStack>
              <Tooltip label="User Settings">
                <IconButton
                  aria-label="settings"
                  fontSize="lg"
                  icon={<SettingsIcon />}
                  isRound={true}
                  variant="ghost"
                />
              </Tooltip>
              <Tooltip label="Logout">
                <IconButton
                  aria-label="logout"
                  fontSize="lg"
                  icon={<RiLogoutBoxRLine />}
                  isRound={true}
                  onClick={() => signOut()}
                  variant="ghost"
                />
              </Tooltip>
            </HStack>
          </Flex>
        </Box>
        <Drawer isOpen={isOpen} placement="left" onClose={onClose}>
          <DrawerOverlay />
          <DrawerContent
            borderRightRadius={10}
            overflow="hidden"
            paddingTop={12}
            shadow="dark-lg"
          >
            <DrawerCloseButton marginTop={2} marginRight={1} />
            <Flex
              alignItems="flex-start"
              direction="column"
              justifyContent="space-between"
              h="full"
              w="full"
            >
              { planType === PlanType.Pro ? (
                <ProFeatureMenu close={onClose} />
              ) : (
                <StandardFeatureMenu close={onClose} />
              )}
              <Flex
                borderBottomStyle="solid"
                borderBottomColor="gray.500"
                borderBottomWidth={1}
                justifyContent="center"
                marginBottom={5}
                marginLeft={5}
                marginRight={12}
                maxWidth={285}
                paddingBottom={3}
                w="full"
              >
                <Image
                  alt="Passthru logo"
                  height={0}
                  width={100}
                  src="https://static.passthru.ai/passthru-logo-black.png"
                  style={{ width: "100px" }}
                  priority
                ></Image>
              </Flex>
            </Flex>
          </DrawerContent>
        </Drawer>
        {children}
      </Box>
    </ChakraProvider>
  );
}