// Follow this setup guide to integrate the Deno language server with your editor:
// https://deno.land/manual/getting_started/setup_your_environment
// This enables autocomplete, go to definition, etc.

import { InvalidDatetimeError } from "../_shared/errors/invalid-datetime-error.ts";
import { ValidationError } from "../_shared/errors/validation-error.ts";
import { CreateLink } from "../_shared/models/create-link.ts";
import { CreateLinkRequest } from "../_shared/models/create-link-request.ts";
import { CreateLinkValidator } from "../_shared/validators/create-link-request-validator.ts";
import { LinkDataService } from "../_shared/data-services/link-data-service.ts";
import { LinkRequestParser } from "../_shared/link-request-parser.ts";
import { DatetimeUtils } from "../_shared/utils/datetime-utils.ts";
import { HTTPStatusCode } from "../_shared/utils/http-utils.ts";

import { drizzle } from "npm:drizzle-orm/postgres-js";
import postgres from 'npm:postgres';
import * as schema from "../_shared/schema.ts";

// Setup type definitions for built-in Supabase Runtime APIs
/// <reference types="https://esm.sh/@supabase/functions-js/src/edge-runtime.d.ts" />

const connectionString = Deno.env.get('DATABASE_CONNECTION_STRING')!;

Deno.serve(async (req) => {
  // Disable prefetch as it is not supported for "Transaction" pool mode
  const client = postgres(connectionString, { prepare: false });
  const db = drizzle(client, { schema });
  const datetimeUtils = new DatetimeUtils();
  const linkDataService = new LinkDataService(db);
  const linkRequestParser = new LinkRequestParser(datetimeUtils);
  const createLinkValidator = new CreateLinkValidator(linkDataService);
  
  const createLinkRequest : CreateLinkRequest = await req.json();
  let createLink: CreateLink | null = null;

  try {
    createLink = linkRequestParser.parseCreateLinkRequest(createLinkRequest);
    if (createLink == null) {
      throw new ValidationError("Failed to parse CreateLinkRequest into CreateLink");
    }
  } catch (error) {
    if (error instanceof InvalidDatetimeError) {
      return new Response(
        JSON.stringify({
          errorMessage: error.toString(),
        }),
        {
          status: HTTPStatusCode.BadRequest,
          statusText: "BAD_REQUEST",
        }
      );
    } else {
      return new Response(
        JSON.stringify({
          errorMessage: error.toString(),
        }),
        {
          status: HTTPStatusCode.InternalServerError,
          statusText: "INTERNAL_SERVER_ERROR",
        }
      );
    }
  }

  try {
    await createLinkValidator.validate(createLink);
  } catch (error) {
     if (error instanceof ValidationError) {
      return new Response(
        JSON.stringify({
          errorMessage: error.toString(),
        }),
        {
          status: HTTPStatusCode.BadRequest,
          statusText: "BAD_REQUEST",
        }
      );
    } else {
      return new Response(
        JSON.stringify({
          errorMessage: error.toString(),
        }),
        {
          status: HTTPStatusCode.InternalServerError,
          statusText: "INTERNAL_SERVER_ERROR",
        }
      );
    }
  }

  const createLinkResponse = await linkDataService.createLink(createLink);

  return new Response(
    JSON.stringify(createLinkResponse),
    { headers: { "Content-Type": "application/json" } },
  )
})

/* To invoke locally:

  1. Run `supabase start` (see: https://supabase.com/docs/reference/cli/supabase-start)
  2. Make an HTTP request:

  curl -i --location --request POST 'http://127.0.0.1:54321/functions/v1/create-link' \
    --header 'Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6ImFub24iLCJleHAiOjE5ODM4MTI5OTZ9.CRXP1A7WOeoJeXxjNni43kdQwgnWNReilDMblYTn_I0' \
    --header 'Content-Type: application/json' \
    --data '{"name":"Functions"}'

*/