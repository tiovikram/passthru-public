import { User } from "@supabase/supabase-js";

import { PlanType } from "@/models/plan";

import getUser from "@/server/get-user";
import getSpaces from "@/server/get-spaces";
import getUserPlan from "@/server/get-user-plan";

export class UserService {

  protected plan: PlanType | null;

  constructor() {
    this.plan = null;
  }

  public async getUser(): Promise<User> {
    return await getUser();
  }

  public async getSpaces(userId: string): Promise<string[]> {
    const userSpace = (await getSpaces(userId))[0];
    return [ userSpace ];
  }

  public async getPlan(): Promise<PlanType> {
    if (!this.plan) {
      this.plan = await getUserPlan();
    }
    console.log(this.plan);
    return this.plan;
  }

}