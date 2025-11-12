'use client';

import { ChakraProvider } from '@/app/providers';

import { Box, Center } from '@chakra-ui/react';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <ChakraProvider>
      <Box
        h="full"
        w="full"
        bgGradient="linear(to bottom right, #262254, #262254, #262254, #262254,#9a77cf, #ff004c)"
        justifyContent="center"
      >
        <Center width="100wh" height="100vh" overflowY="scroll">
          {children}
        </Center>
      </Box>
    </ChakraProvider>
  );
}
