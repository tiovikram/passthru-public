import { add, differenceInSeconds } from "date-fns";

import type { Duration } from "date-fns";

export default function calculateAbTestIntervals(
  abTestDuration: string,
  numItems: number
): Date[] {
  let parsedDuration: Duration = { hours: 24 };
  if (abTestDuration == '12h') {
    parsedDuration.hours = 12;
  } else if (abTestDuration == '24h') {
    parsedDuration.hours = 24;
  } else if (abTestDuration == '36h') {
    parsedDuration.hours = 36;
  } else if (abTestDuration == '48h') {
    parsedDuration.hours = 48;
  }

  const now = new Date();
  const durationPerTest = differenceInSeconds(add(now, parsedDuration), now) / numItems;

  const calculatedIntervals: Date[] = [];
  for (let i = 0; i < numItems + 1; i++) {
    calculatedIntervals.push(
      add(now, { seconds: durationPerTest * i})
    );
  }

  return calculatedIntervals;
}