import { PlanType } from '@/models/plan';
import {
  LinkStepService,
  StandardLinkStepService,
  ProLinkStepService
} from '@/services/link-step-service';
import { UserService } from "@/services/user-service";

export class LinkStepServiceProvider {
  private userService: UserService;
  private proLinkStepService: ProLinkStepService;
  private standardLinkStepService: StandardLinkStepService;

  constructor(
    userService: UserService,
    proLinkStepService: ProLinkStepService,
    standardLinkStepService: StandardLinkStepService
  ) {
    this.userService = userService;
    this.proLinkStepService = proLinkStepService;
    this.standardLinkStepService = standardLinkStepService;
  }

  public async provideLinkStepService() {
    const planType = await this.userService.getPlan();
    switch (planType) {
      case PlanType.Free:
        return this.standardLinkStepService;
      case PlanType.Standard:
        return this.standardLinkStepService;
      case PlanType.Pro:
        return this.proLinkStepService;
      default:
        return this.standardLinkStepService;
    }
  }
}
