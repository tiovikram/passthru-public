import { PlanType } from '@/models/plan';
import { ProSettings, Settings, StandardSettings } from '@/models/settings';

import { UserService } from "@/services/user-service";

export class SettingsProvider {
  private readonly userService: UserService;
  private readonly proSettings: ProSettings;
  private readonly standardSettings: StandardSettings;

  constructor(
    userService: UserService,
    proSettings: ProSettings,
    standardSettings: StandardSettings
  ) {
    this.userService = userService,
    this.proSettings = proSettings;
    this.standardSettings = standardSettings;
  }

  public async provideSettings(): Promise<Settings> {
    switch (await this.userService.getPlan()) {
      case PlanType.Standard:
        return this.standardSettings;
      case PlanType.Pro:
        return this.proSettings;
      default:
        return this.standardSettings;
    }
  }
}
