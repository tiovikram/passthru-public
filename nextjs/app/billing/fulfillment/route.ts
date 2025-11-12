import { fulfillCheckout } from "./fulfill-checkout";

const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY!);
const endpointSecret = process.env.STRIPE_CHECKOUT_WEBHOOK_KEY;

export async function POST(request: Request) {
    const payload = await request.text();
    const signature = request.headers.get('stripe-signature');

    let event;

    try {
        event = stripe.webhooks.constructEvent(payload, signature, endpointSecret);
    } catch (error: unknown) {
        const castedError = error as Error;
        console.log(castedError.message);
        return new Response(`Webhook error: ${castedError.message}`, {
            status: 400,
            statusText: "BAD_REQUEST",
            headers: { "Content-Type": "text/plain" },
        });
    }

    if (
        event.type === "checkout.session.completed" ||
        event.type === "checkout.session.async_payment_succeeded"
    ) {
        fulfillCheckout(event.data.object.id);
    }

    return new Response(null, {
        status: 200,
        statusText: "OK",
        headers: { "Content-Type": "application/json" },
    });
}