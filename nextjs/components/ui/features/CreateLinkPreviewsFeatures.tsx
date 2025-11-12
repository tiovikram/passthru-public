import React, { useState } from 'react';

import { Center, Flex, IconButton, Square } from '@chakra-ui/react';

import { ChevronLeftIcon, ChevronRightIcon } from '@chakra-ui/icons';

import FeatureDisplay, { Mode } from '@/components/ui/features/FeatureDisplay';
import SelectImagesPreview from '@/components/ui/features/SelectImagesPreview';
import ShareLinkPreview from '@/components/ui/features/ShareLinkPreview';
import SubmitLinkPreview from '@/components/ui/features/SubmitLinkPreview';

export default function CreateLinkPreviewsFeature({}) {
  const [step, setStep] = useState(0);

  function incrementStep() {
    setStep(step + 1);
  }

  const steps: {
    subheading: string;
    description: string;
    preview: React.ReactNode;
  }[] = [
    {
      subheading: 'Paste the link to your content',
      description:
        'Passthru automatically parses the content on the page and generates options for content previews.',
      preview: <SubmitLinkPreview incrementStep={incrementStep} />
    },
    {
      subheading: 'Select the thumbnail',
      description:
        'Choose AI-generated thumbnails which will boost the engagement with your content on social media.',
      preview: <SelectImagesPreview incrementStep={incrementStep} />
    },
    {
      subheading: 'Share your Passthru.ai link',
      description:
        'Passthru generates a shortened link with the preview that passes through to your content when clicked.',
      preview: <ShareLinkPreview />
    }
  ];

  // Note: make the dot menu below generic before committing
  return (
    <FeatureDisplay
      mode={Mode.Standard}
      heading={'Effortlessly Create Previews and Share Your Content'}
      subheading={steps[step].subheading}
      description={steps[step].description}
      children={
        <Flex
          alignItems="center"
          alignSelf="center"
          direction="column"
          marginX={{ base: 10, lg: 20 }}
        >
          <Flex alignItems="center" marginBottom={5}>
            <IconButton
              aria-label="previous step"
              bgColor="#ec4176"
              fontSize="3xl"
              _hover={{ bgColor: '#cf408f' }}
              icon={<ChevronLeftIcon />}
              marginRight={5}
              onClick={() => {
                if (step > 0) setStep(step - 1);
              }}
              shadow="dark-lg"
              textColor="white"
            />
            <Center
              minHeight={{ base: 0, lg: 350 }}
              minWidth={{ base: 0, lg: 500 }}
            >
              {steps[step].preview}
            </Center>
            <IconButton
              aria-label="next-step"
              bgColor="#ec4176"
              fontSize="3xl"
              _hover={{ bgColor: '#cf408f' }}
              icon={<ChevronRightIcon />}
              marginLeft={5}
              onClick={() => {
                if (step < steps.length - 1) setStep(step + 1);
              }}
              shadow="dark-lg"
              textColor="white"
            />
          </Flex>
          <Flex>
            <Square
              bg={step === 0 ? 'white' : '#11eeff0f'}
              size={2}
              borderRadius="3px"
              shadow="dark-lg"
            ></Square>
            <Square
              bg={step === 1 ? 'white' : '#11eeff0f'}
              size={2}
              borderRadius="3px"
              marginX={3}
              shadow="dark-lg"
            ></Square>
            <Square
              bg={step === 2 ? 'white' : '#11eeff0f'}
              size={2}
              borderRadius="3px"
              shadow="dark-lg"
            ></Square>
          </Flex>
        </Flex>
      }
    ></FeatureDisplay>
  );
}
