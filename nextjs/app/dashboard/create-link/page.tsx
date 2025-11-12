'use client';

import { useEffect, useState } from 'react';

import { useRouter } from "next/navigation";

import { useDisclosure, useToast } from "@chakra-ui/react";

import CreateLink from '@/components/ui/create-link';

import { LinkStepServiceProvider } from '@/providers/link-step-service-provider';
import { UserServiceProvider } from "@/providers/user-service-provider";
import { SettingsProvider } from '@/providers/settings-provider';

import { ProSettings, StandardSettings } from '@/models/settings';
import { PlanType } from "@/models/plan";

import { ImageSelectionService } from '@/services/image-selection-service';
import { LinkValidationService } from '@/services/link-validation-service';
import {
  ProLinkStepService,
  StandardLinkStepService
} from '@/services/link-step-service';
import { UserService } from "@/services/user-service";

import { DefaultUserServiceTestSettings } from "@/test-utils/user-service-test-settings";

import { getUserPlan } from "@/utils/plan/get-user-plan";

export default function CreateLinkPage({}) {
  const router = useRouter();
  const toast = useToast();

  const [imageSelectionService, setImageSelectionService] =
    useState<ImageSelectionService>();
  const [linkStepServiceProvider, setLinkStepServiceProvider] =
    useState<LinkStepServiceProvider>();
  const [linkValidationService, setLinkValidationService] =
    useState<LinkValidationService>();
  const [settingsProvider, setSettingsProvider] = useState<SettingsProvider>();
  const [userService, setUserService] = useState<UserService>();

  const [ userPlan, setUserPlan ] = useState<PlanType>();

  useEffect(() => {
    let loadUserPlanAttempted = false;
    if (!loadUserPlanAttempted) {
      getUserPlan(router, setUserPlan, toast);
    }
    loadUserPlanAttempted = true;
  }, []);

  useEffect(() => {
    const userServiceProvider = new UserServiceProvider(process.env.ENVIRONMENT!);
    if (userPlan) {
      setImageSelectionService(new ImageSelectionService(userPlan));
    }
    try {
      const userService = userServiceProvider.provideUserService(
        DefaultUserServiceTestSettings
      );
      setLinkStepServiceProvider(
        new LinkStepServiceProvider(
          userService,
          new ProLinkStepService(),
          new StandardLinkStepService()
        )
      );
      setLinkValidationService(new LinkValidationService());
      setSettingsProvider(
        new SettingsProvider(
          userService,
          new ProSettings(),
          new StandardSettings()
        )
      );
      setUserService(userService);
    } catch (error) {
      router.push('/');
    }
  }, [ userPlan ]);

  return (
    <CreateLink
      imageSelectionService={imageSelectionService as ImageSelectionService}
      linkStepServiceProvider={
        linkStepServiceProvider as LinkStepServiceProvider
      }
      linkValidationService={linkValidationService as LinkValidationService}
      settingsProvider={settingsProvider as SettingsProvider}
      userPlan={userPlan ? userPlan : PlanType.Free}
    />
  );
}