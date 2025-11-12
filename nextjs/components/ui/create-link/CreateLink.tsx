import { useEffect, useState } from 'react';

import { useRouter } from 'next/navigation';
import { StaticImport } from 'next/dist/shared/lib/get-img-props';

import { add } from "date-fns";

import { Accordion, VStack, useDisclosure, useToast } from '@chakra-ui/react';

import ABTestConfigurator from '@/components/ui/ab-test-configurator';
import CreateLinkSection from '@/components/ui/create-link-section/CreateLinkSection';
import EnterLinkSection from '@/components/ui/enter-link-section';
import SelectedPreviewsDisplay from '@/components/ui/selected-previews-display';
import SetLinkSuffix from '@/components/ui/set-link-suffix';
import LinkSecurityConfigurator from '@/components/ui/link-security-configurator/LinkSecurityConfigurator';
import Paywall from "@/components/ui/paywall";

import GeneratedImage from '@/models/generated-image';
import { CreateLinkStep } from '@/models/create-link-step';
import { PlanType } from "@/models/plan";

import { LinkStepServiceProvider } from '@/providers/link-step-service-provider';
import { SettingsProvider } from '@/providers/settings-provider';

import createLink from '@/server/create-link';
import getSpaces from '@/server/get-spaces';

import { ImageSelectionService } from '@/services/image-selection-service';
import { LinkValidationService } from '@/services/link-validation-service';

import calculateAbTestIntervals from '@/utils/ab-test/ab-test-interval-calculator';
import { generateDisplayPaywallFunction } from '@/utils/paywall/paywall-utils';

