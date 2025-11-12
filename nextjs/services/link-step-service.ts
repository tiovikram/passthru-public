import { CreateLinkStep } from '@/models/create-link-step';

export interface LinkStepService {
  advanceLinkStep(linkStep: CreateLinkStep): CreateLinkStep;
}

export class StandardLinkStepService implements LinkStepService {
  public advanceLinkStep(linkStep: CreateLinkStep): CreateLinkStep {
    switch (linkStep) {
      case CreateLinkStep.ChoosePreviews:
        return CreateLinkStep.GetPassthruLink;
      default:
        return linkStep + 1;
    }
  }
}

export class ProLinkStepService implements LinkStepService {
  public advanceLinkStep(linkStep: CreateLinkStep): CreateLinkStep {
    return linkStep + 1;
  }
}
