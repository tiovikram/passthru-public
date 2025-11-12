import { PlanType } from "@/models/plan";

export type Plan = {
  name: string;
  planType: PlanType;
  price: number;
  features: string[];
  promotionalMessage?: string;
};
