import { boolean, pgTable, uuid, text, timestamp, uniqueIndex, pgSchema } from 'npm:drizzle-orm/pg-core';
import { relations, sql } from 'npm:drizzle-orm';

export const authSchema = pgSchema('auth');

const users = authSchema.table('users', {
	id: uuid('id').primaryKey(),
  email: text('email'),
});

// Spaces Table
export const spaces = pgTable('spaces', {
  space_name: text('space_name').notNull().primaryKey(),
  user_id: uuid('user_id').notNull().references(() => users.id)  // Correctly chaining foreign key
});

// Link Table
export const link = pgTable('link', {
  id: uuid('id').default(sql`gen_random_uuid()`).primaryKey(),
  space_name: text('space_name').notNull(),
  landing_link: text('landing_link').notNull(),
  link_title: text('link_title').notNull(),
  redirect_link: text('redirect_link').notNull(),
  created_at: timestamp('created_at').default(sql`NOW() AT TIME ZONE 'UTC'`),
  modified_at: timestamp('modified_at').default(sql`NOW() AT TIME ZONE 'UTC'`),
  last_visited_at: timestamp('last_visited_at'),
}, (table) => ({
  spaceLandingUnique: uniqueIndex('space_landing_unique').on(table.space_name, table.landing_link)
}));

export const linkAssetRelations = relations(link, ({ many }) => ({
  asset: many(asset),
}));

export const linkAbTestRelations = relations(link, ({ many }) => ({
  abTest: many(abTest),
}));

export const linkLinkSecurityRelations = relations(link, ({ one }) => ({
  linkSecurity: one(linkSecurity),
}));

export const linkLinkActivityRelations = relations(link, ({ many }) => ({
  linkActivity: many(linkActivity),
}));

// Asset Table
export const asset = pgTable('asset', {
  id: uuid('id').default(sql`gen_random_uuid()`).primaryKey(),
  link_id: uuid('link_id').notNull().references(() => link.id),  // Correctly chaining foreign key
  asset_url: text('asset_url').notNull(),
  asset_prompt: text('asset_prompt'),
  is_active: boolean('is_active').notNull().default(false),
});

export const assetLinkRelations = relations(asset, ({ one }) => ({
  link: one(link, {
      fields: [asset.link_id],
      references: [link.id],
    }
  ),
}));

export const assetOpengraphMetadataRelations = relations(asset, ({ one }) => ({
  opengraphMetadata: one(opengraphMetadata), 
}));

export const assetTwitterCardMetadataRelations = relations(asset, ({ one }) => ({
  twitterCardMetadata: one(twitterCardMetadata),
}));

export const assetAbTestItemRelations = relations(asset, ({ many }) => ({
  abTestItem: many(abTestItem),
}));

// OpenGraph Metadata Table
export const opengraphMetadata = pgTable('opengraph_metadata', {
  id: uuid('id').default(sql`gen_random_uuid()`).primaryKey(),
  asset_id: uuid('asset_id').notNull().references(() => asset.id),  // Correctly chaining foreign key
  og_title: text('og_title').notNull(),
  og_type: text('og_type').notNull(),
  og_image: text('og_image').notNull(),
  og_url: text('og_url').notNull(),
});

export const opengraphMetadatAssetRelations = relations(opengraphMetadata, ({ one }) => ({
  asset: one(asset, {
    fields: [opengraphMetadata.asset_id],
    references: [asset.id],
  }),
}));

// Twitter Card Metadata Table
export const twitterCardMetadata = pgTable('twitter_card_metadata', {
  id: uuid('id').default(sql`gen_random_uuid()`).primaryKey(),
  asset_id: uuid('asset_id').notNull().references(() => asset.id),  // Correctly chaining foreign key
  twitter_card_type: text('twitter_card_type').notNull(),
  twitter_site: text('twitter_site'),
  twitter_title: text('twitter_title').notNull(),
  twitter_description: text('twitter_description'),
  twitter_image: text('twitter_image').notNull(),
  twitter_image_alt: text('twitter_image_alt'),
});

export const twitterCardMetadataAssetRelations = relations(twitterCardMetadata, ({ one }) => ({
  asset: one(asset, {
    fields: [twitterCardMetadata.asset_id],
    references: [asset.id],
  }),
}));

// A/B Test Table
export const abTest = pgTable('ab_test', {
  id: uuid('id').default(sql`gen_random_uuid()`).primaryKey(),
  link_id: uuid('link_id').notNull().references(() => link.id),  // Correctly chaining foreign key
  start_at: timestamp('start_at').notNull(),
  end_at: timestamp('end_at').notNull(),
});

export const abTestLinkRelations = relations(abTest, ({ one }) => ({
  link: one(link, {
    fields: [abTest.link_id],
    references: [link.id],
  }),
}));

export const abTestAbTestItemRelations = relations(abTest, ({ many }) => ({
  abTestItem: many(abTestItem),
}));

// A/B Test Item Table
export const abTestItem = pgTable('ab_test_item', {
  id: uuid('id').default(sql`gen_random_uuid()`).primaryKey(),
  ab_test_id: uuid('ab_test_id').notNull().references(() => abTest.id),  // Correctly chaining foreign key
  asset_id: uuid('asset_id').notNull().references(() => asset.id),  // Correctly chaining foreign key
  start_at: timestamp('start_at').notNull(),
  end_at: timestamp('end_at').notNull(),
});

export const abTestItemAbTestRelations = relations(abTestItem, ({ one }) => ({
  abTest: one(abTest, {
    fields: [abTestItem.ab_test_id],
    references: [abTest.id],
  }),
}));

export const abTestItemAssetRelations = relations(abTestItem, ({ one }) => ({
  asset: one(asset, {
    fields: [abTestItem.asset_id],
    references: [asset.id],
  }),
}));

// Link Security Table
export const linkSecurity = pgTable('link_security', {
  link_id: uuid('link_id').primaryKey().references(() => link.id),  // Correctly chaining foreign key
  link_passcode: text('link_passcode'),
  access_start_at: timestamp('access_start_at'),
  access_end_at: timestamp('access_end_at'),
});

export const linkSecurityLinkRelation = relations(linkSecurity, ({ one }) => ({
  link: one(link, {
    fields: [linkSecurity.link_id],
    references: [link.id],
  }),
}));

// Link Activity Table
export const linkActivity = pgTable('link_activity', {
  id: uuid('id').default(sql`gen_random_uuid()`).primaryKey(),
  user_id: uuid('user_id').notNull().references(() => users.id),
  link_id: uuid('link_id').notNull().references(() => link.id),  // Correctly chaining foreign key
  performed_at: timestamp('performed_at').default(sql`NOW() AT TIME ZONE 'UTC'`),
  user_action: text('user_action').notNull(),
});

export const linkActivityLinkRelations = relations(linkActivity, ({ one }) => ({
  link: one(link, {
    fields: [linkActivity.link_id],
    references: [link.id],
  }),
}));

export const linkVisit = pgTable('link_visit', {
  id: uuid('id').default(sql`gen_random_uuid()`).primaryKey(),
  link_id: uuid('link_id').notNull().references(() => link.id),
  visited_at: timestamp('visited_at').default(sql`NOW() AT TIME ZONE 'UTC'`),
});