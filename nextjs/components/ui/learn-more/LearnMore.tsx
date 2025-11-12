import {
  Box,
  Card,
  Flex,
  Heading,
  IconButton,
  Input,
  InputGroup,
  InputRightAddon,
  Text,
  Tooltip
} from '@chakra-ui/react';

import { ArrowForwardIcon } from '@chakra-ui/icons';

export default function LearnMore({}) {
  return (
    <Box
      bgColor="#ec4176a0"
      marginTop={10}
      paddingX={{ base: 10, lg: 20, xl: 40 }}
      paddingY={{ base: 10, xl: 20 }}
      w="full"
    >
      <Flex
        alignItems="center"
        direction={{
          base: 'column',
          lg: 'row'
        }}
        justifyContent={{
          base: 'center',
          lg: 'space-around'
        }}
      >
        <Flex
          direction="column"
          marginRight={10}
          marginBottom={{ base: 5, lg: 0 }}
          maxWidth={500}
        >
          <Heading
            fontSize={{ base: 'xl', lg: '2xl', xl: '3xl' }}
            textColor="white"
          >
            Let's keep in touch?
          </Heading>
          <Text textColor="gray.200">
            Please send us any feature requests, general feedback, or any
            suggestions to improve your experience.
          </Text>
        </Flex>
        <Card
          bgColor="#11ffee40"
          _hover={{ transform: 'scale(1.02)' }}
          maxWidth={400}
          minWidth={300}
          padding={2}
          rounded="xl"
          shadow="dark-lg"
          width="40%"
        >
          <Tooltip label="Click the Next button">
            <InputGroup
              border="1px"
              borderColor="gray.300"
              borderRadius="7px"
              size="md"
            >
              <Input
                border={0}
                placeholder="Enter your email address"
                _placeholder={{ textColor: 'white' }}
                _focus={{ outline: 'none' }}
                textColor="white"
              />
              <InputRightAddon bgColor="#11eeff00" border={0} paddingX={0}>
                <IconButton
                  aria-label="Submit"
                  bgColor="#ec4176"
                  _hover={{ bgColor: '#cf408f' }}
                  icon={<ArrowForwardIcon fontSize="xl" />}
                  onClick={() => {}}
                  textColor="white"
                />
              </InputRightAddon>
            </InputGroup>
          </Tooltip>
        </Card>
      </Flex>
    </Box>
  );
}
