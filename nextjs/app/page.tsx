'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';

import {
  Box,
  Button,
  Flex,
  HStack,
  Text,
  VStack,
  chakra
} from '@chakra-ui/react';

import { ChakraProvider } from '@/app/providers';

import Features from '@/components/ui/features';
import Footer from '@/components/ui/footer';
import Pricing from '@/components/ui/pricing';

import LearnMore from '@/components/ui/learn-more/LearnMore';

export default function LandingPage() {
  const router = useRouter();

  return (
    <ChakraProvider>
      <Box
        w="full"
        h="full"
        bgGradient="linear(to bottom right, #262254, #262254, #262254, #262254,#9a77cf, #ff004c)"
        justifyContent="center"
      >
        <VStack width="100wh" height="100vh" overflowY="scroll">
          <Flex
            w="full"
            flexDirection={{ base: 'column', sm: 'row' }}
            justifyContent="space-between"
            alignItems="center"
            px={5}
            py={5}
            bgColor={{ base: '#262254', md: '#11ffee00' }}
          >
            <Flex flexGrow={1} paddingBottom={{ base: 3, sm: 0 }}>
              <Image
                src="https://static.passthru.ai/passthru-logo.png"
                width={175}
                height={35}
                alt="Passthru logo"
                priority
              ></Image>
            </Flex>
            <HStack>
              <Button
                color="white"
                _hover={{ bgColor: '#635f8d' }}
                variant="ghost"
                onClick={() => router.push('#features')}
              >
                Features
              </Button>
              <Button
                color="white"
                variant="ghost"
                _hover={{ bgColor: '#635f8d' }}
                onClick={() => router.push('#pricing')}
              >
                Pricing
              </Button>
              <Button
                bgColor="#ec4176"
                color="white"
                _hover={{ bgColor: '#cf408f' }}
                onClick={() => router.push("/user/login")}
              >
                Login
              </Button>
            </HStack>
          </Flex>
          <Box px={8} py={24} mx="auto">
            <Box
              w={{
                base: 'full',
                md: 11 / 12,
                xl: 9 / 12
              }}
              mx="auto"
              textAlign={{
                base: 'left',
                md: 'center'
              }}
            >
              <chakra.h1
                mb={6}
                fontSize={{
                  base: '4xl',
                  md: '6xl'
                }}
                fontWeight="bold"
                lineHeight="none"
                letterSpacing={{
                  base: 'normal',
                  md: 'tight'
                }}
                color="gray.200"
                _dark={{
                  color: 'gray.100'
                }}
              >
                <Text
                  display={{
                    base: 'block',
                    lg: 'inline'
                  }}
                  w="full"
                  bgClip="text"
                  bgGradient="linear(to-br, #e6c86c, #e6c86c, #cacbce)"
                  fontWeight="extrabold"
                >
                  Maximize
                </Text>
                {" "}your organic marketing reach with AI
              </chakra.h1>
              <chakra.h3
                px={{
                  base: 0,
                  lg: 24
                }}
                mb={6}
                fontSize={{
                  base: 'lg',
                  md: 'xl'
                }}
                color="gray.300"
                _dark={{
                  color: 'gray.300'
                }}
              >
                Effortlessly generate and share highly-engaging previews for{' '}
                <Text display="inline">your content</Text> across all social
                media platforms.
              </chakra.h3>
            </Box>
            <Box
              w={{
                base: 'full',
                md: 10 / 12
              }}
              mx="auto"
              mt={20}
              textAlign="center"
            >
            </Box>
          </Box>
          <Box id="features">
            <Features></Features>
          </Box>
          <Box id="pricing">
            <Pricing></Pricing>
          </Box>
          <LearnMore></LearnMore>
          <Footer />
        </VStack>
      </Box>
    </ChakraProvider>
  );
}
