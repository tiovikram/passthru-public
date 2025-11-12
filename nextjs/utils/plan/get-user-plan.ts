import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";

import { createClient } from "@/utils/supabase/client";

import { PlanType } from "@/models/plan";

export function getUserPlan(
    router: AppRouterInstance,
    setUserPlan: (userPlan: PlanType) => void,
    toast: (ToastOptions: any) => void
) {
    const supabase = createClient();
    supabase.auth.getUser().then(
        ({ data, error }: {data: any, error: any}) => {
            if (error || !data.user?.id) {
                toast({
                    title: "Unable to find user",
                    description: "Redirecting you in 3s",
                    status: "error",
                    duration: 3000,
                    isClosable: true,
                });
                setTimeout(() => router.push("/"), 3000);
            }
            fetch(
                `${process.env.NEXT_PUBLIC_SITE_URL!}/api/user/get-user-plan/${data.user?.id}`
            ).then(async (response: Response) => {
                const { plan }= JSON.parse(await response.json())
                setUserPlan(plan);
            });
        }
    );
}