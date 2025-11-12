import { NextRequest, NextResponse } from "next/server";

import { createClient } from "@/utils/supabase/server";

export async function POST(request: NextRequest) {
    const supabase = createClient();

    supabase.functions.invoke('visit-link', {
        headers: {
            "User-Agent": request.headers.get("User-Agent") || "",
        },
        body: await request.json(),
    });

    return NextResponse.json(JSON.stringify({}), {
        status: 202,
        statusText: "ACCEPTED",
    });
}