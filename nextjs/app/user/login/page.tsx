'use client';

import Image from 'next/image';

import {
  Box,
  Button,
  Card,
  Divider,
  Icon,
  Input,
  VStack
} from '@chakra-ui/react';

import { FaTwitter } from 'react-icons/fa';

import { loginWithTwitter } from '@/server/user-authentication';

export default function Login({}) {
  return (
    <Card padding={5} bgColor="#11eeff0f" shadow="dark-lg">
      <VStack justifyContent="center">
        <Box
          w="full"
          display="flex"
          justifyContent="center"
          marginY={2}
        >
          <Image
            alt="Passthru logo" 
            height={0}
            src="https://static.passthru.ai/passthru-logo.png"
            style={{ width: "150px" }}
            width={150}
            priority
          >
          </Image>
        </Box>
        <Divider />
        <Button
          w="full"
          bgColor="rgba(69,156,240)"
          fontWeight="semibold"
          _hover={{ transform: 'scale(1.03)' }}
          marginY={1}
          onClick={() => loginWithTwitter()}
          textColor="white"
        >
          <Icon as={FaTwitter} fontSize="lg" marginRight={2} />
          Login with Twitter
        </Button>
        <Divider />
        <Input
          marginTop={1}
          placeholder="Username"
          color="white"
        />
        <Input
          marginBottom={1}
          placeholder="Password"
          color="white"
        />
        <Divider />
        <Button
          bgColor="#ef026d"
          color="white"
          _hover={{ bgColor: "#cf408f", transform: "scale(1.02)" }}
          marginY={1}
          w="full"
        >
          Login
        </Button>
      </VStack>
    </Card>
  );
}
