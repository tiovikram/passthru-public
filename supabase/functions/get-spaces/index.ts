// Follow this setup guide to integrate the Deno language server with your editor:
// https://deno.land/manual/getting_started/setup_your_environment
// This enables autocomplete, go to definition, etc.

// Setup type definitions for built-in Supabase Runtime APIs
/// <reference types="https://esm.sh/@supabase/functions-js/src/edge-runtime.d.ts" />

import { LinkDataService } from "../_shared/data-services/link-data-service.ts";

import { drizzle } from "npm:drizzle-orm/postgres-js";
import postgres from 'npm:postgres';
import * as schema from "../_shared/schema.ts";
import { HTTPStatusCode } from "../_shared/utils/http-utils.ts";

const connectionString = Deno.env.get('DATABASE_CONNECTION_STRING')!;

Deno.serve(async (req) => {
  // Disable prefetch as it is not supported for "Transaction" pool mode
  const client = postgres(connectionString, { prepare: false });
  const db = drizzle(client, { schema });

  const linkDataService = new LinkDataService(db);

  const { userId } = await req.json()

  if (userId == null) {
    return new Response(
      JSON.stringify({
        errorMessage: "Invalid Request: userId unspecified",
      }),
      {
        status: HTTPStatusCode.BadRequest,
        statusText: "BAD_REQUEST",
        headers: { "Content-Type": "application/json" },
      }
    );
  }

  try {
    const spaces: string[] = await linkDataService.getSpacesForUser(userId);
    return new Response(
      JSON.stringify(spaces), {
        status: HTTPStatusCode.OK,
        statusText: "OK",
        headers: { "Content-Type": "application/json" },
      });
  } catch (error) {
    return new Response(
      JSON.stringify(error.message), {
        status: HTTPStatusCode.InternalServerError,
        statusText: "INTERNAL_SERVER_ERROR",
        headers: { "Content-Type": "application/json" },
      }
    );
  }
});

/* To invoke locally:

  1. Run `supabase start` (see: https://supabase.com/docs/reference/cli/supabase-start)
  2. Make an HTTP request:

  curl -i --location --request POST 'http://127.0.0.1:54321/functions/v1/get-spaces' \
    --header 'Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6ImFub24iLCJleHAiOjE5ODM4MTI5OTZ9.CRXP1A7WOeoJeXxjNni43kdQwgnWNReilDMblYTn_I0' \
    --header 'Content-Type: application/json' \
    --data '{"name":"Functions"}'

*/
