CREATE EXTENSION if NOT EXISTS pgcrypto;

CREATE TABLE 
public.spaces (
    space_name TEXT NOT NULL PRIMARY KEY,
    user_id UUID NOT NULL,
    FOREIGN KEY (user_id) REFERENCES auth.users(id)
);

CREATE TABLE
public.link (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    space_name TEXT NOT NULL,
    landing_link TEXT NOT NULL,
    link_title TEXT NOT NULL,
    redirect_link TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT (
        NOW() AT TIME ZONE 'UTC'
    ),
    modified_at TIMESTAMP WITH TIME ZONE DEFAULT (
        NOW() AT TIME ZONE 'UTC'
    ),
    last_visited_at TIMESTAMP WITH TIME ZONE,
    UNIQUE (space_name, landing_link)
);

CREATE TABLE
public.asset (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    link_id UUID NOT NULL,
    asset_url TEXT NOT NULL,
    asset_prompt TEXT, 
    is_active BOOLEAN NOT NULL DEFAULT FALSE,
    FOREIGN KEY (link_id) REFERENCES link(id)
);

CREATE TABLE
public.opengraph_metadata (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    asset_id UUID NOT NULL,
    og_title TEXT NOT NULL,
    og_type TEXT NOT NULL,
    og_image TEXT NOT NULL,
    og_url TEXT NOT NULL,
    FOREIGN KEY (asset_id) REFERENCES asset(id)
);

CREATE TABLE
public.twitter_card_metadata (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    asset_id UUID NOT NULL,
    twitter_card_type TEXT NOT NULL,
    twitter_site TEXT,
    twitter_title TEXT NOT NULL,
    twitter_description TEXT,
    twitter_image TEXT NOT NULL,
    twitter_image_alt TEXT,
    FOREIGN KEY (asset_id) REFERENCES asset(id)
);

CREATE TABLE
public.ab_test (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    link_id UUID NOT NULL,
    start_at TIMESTAMP NOT NULL,
    end_at TIMESTAMP NOT NULL,
    FOREIGN KEY (link_id) REFERENCES link(id)
);

CREATE TABLE
public.ab_test_item (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    ab_test_id UUID NOT NULL,
    asset_id UUID NOT NULL,
    start_at TIMESTAMP NOT NULL,
    end_at TIMESTAMP NOT NULL,
    FOREIGN KEY (ab_test_id) REFERENCES ab_test(id),
    FOREIGN KEY (asset_id) REFERENCES asset(id)
);

CREATE TABLE
public.link_security (
    link_id UUID PRIMARY KEY,
    link_passcode TEXT,
    access_start_at TIMESTAMP,
    access_end_at TIMESTAMP,
    FOREIGN KEY (link_id) REFERENCES link(id)
);

CREATE TABLE 
public.link_activity (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL,
    link_id UUID NOT NULL,
    user_action TEXT NOT NULL,
    performed_at TIMESTAMP WITH TIME ZONE DEFAULT (
        NOW() AT TIME ZONE 'UTC'
    ),
    FOREIGN KEY (link_id) REFERENCES link(id),
    FOREIGN KEY (user_id) REFERENCES auth.users(id)
);

CREATE TABLE
public.link_visit (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    link_id UUID NOT NULL,
    visited_at TIMESTAMP WITH TIME ZONE DEFAULT (
        NOW() AT TIME ZONE 'UTC'
    ),
    FOREIGN KEY (link_id) REFERENCES link(id)
);