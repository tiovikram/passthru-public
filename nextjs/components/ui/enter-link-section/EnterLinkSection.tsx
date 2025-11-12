import { Dispatch, SetStateAction, Suspense } from "react";

import { useSearchParams } from "next/navigation";

import { Button, Icon, VStack, useToast } from '@chakra-ui/react';

import {
  MdOutlineFileUpload,
  MdOutlineScreenshotMonitor
} from 'react-icons/md';
import { RiSparkling2Line } from 'react-icons/ri';

import CreateLinkSection from '@/components/ui/create-link-section';
import CreateLinkSpeedDial from '@/components/ui/create-link-speed-dial';
import FileUpload from '@/components/ui/file-upload';
import EnterLinkSectionButton from '@/components/ui/enter-link-section/EnterLinkSectionButton';

import GeneratedImage from '@/models/generated-image';
import generateAIPreviews from '@/server/generate-ai-previews';
import screenshotSitePreview from '@/server/screenshot-site-preview';

import { LinkValidationService } from '@/services/link-validation-service';
import { SettingsProvider } from '@/providers/settings-provider';
import { PlanType } from "@/models/plan";

function LinkInput({ linkAddress, setLinkAddress }: {
  linkAddress: string | null,
  setLinkAddress: (linkAddress: string) => void,
}) {

  const searchParams = useSearchParams();

  return (
    <CreateLinkSpeedDial
      linkAddress={
        linkAddress ? linkAddress as string
        : searchParams.get("link") ? searchParams.get("link") as string
        : ""
      }
      setLinkAddress={(linkAddress: string) => {
        setLinkAddress(linkAddress);
      }}
      onSubmit={() => {
        console.log(linkAddress);
      }}
    />
  );

}

export default function EnterLinkSection({
  displayPaywall,
  generatedImages,
  linkAddress,
  linkValidationService,
  next,
  setLinkAddress,
  setGeneratedImages,
  settingsProvider,
  userPlan, 
}: {
  displayPaywall: (title: string, subtitle: string, minimumPlan: PlanType) => void,
  generatedImages: (GeneratedImage | null)[];
  linkAddress: string | null;
  linkValidationService: LinkValidationService;
  next: () => void;
  setLinkAddress: Dispatch<SetStateAction<string>>;
  setGeneratedImages: (generatedImages: (GeneratedImage | null)[]) => void;
  settingsProvider: SettingsProvider;
  userPlan: PlanType;
}) {
  const toast = useToast();

  function validateLinkAddress(linkAddress: string | null): boolean {
    if (
      linkAddress == null ||
      !linkValidationService.validateLink(linkAddress)
    ) {
      toast({
        title: 'Link is invalid',
        description: 'Please enter a link in the correct format',
        status: 'error',
        duration: 3000,
        isClosable: true
      });
      return false;
    }
    return true;
  }

  function errorAlert(errorMessage: string, errorDescription: string): void {
    toast({
      title: errorMessage,
      description: errorDescription,
      status: 'error',
      duration: 3000,
      isClosable: true
    });
  }

  function generateEmptyImages(numImages: number): null[] {
    const emptyImages = [];
    for (let _ = 0; _ < numImages; _++) {
      emptyImages.push(null);
    }
    return emptyImages;
  }

  function initiateFileUpload() {
    const fileInput = document.getElementById('fileInput');
    fileInput?.click();
  }

  return (
    <CreateLinkSection
      title="Enter a Link"
      isActive={true}
      next={() => {}}
      displayNextButton={false}
    >
      <Suspense>
        <LinkInput
          linkAddress={linkAddress}
          setLinkAddress={setLinkAddress}
        ></LinkInput>
      </Suspense>      
      <VStack marginTop={5}>
        <EnterLinkSectionButton
          buttonIcon={MdOutlineFileUpload}
          buttonText="Upload Custom Previews"
          displayPaywall={displayPaywall}
          onClick={async () => {
            if (validateLinkAddress(linkAddress)) {
              initiateFileUpload();
              next();
            }
          }}
          paywallProps={{
            title: "Using Custom Uploads requires the Standard plan or above",
            subtitle: "Please choose a plan to use this feature",
            minimumPlan: PlanType.Standard,
          }}
          userPlan={userPlan}
        ></EnterLinkSectionButton>
        <EnterLinkSectionButton
          buttonIcon={RiSparkling2Line}
          buttonText="Generate AI Previews"
          displayPaywall={displayPaywall}
          onClick={async () => {
            if (validateLinkAddress(linkAddress)) {
              const numGeneratedImages =
                (await settingsProvider.provideSettings()).NUM_GENERATED_IMAGES;
              const placeholderImages = generateEmptyImages(numGeneratedImages);
              setGeneratedImages(generatedImages.concat(placeholderImages));
              generateAIPreviews(
                linkAddress as string,
                numGeneratedImages
              ).then(
                (newGeneratedImages: GeneratedImage[]) => {
                  const nonPlaceholderImages = generatedImages.filter(
                    (image: GeneratedImage | null) => image != null
                  );
                  setGeneratedImages(
                    nonPlaceholderImages.concat(newGeneratedImages)
                  );
                },
                (error: string) => errorAlert(error, '')
              );
              next();
            }
          }}
          paywallProps={{
            title: "0 AI Generated previews left on Free plan",
            subtitle: "Please choose a plan to continue ",
            minimumPlan: PlanType.Free
          }}
          userPlan={userPlan}
        />
        <EnterLinkSectionButton
          buttonIcon={MdOutlineScreenshotMonitor}
          buttonText="Create Preview from Webpage Screenshot"
          displayPaywall={displayPaywall}
          onClick={async () => {
            if (validateLinkAddress(linkAddress)) {
              const placeholderImages = generateEmptyImages(1);
              setGeneratedImages(generatedImages.concat(placeholderImages));
              screenshotSitePreview(linkAddress as string).then(
                (preview: GeneratedImage) => {
                  const nonPlaceholderImages = generatedImages.filter(
                    (image: GeneratedImage | null) => image != null
                  );
                  setGeneratedImages(nonPlaceholderImages.concat([preview]));
                },
                (error: string) => errorAlert(error, '')
              );
              next();
            }
          }}
          paywallProps={{
            title: "Creating Previews from Webpage Screenshots requires Standard Plan or above",
            subtitle: "Please choose a plan to continue",
            minimumPlan: PlanType.Standard,
          }}
          userPlan={userPlan}
        />
      </VStack>
      <FileUpload
        appendFile={(fileUrl: string) =>
          setGeneratedImages(
            generatedImages.concat([
              {
                imagePrompt: '',
                imageUrl: fileUrl
              }
            ])
          )
        }
      />
    </CreateLinkSection>
  );
}