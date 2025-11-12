// Follow this setup guide to integrate the Deno language server with your editor:
// https://deno.land/manual/getting_started/setup_your_environment
// This enables autocomplete, go to definition, etc.

// Setup type definitions for built-in Supabase Runtime APIs
/// <reference types="https://esm.sh/@supabase/functions-js/src/edge-runtime.d.ts" />

import { PaymentsDataService } from "../_shared/data-services/payments-data-service.ts";

import { drizzle } from "npm:drizzle-orm/postgres-js";
import postgres from "npm:postgres";
import * as schema from "../_shared/payments-schema.ts";

const connectionString = Deno.env.get('DATABASE_CONNECTION_STRING')!;

Deno.serve(async (request) => {
  const client = postgres(connectionString, { prepare: false });
  const db = drizzle(client, { schema });
  const paymentsDataService = new PaymentsDataService(db);

  const { checkoutSession } = await request.json();

  if (!checkoutSession) {
    return new Response(
      JSON.stringify({ message: "No checkout session provided" }),
      {
        status: 400,
        statusText: "BAD_REQUEST",
        headers: { "Content-Type": "application/json" },
      }
    );
  }

  try {
    const processPaymentResponse = await paymentsDataService.processPayment(
      checkoutSession
    );
    return new Response(
      JSON.stringify(processPaymentResponse),
      {
        status: 200,
        statusText: "OK",
        headers: { "Content-Type": "application/json" },
      }
    )
  } catch (error: unknown) {
    const castedError = error as Error;
    return new Response(
      JSON.stringify({ "message": castedError.toString() }),
      {
        status: 500,
        statusText: "INTERNAL_SERVER_ERROR",
        headers: { "Content-Type": "application/json" },
      }
    );
  }

})

/* To invoke locally:

  1. Run `supabase start` (see: https://supabase.com/docs/reference/cli/supabase-start)
  2. Make an HTTP request:

  curl -i --location --request POST 'http://127.0.0.1:54321/functions/v1/stripe-webhook' \
    --header 'Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6ImFub24iLCJleHAiOjE5ODM4MTI5OTZ9.CRXP1A7WOeoJeXxjNni43kdQwgnWNReilDMblYTn_I0' \
    --header 'Content-Type: application/json' \
    --data '{"name":"Functions"}'

*/
