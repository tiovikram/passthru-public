"use server"

import { NextRequest, NextResponse } from "next/server";

import { FunctionsHttpError } from "@supabase/supabase-js";

import { createClient } from "@/utils/supabase/server";

export async function GET(request: NextRequest) {
    const supabase = createClient();

    const userId = request.url.split("/").at(-1);
    if (!userId) {
        return NextResponse.json(
            JSON.stringify({
                error: "No User ID provided"
            }), {
                status: 400,
                statusText: "BAD_REQUEST",
            }
        );
    }

    const getUserResponse = await supabase.auth.getUser();
    if (!getUserResponse.data.user) {
        return NextResponse.json(
            JSON.stringify({ error: "No User found" }),
            {
                status: 404,
                statusText: "NOT_FOUND",
            }
        );
    } else if (userId !== getUserResponse.data.user.id) {
        return NextResponse.json(
            JSON.stringify({ error: "Forbidden" }),
            {
                status: 403,
                statusText: "FORBIDDEN",
            }
        );
    }

    const userEmail = getUserResponse.data.user?.email;
    if (!userEmail) {
        return NextResponse.json(
            JSON.stringify({ error: "No User email address found" }),
            {
                status: 500,
                statusText: "INTERNAL_SERVER_ERROR",
            }
        );
    }

    const { data, error } = await supabase.functions.invoke('get-user-plan', {
        body: { userEmail }
    });

    if (error) {
        return NextResponse.json(JSON.stringify({
            error: await (error as FunctionsHttpError).context.json(),
        }), {
            status: 500,
            statusText: "INTERNAL_SERVER_ERROR",
        });
    }

    return NextResponse.json(JSON.stringify(data), {
        status: 200,
        statusText: "OK",
    });
}