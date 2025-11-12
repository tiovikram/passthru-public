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
  const client = postgres(connectionString, { prepare: false });
  const db = drizzle(client, { schema });
  const linkDataService = new LinkDataService(db);

  const { linkId } = await req.json();
  if (linkId) {
    const response = await linkDataService.getLinkWithExpandedInfo(linkId);
    return new Response(
      JSON.stringify(response),
      { headers: { "Content-Type": "application/json" } }
    );
  } else {
    return new Response(
      JSON.stringify({
        message: "Error: Request does not contain field linkId",
        description: "Request does not contain field linkId",
      }),
      {
        headers: { "Content-Type": "application"},
        status: HTTPStatusCode.BadRequest,
        statusText: "BAD_REQUEST",
      }
    );
  }
});

/* To invoke locally:

  1. Run `supabase start` (see: https://supabase.com/docs/reference/cli/supabase-start)
  2. Make an HTTP request:

  curl -i --location --request POST 'http://127.0.0.1:54321/functions/v1/get-link-with-expanded-info' \
    --header 'Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6ImFub24iLCJleHAiOjE5ODM4MTI5OTZ9.CRXP1A7WOeoJeXxjNni43kdQwgnWNReilDMblYTn_I0' \
    --header 'Content-Type: application/json' \
    --data '{"name":"Functions"}'

*/
