// Follow this setup guide to integrate the Deno language server with your editor:
// https://deno.land/manual/getting_started/setup_your_environment
// This enables autocomplete, go to definition, etc.

// Setup type definitions for built-in Supabase Runtime APIs
import "jsr:@supabase/functions-js/edge-runtime.d.ts"

import { PaymentsDataService } from "../_shared/data-services/payments-data-service.ts";

import { drizzle } from "npm:drizzle-orm/postgres-js";
import postgres from "npm:postgres";
import * as schema from "../_shared/payments-schema.ts";
import { Plan } from "../_shared/models/plan.ts";

const connectionString = Deno.env.get('DATABASE_CONNECTION_STRING')!;
const stripePassthruStandardPriceId = Deno.env.get('STRIPE_PASSTHRU_STANDARD_PRICE_ID')!;
const stripePassthruProPriceId = Deno.env.get('STRIPE_PASSTHRU_PRO_PRICE_ID')!;

Deno.serve(async (request) => {
  const client = postgres(connectionString, { prepare: false });
  const db = drizzle(client, { schema });
  const paymentsDataService = new PaymentsDataService(db);

  const { userEmail } = await request.json();

  if (!userEmail) {
    return new Response(JSON.stringify({
        message: "Invalid user details provided"
      }),
      {
        status: 400,
        statusText: "BAD_REQUEST",
        headers: { "Content-Type": "application/json" },
      }
    );
  }

  const lastPayment = await paymentsDataService.getLastPaymentForUser(
    userEmail
  );

  if (!lastPayment) {
    return new Response(JSON.stringify({
      message: "No user payment found",
    }), {
      status: 404,
      statusText: "NOT_FOUND",
      headers: { "Content-Type": "application/json" },
    });
  }

  if (lastPayment.products.length === 0) {
    return new Response(JSON.stringify({
      message: "No products for last payment found"
    }), {
      status: 500,
      statusText: "INTERNAL_SERVER_ERROR",
      headers: { "Content-Type": "application/json" },
    });
  }

  switch (lastPayment.products[0]) {
    case (stripePassthruStandardPriceId):
      return new Response(JSON.stringify({ plan: Plan.Standard.valueOf() }),
        {
          status: 200,
          statusText: "OK",
          headers: { "Content-Type": "application/json" },
        }
      );
    case (stripePassthruProPriceId):
      return new Response(JSON.stringify({ plan: Plan.Pro.valueOf() }),
        {
          status: 200,
          statusText: "OK",
          headers: { "Content-Type": "application/json" },
        }
      );
    default:
      return new Response(JSON.stringify({ plan: Plan.Free.valueOf() }),
        {
          status: 200,
          statusText: "OK",
          headers: { "Content-Type": "application/json" },
        }
      );
  }
});

/* To invoke locally:

  1. Run `supabase start` (see: https://supabase.com/docs/reference/cli/supabase-start)
  2. Make an HTTP request:

  curl -i --location --request POST 'http://127.0.0.1:54321/functions/v1/get-user-plan' \
    --header 'Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6ImFub24iLCJleHAiOjE5ODM4MTI5OTZ9.CRXP1A7WOeoJeXxjNni43kdQwgnWNReilDMblYTn_I0' \
    --header 'Content-Type: application/json' \
    --data '{"name":"Functions"}'

*/