export default function CreateLink({
  imageSelectionService,
  linkStepServiceProvider,
  linkValidationService,
  settingsProvider,
  userPlan
}: {
  imageSelectionService: ImageSelectionService;
  linkStepServiceProvider: LinkStepServiceProvider;
  linkValidationService: LinkValidationService;
  settingsProvider: SettingsProvider;
  userPlan: PlanType;
}) {
  const router = useRouter();
  const { isOpen, onToggle } = useDisclosure();

  const userSpaces = useState<String[]>([]);

  useEffect(() => {
    let attemptedUserSpacesLoaded: boolean = false;
    if (!attemptedUserSpacesLoaded) {}
    attemptedUserSpacesLoaded = true;
  }, [])

  const [createLinkStep, setCreateLinkStep] = useState<CreateLinkStep>(
    CreateLinkStep.EnterLink
  );

  // Enter a link state
  const [linkAddress, setLinkAddress] = useState("");

  // Choose Previews state
  const [generatedImages, setGeneratedImages] = useState<
    (GeneratedImage | null)[]
  >([]);
  const [selectedImages, setSelectedImages] = useState<
    (string | StaticImport)[]
  >([]);

  // Configure A/B Testing state
  const [abTestDuration, setAbTestDuration] = useState<string>('24h');

  // Link Security state
  const [passcode, setPasscode] = useState<string>('');
  const [startDatetime, setStartDatetime] = useState<Date>();
  const [endDatetime, setEndDatetime] = useState<Date>();

  // Set shortened link
  const [landingLink, setLandingLink] = useState<string>();

  // Paywall props
  const [ paywallTitle, setPaywallTitle ] = useState<string>();
  const [ paywallSubtitle, setPaywallSubtitle ] = useState<string>();
  const [ paywallMinimumPlan, setPaywallMinimumPlan ] = useState<PlanType>();

  // Paywall helper
  const displayPaywall = generateDisplayPaywallFunction(
    setPaywallTitle, setPaywallSubtitle, setPaywallMinimumPlan, onToggle
  );

  const toast = useToast();

  const nextLinkStep = async (linkStep: CreateLinkStep) => {
    setCreateLinkStep(
      linkStep === createLinkStep
        ? (await linkStepServiceProvider
            .provideLinkStepService())
            .advanceLinkStep(linkStep)
        : createLinkStep
    );
  };

  const submitCreateLinkRequest = async (now: Date) => {
    const user = {
      id: '00000000-0000-0000-0000-000000000000'
    };
    const spaceName = (await getSpaces(user.id))[0];
    const abTestIntervals = calculateAbTestIntervals(
      abTestDuration,
      selectedImages.length
    );
    const abTestItems: { startAt: string; endAt: string; assetUrl: string }[] =
      [];

    for (let i = 0; i < selectedImages.length; i++) {
      abTestItems.push({
        startAt: abTestIntervals[i].toISOString(),
        endAt: abTestIntervals[i + 1].toISOString(),
        assetUrl: selectedImages[i] as string
      });
    }

    try {
      const { linkId }: { linkId: string } = await createLink({
        user: user,
        spaceName: spaceName,
        landingLink: landingLink,
        linkTitle: linkAddress,
        redirectLink: linkAddress,
        assets: (
          generatedImages.filter((image) => image != null) as GeneratedImage[]
        ).map((asset: GeneratedImage) => {
          return {
            assetUrl: asset.imageUrl,
            assetPrompt: asset.imagePrompt,
            isActive: asset.imageUrl === selectedImages[0]
          };
        }),
        abTest: {
          startAt: now.toISOString(),
          endAt: add(
            now,
            { hours: Number(abTestDuration.substring(0, abTestDuration.length - 1)) }
          ).toISOString(),
          abTestItems: abTestItems
        },
        linkSecurity:
          passcode != '' || startDatetime != null || endDatetime != null
            ? {
                passcode: passcode,
                startDatetime: startDatetime?.toISOString(),
                endDatetime: endDatetime?.toISOString()
              }
            : null
      });
      router.push(`links?linkId=${linkId}`);
    } catch (error) {
      toast({
        title: 'Unable to create link',
        description: 'Unable to create link, please try again later',
        status: 'error',
        duration: 3000,
        isClosable: true
      });
    }
  };

  return (
    <>
    <VStack paddingTop={20}>
      <Accordion
        allowToggle={true}
        maxWidth={600}
        paddingX={5}
        width={{ base: 'full', md: 600 }}
      >
        <EnterLinkSection
          displayPaywall={displayPaywall}
          generatedImages={generatedImages}
          linkAddress={linkAddress}
          linkValidationService={linkValidationService}
          next={() => nextLinkStep(CreateLinkStep.EnterLink)}
          setLinkAddress={setLinkAddress}
          setGeneratedImages={setGeneratedImages}
          settingsProvider={settingsProvider}
          userPlan={userPlan}
        />
        <CreateLinkSection
          title="Choose Previews"
          isActive={createLinkStep >= CreateLinkStep.ChoosePreviews}
          next={() => nextLinkStep(CreateLinkStep.ChoosePreviews)}
          removePanelPadding={true}
        >
          <SelectedPreviewsDisplay
            images={generatedImages}
            imageSelectionService={
              imageSelectionService as ImageSelectionService
            }
            isReadOnly={false}
            setImages={setGeneratedImages}
            setSelectedImages={setSelectedImages}
            width={128}
          />
        </CreateLinkSection>
        <CreateLinkSection
          title="Configure A/B Testing"
          isActive={createLinkStep >= CreateLinkStep.ConfigureAbTesting}
          next={() => nextLinkStep(CreateLinkStep.ConfigureAbTesting)}
        >
          <ABTestConfigurator
            abTestDuration={abTestDuration}
            abTestItems={selectedImages}
            setAbTestDuration={setAbTestDuration}
            setAbTestItems={setSelectedImages}
          />
        </CreateLinkSection>
        <CreateLinkSection
          title="Link Security"
          isActive={createLinkStep >= CreateLinkStep.ConfigureAbTesting}
          next={() => nextLinkStep(CreateLinkStep.ConfigureAbTesting)}
          isOptional={true}
        >
          <LinkSecurityConfigurator
            passcode={passcode}
            setPasscode={setPasscode}
            startDatetime={startDatetime}
            setStartDatetime={setStartDatetime}
            endDatetime={endDatetime}
            setEndDatetime={setEndDatetime}
          />
        </CreateLinkSection>
        <CreateLinkSection
          title="Get Passthru Link"
          isActive={createLinkStep >= CreateLinkStep.GetPassthruLink}
          next={() => nextLinkStep(CreateLinkStep.GetPassthruLink)}
          displayNextButton={false}
        >
          <SetLinkSuffix
            mode="Create"
            username="foobar"
            setLink={setLandingLink}
            submitLink={submitCreateLinkRequest}
          />
        </CreateLinkSection>
      </Accordion>
    </VStack>
    <Paywall
      title={ paywallTitle ? paywallTitle : "" }
      subtitle={ paywallSubtitle ? paywallSubtitle : "" }
      minimumPlan={ paywallMinimumPlan ? paywallMinimumPlan : PlanType.Premier }
      isActive={isOpen}
      closePaywall={onToggle}
    ></Paywall>
    </>
  );
}