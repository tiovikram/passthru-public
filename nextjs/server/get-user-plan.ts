"use server"

import { createClient } from "@/utils/supabase/server";

import { PlanNotFoundError } from "@/errors/plan-not-found-error";
import { PlanType } from "@/models/plan";

export default async function getUserPlan(): Promise<PlanType> {
    const supabase = createClient();

    const userResponse = await supabase.auth.getUser();

    if (userResponse.error) {
        throw Error("Unable to find user");
    }

    const userEmail = userResponse.data.user.email;

    const { data, error } = await supabase.functions.invoke(
        "get-user-plan",
        { body: { userEmail } }
    );

    if (error) {
        throw new PlanNotFoundError(error.toString());
    }

    return data.plan as PlanType;
}