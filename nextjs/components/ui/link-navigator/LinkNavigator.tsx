import { useEffect, useState } from 'react';

import { Box, Heading, Progress, Text, useToast } from '@chakra-ui/react';

import { LinkInformationShort } from '@/models/link';
import getLinksWithBasicInfo from '@/server/get-links-with-basic-info';

import Link from './Link';

export default function LinkNavigator({
  defaultLinkId,
  selectedLinkId,
  setSelectedLinkId
}: {
  defaultLinkId: string,
  selectedLinkId: string,
  setSelectedLinkId: (selectedLinkId: string) => void,
}) {

  const toast = useToast();

  const [links, setLinks] = useState<LinkInformationShort[]>();
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    let isLoaded = false;
    setIsLoading(true);
    if (!isLoaded) {
      getLinksWithBasicInfo().then((links: LinkInformationShort[]) => {
        setLinks(links);
        if (!defaultLinkId) {
          setSelectedLinkId(links[0].linkId);
        }
        setIsLoading(false);
      }, (error: Error) => {
        toast({
          title: "Failed to retrieve links",
          description: `${error.toString()}`,
          status: "error",
          duration: 3000,
          isClosable: true,
        });
        setIsLoading(false);
      });
    }
    return () => {
      isLoaded = true;
    };
  }, []);

  return (
    <Box
      bgColor="white"
      borderRightRadius={5}
      boxShadow="xl"
      overflow="hidden"
      h="full"
      w={{ base: '0%', lg: '30%', xl: '25%' }}
    >
      <Heading
        fontSize="xl"
        paddingTop={4}
        paddingX={4}
        paddingBottom={2}
        marginBottom={isLoading ? 0 : 1}
        position="sticky"
        borderBottomStyle="solid"
        borderBottomWidth={1}
        borderBottomColor="black"
      >
        Links
      </Heading>
      {isLoading ? (
        <Progress colorScheme="gray" isIndeterminate size="xs"></Progress>
      ) : (
        <></>
      )}
      <Box
        borderStyle="dashed"
        bgColor="white"
        overflowX="hidden"
        overflowY="scroll"
        w="full"
        h="full"
      >
        {links ? (
          links.map((link: LinkInformationShort) => {
            return (
              <Link
                link={link}
                isSelected={ link.linkId === selectedLinkId }
                setSelectedLinkId={setSelectedLinkId}
              ></Link>
            );
          })
        ) : (
          <Box
            display="flex"
            justifyContent="center"
            paddingY={4}
            w="full"
          >
            <Text
              color="gray.500"
            >No links yet...</Text>
          </Box>
        )}
      </Box>
    </Box>
  );
}
