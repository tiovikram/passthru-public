import { PlanType } from "@/models/plan";

export function generateDisplayPaywallFunction(
    setPaywallTitle: (paywallTitle: string) => void,
    setPaywallSubtitle: (paywallSubtitle: string) => void,
    setMinimumPlan: (minimumPlan: PlanType) => void,
    onToggle: () => void,
) {
    return (title: string, subtitle: string, minimumPlan: PlanType) => {
        setPaywallTitle(title);
        setPaywallSubtitle(subtitle);
        setMinimumPlan(minimumPlan);
        onToggle();
    }
}