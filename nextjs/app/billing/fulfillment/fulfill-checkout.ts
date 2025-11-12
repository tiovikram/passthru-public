import { createClient } from "@/utils/supabase/server";

const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY!);

export async function fulfillCheckout(sessionId: string) {
    const checkoutSession =
        await stripe.checkout.sessions.retrieve(sessionId, {
            expand: ['line_items', 'customer'],
        });
    
    console.log("checkoutSession", JSON.stringify(checkoutSession));

    if (checkoutSession.payment_status !== "unpaid") {
        const supabase = createClient();
        const { data , error } = await supabase.functions.invoke('stripe-webhook', {
            body: { checkoutSession },
        });

        if (error) {
            console.log(error.toString());
            throw Error("Unable to sign customer up. Please contact passthru.ai help");
        }
    }
} 
    