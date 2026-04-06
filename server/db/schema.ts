import {
  mysqlTable,
  int,
  varchar,
  text,
  boolean,
  timestamp,
  mysqlEnum,
  decimal,
  index,
} from 'drizzle-orm/mysql-core'

// ─── 1. ltn_users ────────────────────────────────────────────────────────────
export const ltnUsers = mysqlTable('ltn_users', {
  id:           int('id').autoincrement().primaryKey(),
  email:        varchar('email', { length: 255 }).notNull().unique(),
  passwordHash: varchar('password_hash', { length: 255 }).notNull(),
  role:         mysqlEnum('role', ['business', 'staff', 'superadmin']).notNull().default('business'),
  createdAt:    timestamp('created_at').defaultNow().notNull(),
  updatedAt:    timestamp('updated_at').defaultNow().onUpdateNow().notNull(),
})

// ─── 2. password_reset_tokens ─────────────────────────────────────────────────
export const passwordResetTokens = mysqlTable('password_reset_tokens', {
  id:        int('id').autoincrement().primaryKey(),
  userId:    int('user_id').notNull(),
  token:     varchar('token', { length: 255 }).notNull().unique(),
  expiresAt: timestamp('expires_at').notNull(),
  usedAt:    timestamp('used_at'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
}, (t) => [
  index('idx_prt_user_id').on(t.userId),
  index('idx_prt_token').on(t.token),
])

// ─── 3. markets ───────────────────────────────────────────────────────────────
export const markets = mysqlTable('markets', {
  id:        int('id').autoincrement().primaryKey(),
  name:      varchar('name', { length: 255 }).notNull(),
  state:     varchar('state', { length: 100 }).notNull(),
  town:      varchar('town', { length: 100 }).notNull(),
  slug:      varchar('slug', { length: 200 }).notNull().unique(),
  isActive:  boolean('is_active').notNull().default(true),
  createdAt: timestamp('created_at').defaultNow().notNull(),
}, (t) => [
  index('idx_markets_slug').on(t.slug),
  index('idx_markets_active').on(t.isActive),
])

// ─── 4. staff_publications ────────────────────────────────────────────────────
export const staffPublications = mysqlTable('staff_publications', {
  id:        int('id').autoincrement().primaryKey(),
  userId:    int('user_id').notNull(),
  marketId:  int('market_id').notNull(),
  role:      mysqlEnum('role', ['editor', 'viewer']).notNull().default('viewer'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
}, (t) => [
  index('idx_sp_user_id').on(t.userId),
  index('idx_sp_market_id').on(t.marketId),
])

// ─── 5. events ────────────────────────────────────────────────────────────────
export const events = mysqlTable('events', {
  id:             int('id').autoincrement().primaryKey(),
  marketId:       int('market_id').notNull(),
  title:          varchar('title', { length: 255 }).notNull(),
  description:    text('description'),
  startDate:      timestamp('start_date').notNull(),
  endDate:        timestamp('end_date'),
  location:       varchar('location', { length: 255 }),
  organizerName:  varchar('organizer_name', { length: 255 }),
  organizerEmail: varchar('organizer_email', { length: 255 }),
  status:         mysqlEnum('status', ['pending', 'approved', 'rejected']).notNull().default('pending'),
  featured:       boolean('featured').notNull().default(false),
  createdAt:      timestamp('created_at').defaultNow().notNull(),
  updatedAt:      timestamp('updated_at').defaultNow().onUpdateNow().notNull(),
}, (t) => [
  index('idx_events_market_id').on(t.marketId),
  index('idx_events_status').on(t.status),
  index('idx_events_start_date').on(t.startDate),
])

// ─── 6. spotlights ────────────────────────────────────────────────────────────
export const spotlights = mysqlTable('spotlights', {
  id:         int('id').autoincrement().primaryKey(),
  marketId:   int('market_id').notNull(),
  businessId: int('business_id'),
  title:      varchar('title', { length: 255 }).notNull(),
  body:       text('body').notNull(),
  imageUrl:   varchar('image_url', { length: 500 }),
  ctaText:    varchar('cta_text', { length: 100 }),
  ctaUrl:     varchar('cta_url', { length: 500 }),
  status:     mysqlEnum('status', ['pending', 'approved', 'rejected']).notNull().default('pending'),
  publishAt:  timestamp('publish_at'),
  createdAt:  timestamp('created_at').defaultNow().notNull(),
  updatedAt:  timestamp('updated_at').defaultNow().onUpdateNow().notNull(),
}, (t) => [
  index('idx_spotlights_market_id').on(t.marketId),
  index('idx_spotlights_status').on(t.status),
])

// ─── 7. ltn_businesses ────────────────────────────────────────────────────────
export const ltnBusinesses = mysqlTable('ltn_businesses', {
  id:          int('id').autoincrement().primaryKey(),
  userId:      int('user_id').notNull(),
  marketId:    int('market_id').notNull(),
  name:        varchar('name', { length: 255 }).notNull(),
  description: text('description'),
  website:     varchar('website', { length: 500 }),
  phone:       varchar('phone', { length: 30 }),
  address:     varchar('address', { length: 500 }),
  category:    varchar('category', { length: 100 }),
  logoUrl:     varchar('logo_url', { length: 500 }),
  status:      mysqlEnum('status', ['pending', 'active', 'suspended']).notNull().default('pending'),
  createdAt:   timestamp('created_at').defaultNow().notNull(),
  updatedAt:   timestamp('updated_at').defaultNow().onUpdateNow().notNull(),
}, (t) => [
  index('idx_ltnb_user_id').on(t.userId),
  index('idx_ltnb_market_id').on(t.marketId),
])

// ─── 8. businesses (CRM) ─────────────────────────────────────────────────────
export const businesses = mysqlTable('businesses', {
  id:           int('id').autoincrement().primaryKey(),
  marketId:     int('market_id').notNull(),
  name:         varchar('name', { length: 255 }).notNull(),
  contactName:  varchar('contact_name', { length: 255 }),
  contactEmail: varchar('contact_email', { length: 255 }),
  contactPhone: varchar('contact_phone', { length: 30 }),
  notes:        text('notes'),
  ghlContactId: varchar('ghl_contact_id', { length: 255 }),
  createdAt:    timestamp('created_at').defaultNow().notNull(),
  updatedAt:    timestamp('updated_at').defaultNow().onUpdateNow().notNull(),
}, (t) => [
  index('idx_businesses_market_id').on(t.marketId),
])

// ─── 9. ad_slots ─────────────────────────────────────────────────────────────
export const adSlots = mysqlTable('ad_slots', {
  id:              int('id').autoincrement().primaryKey(),
  marketId:        int('market_id').notNull(),
  businessId:      int('business_id'),
  slotType:        varchar('slot_type', { length: 100 }).notNull(),
  startDate:       timestamp('start_date').notNull(),
  endDate:         timestamp('end_date').notNull(),
  price:           decimal('price', { precision: 10, scale: 2 }).notNull(),
  status:          mysqlEnum('status', ['active', 'inactive', 'expired']).notNull().default('inactive'),
  stripePaymentId: varchar('stripe_payment_id', { length: 255 }),
  createdAt:       timestamp('created_at').defaultNow().notNull(),
}, (t) => [
  index('idx_ad_slots_market_id').on(t.marketId),
])

// ─── 10. event_submissions ───────────────────────────────────────────────────
export const eventSubmissions = mysqlTable('event_submissions', {
  id:             int('id').autoincrement().primaryKey(),
  marketId:       int('market_id').notNull(),
  submittedBy:    int('submitted_by'),
  title:          varchar('title', { length: 255 }).notNull(),
  description:    text('description'),
  startDate:      timestamp('start_date').notNull(),
  endDate:        timestamp('end_date'),
  location:       varchar('location', { length: 255 }),
  organizerName:  varchar('organizer_name', { length: 255 }),
  organizerEmail: varchar('organizer_email', { length: 255 }),
  status:         mysqlEnum('status', ['pending', 'approved', 'rejected']).notNull().default('pending'),
  reviewedBy:     int('reviewed_by'),
  reviewedAt:     timestamp('reviewed_at'),
  createdAt:      timestamp('created_at').defaultNow().notNull(),
}, (t) => [
  index('idx_es_market_id').on(t.marketId),
  index('idx_es_status').on(t.status),
])

// ─── 11. spotlight_submissions ───────────────────────────────────────────────
export const spotlightSubmissions = mysqlTable('spotlight_submissions', {
  id:         int('id').autoincrement().primaryKey(),
  marketId:   int('market_id').notNull(),
  businessId: int('business_id'),
  title:      varchar('title', { length: 255 }).notNull(),
  body:       text('body').notNull(),
  imageUrl:   varchar('image_url', { length: 500 }),
  ctaText:    varchar('cta_text', { length: 100 }),
  ctaUrl:     varchar('cta_url', { length: 500 }),
  status:     mysqlEnum('status', ['pending', 'approved', 'rejected']).notNull().default('pending'),
  reviewedBy: int('reviewed_by'),
  reviewedAt: timestamp('reviewed_at'),
  createdAt:  timestamp('created_at').defaultNow().notNull(),
}, (t) => [
  index('idx_ss_market_id').on(t.marketId),
  index('idx_ss_status').on(t.status),
])
