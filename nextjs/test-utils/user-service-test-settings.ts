import { User } from "@supabase/supabase-js";

import { PlanType } from "@/models/plan";

export type UserServiceTestSettings = {
    user: User,
    spaces: string[],
    plan: PlanType,
};

export const DefaultUserServiceTestSettings: UserServiceTestSettings = {
    user: {
        id: "00000000-0000-0000-0000-000000000000",
        aud: "authenticated",
        role: "authenticated",
        email: "example@example.com",
        created_at: "2024-10-07T00:00:00.000Z",
        app_metadata: {},
        user_metadata: {},
    },
    spaces: [ "example" ],
    plan: PlanType.Standard,
}