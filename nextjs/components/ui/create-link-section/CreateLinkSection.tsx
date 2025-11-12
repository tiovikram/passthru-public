import {
  AccordionButton,
  AccordionItem,
  AccordionIcon,
  AccordionPanel,
  Button,
  Container,
  Heading,
  Icon,
  Text,
  Tooltip
} from '@chakra-ui/react';

import { ChevronRightIcon, QuestionOutlineIcon } from '@chakra-ui/icons';

export default function CreateLinkSection({
  title,
  isActive,
  children,
  next,
  displayNextButton = true,
  isOptional = false,
  removePanelPadding = false
}: {
  title: string;
  isActive: boolean;
  children: React.ReactNode;
  next: () => void;
  displayNextButton?: boolean;
  isOptional?: boolean;
  removePanelPadding?: boolean;
}) {
  return (
    <AccordionItem isDisabled={!isActive}>
      <AccordionButton justifyContent="space-between">
        <Heading fontSize="lg" fontWeight="medium" marginY={1}>
          {title}
        </Heading>
        <Container marginX={0} w="fit-content">
          {isOptional ? (
            <Tooltip label="This section is optional">
              <QuestionOutlineIcon marginRight={2} />
            </Tooltip>
          ) : (
            <></>
          )}
          <AccordionIcon />
        </Container>
      </AccordionButton>
      <AccordionPanel
        borderColor="gray.200"
        borderStyle="solid"
        borderTopWidth={1}
        {...(removePanelPadding ? { paddingInline: 0 } : {})}
      >
        {children}
        {displayNextButton ? (
          <Button marginTop={3} onClick={next} w="full">
            <Text marginRight={0.5}> Next </Text>
            <Icon as={ChevronRightIcon} marginTop={0.5} fontSize="xl" />
          </Button>
        ) : (
          <></>
        )}
      </AccordionPanel>
    </AccordionItem>
  );
}
