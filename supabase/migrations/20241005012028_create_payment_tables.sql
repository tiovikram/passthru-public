CREATE TABLE public.payments (
    "transaction_id" TEXT NOT NULL PRIMARY KEY,
    "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT (
        NOW() AT TIME ZONE 'UTC'
    ),
    "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT (
        NOW() AT TIME ZONE 'UTC'
    ),
    "user_email" TEXT NOT NULL,
    "stripe_customer_id" TEXT NOT NULL,
    "products" TEXT[] NOT NULL DEFAULT '{}'::text[]
);