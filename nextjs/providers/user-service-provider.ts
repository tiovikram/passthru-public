import { UserService } from "@/services/user-service";
import { MockUserService } from "@/services/mock-user-service";

import { UserServiceTestSettings } from "@/test-utils/user-service-test-settings";

export class UserServiceProvider {

    private environment: string;

    constructor(environment: string) {
        this.environment = environment;
    }

    public provideUserService(
        settings: UserServiceTestSettings,
    ): UserService {
        return this.environment === "test" ?
            new MockUserService(settings) : new UserService();
    }

}