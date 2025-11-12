import { User } from "@supabase/supabase-js";

import { PlanType } from "@/models/plan";

import { UserService } from "@/services/user-service";

import { UserServiceTestSettings } from "@/test-utils/user-service-test-settings";


export class MockUserService extends UserService {

    private user: User;
    private spaces: string[];

    constructor(userServiceTestSettings: UserServiceTestSettings) {
        super();
        this.user = userServiceTestSettings.user;
        this.spaces = userServiceTestSettings.spaces;
        this.plan = userServiceTestSettings.plan;
    }

    public async getUser(): Promise<User> {
        return new Promise(() => this.user);
    }

    public async getSpaces(userId: string): Promise<string[]> {
        return new Promise(() => this.spaces);
    }

    public async getPlan(): Promise<PlanType> {
        return new Promise(() => this.plan);
    }

}