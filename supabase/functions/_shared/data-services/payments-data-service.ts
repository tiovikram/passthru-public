import { PostgresJsDatabase } from "npm:drizzle-orm/postgres-js";

import * as PaymentsSchema from "../payments-schema.ts";
import { payments } from "../payments-schema.ts";

import type { LineItem, CheckoutSession } from "npm:stripe/stripe-js";

export class PaymentsDataService {

    private database: PostgresJsDatabase<typeof PaymentsSchema>;

    constructor(
        database: PostgresJsDatabase<typeof PaymentsSchema>,
    ) {
        this.database = database;
    }

    public async processPayment(checkoutSession: CheckoutSession) {
        if (checkoutSession.customer.email === null) {
            throw Error("Field 'customer' is null in CheckoutSession object");
        }

        const insertCustomerPaymentResponse = await this.database.insert(payments).values({
            transactionId: checkoutSession.id,
            userEmail: checkoutSession.customer.email,
            stripeCustomerId: checkoutSession.customer.id,
            products: checkoutSession.line_items.data.map(
                (lineItem: LineItem) => lineItem.price.id
            ),
        }).returning({ transactionId: payments.transactionId });

        return insertCustomerPaymentResponse[0].transactionId;
    }

    public async getLastPaymentForUser(email: string) {
        if (!email) {
            throw Error("Invalid email provided");
        }

        const getLastPaymentForUserResponse =
            await this.database.query.payments.findFirst(
                {
                    where: (payments, { eq }) => eq(payments.userEmail, email),
                    orderBy: (payments, { desc }) => desc(payments.createdAt),
                }
            );
        
        return getLastPaymentForUserResponse;
    }

}