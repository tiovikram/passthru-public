/*
  --
    NOTE: Only available when ENVIRONMENT is set to "development" in .env
  --
*/

import { NextRequest } from "next/server";
import { createClient } from "@/utils/supabase/server";

/*
Seed an link with test analytics data

request {
    numEntries: number,
    linkId: string,
    start: string,
    end: string,
}

NOTE: start and end need to be valid deserializable datetime strings
*/
export async function POST(request: NextRequest) {
  if (process.env.ENVIRONMENT !== 'development') {
    throw Error('Error: Cannot seed analytics in non-test environment');
  }
  const { numEntries, linkId, start, end } = await request.json();
  const parsedStart = new Date(start);
  const parsedEnd = new Date(end);

  const difference = +parsedEnd - +parsedStart; // NOTE: Prefix with '+' for Typescript error: https://github.com/microsoft/TypeScript/issues/5710
  const visitTimestamps: Date[] = [];
  for (let _ = 0; _ < numEntries; _++) {
    visitTimestamps.push(new Date(+parsedStart + Math.random() * difference));
  }

  const supabase = createClient();
  const { data, error } = await supabase.functions.invoke('seed-analytics', {
    body: JSON.stringify({
      linkId: linkId,
      visitTimestamps: visitTimestamps.map((visitTimestamp: Date) =>
        visitTimestamp.toISOString()
      )
    })
  });

  if (error) {
    throw Error(error);
  } else {
    return data;
  }
}