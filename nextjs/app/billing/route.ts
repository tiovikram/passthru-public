import { NextRequest, NextResponse } from "next/server";

import { PlanType } from "@/models/plan";

import { BillingRequest } from "./models/billing-request";

const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

type StripeError = {
    statusCode: number,
    message: string,
};

export async function POST(request: NextRequest): Promise<NextResponse> {

    function getPriceId(planType: PlanType) {
        switch (planType) {
            case PlanType.Standard:
                return process.env.STRIPE_PASSTHRU_STANDARD_PRICE_ID!;
            case PlanType.Pro:
                return process.env.STRIPE_PASSTHRU_PRO_PRICE_ID!;
        }
    }

    const body: BillingRequest = await request.json();

    if (body.planType === null || body.planType === undefined) {
        return new NextResponse(JSON.stringify(
            { message: "Request does not contain Plan Type" }
        ), {
            status: 400,
            statusText: "BAD_REQUEST",
        });
    }

    try {
        const session = await stripe.checkout.sessions.create({
            line_items: [{
                price: getPriceId(body.planType),
                quantity: 1,
            }],
            mode: 'subscription',
            success_url: process.env.APP_PAYMENT_SUCCESS_URL,
            cancel_url: process.env.APP_CANCEL_URL,
        });
        return NextResponse.redirect(session.url, 303);
    } catch (error) {
        const stripeError = (error as StripeError);
        return new NextResponse(JSON.stringify(stripeError.message), {
            status: stripeError.statusCode || 500,
        });
    }

}