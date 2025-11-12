"use server"

import { createClient } from "@/utils/supabase/server";

export default async function passwordAuthentication(
    userCredentials :
    {
        email: string,
        password: string
    }
) {
    const supabase = createClient();

    const { data, error } = await supabase.auth.signInWithPassword(
        userCredentials
    );

    if (error) {
        throw new Error(error.message);
    }

    return data;
}