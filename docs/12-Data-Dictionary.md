# 12 – Data Dictionary

**Project:** Google Truck Route Platform

**Document Version:** 2.0

**Status:** Approved

---

# 1. Purpose

This document defines every database table, column, data type, constraint, relationship, default value, and business rule for the Google Truck Route Platform.

This document is the authoritative reference for:

- SQL migrations
- Backend development
- API development
- CMS implementation
- Database maintenance
- Future enhancements

---

# 2. Database Standards

## Database Engine

PostgreSQL (Supabase)

---

## Primary Keys

Every table uses UUID primary keys.

```sql
id UUID PRIMARY KEY DEFAULT gen_random_uuid()
```

---

## Timestamp Standard

Unless otherwise noted, every table contains:

| Column | Type | Default |
|---------|------|----------|
| created_at | TIMESTAMPTZ | timezone('utc', now()) |
| updated_at | TIMESTAMPTZ | timezone('utc', now()) |

Content tables additionally include:

| Column | Type |
|---------|------|
| published_at | TIMESTAMPTZ |
| deleted_at | TIMESTAMPTZ |

---

## Email Standard

All email fields use

```text
CITEXT
```

instead of

```text
TEXT
```

to ensure case-insensitive uniqueness.

Example:

```
Admin@example.com
```

equals

```
admin@example.com
```

---

## Soft Delete Strategy

Business content is never immediately removed.

Instead:

```
deleted_at
```

is populated.

This allows:

- recovery
- auditing
- analytics preservation

---

## File Storage

Uploaded files are stored in

Supabase Storage

The database stores only the file path.

Examples:

- blog images
- PDFs
- thumbnails
- logos
- OG images

---

## Audit Policy

Administrative actions are logged.

User passwords are **never** stored.

Payment card details are **never** stored.

Authentication is handled exclusively by Supabase Auth.

---

# 3. PostgreSQL Enumerations

The following ENUM types will be created.

---

## content_status

Possible values

- Draft
- Published
- Archived

---

## consultation_status

- New
- Contacted
- Scheduled
- Completed
- Cancelled

---

## message_status

- New
- Read
- Replied
- Closed

---

## announcement_priority

- Low
- Medium
- High
- Critical

---

## payment_status

- Pending
- Paid
- Failed
- Refunded

---

## redirect_type

- 301
- 302

---

# 4. Authentication & Administration

---

# Table: roles

Purpose

Stores administrator roles.

Examples

- Super Admin
- Admin
- Editor

| Column | Type | Constraints |
|---------|------|-------------|
| id | UUID | PK |
| name | TEXT | UNIQUE, NOT NULL |
| description | TEXT | NULL |
| created_at | TIMESTAMPTZ | DEFAULT timezone('utc', now()) |
| updated_at | TIMESTAMPTZ | DEFAULT timezone('utc', now()) |

Indexes

- UNIQUE(name)

Relationships

One Role

↓

Many Profiles

---

# Table: permissions

Purpose

Stores system permissions.

Examples

- manage_users
- manage_blogs
- manage_resources
- manage_newsletter

| Column | Type | Constraints |
|---------|------|-------------|
| id | UUID | PK |
| name | TEXT | UNIQUE, NOT NULL |
| description | TEXT | NULL |
| created_at | TIMESTAMPTZ | DEFAULT timezone('utc', now()) |
| updated_at | TIMESTAMPTZ | DEFAULT timezone('utc', now()) |

Indexes

- UNIQUE(name)

---

# Table: role_permissions

Purpose

Maps permissions to roles.

Relationship

Many-to-Many

roles

⇄

permissions

| Column | Type | Constraints |
|---------|------|-------------|
| role_id | UUID | PK, FK → roles(id) |
| permission_id | UUID | PK, FK → permissions(id) |
| created_at | TIMESTAMPTZ | DEFAULT timezone('utc', now()) |

Primary Key

(role_id, permission_id)

Foreign Keys

role_id

→ roles(id)

ON DELETE CASCADE

permission_id

→ permissions(id)

ON DELETE CASCADE

Indexes

- role_id
- permission_id

---

# Table: profiles

Purpose

Stores administrator profile information.

Authentication is provided by

Supabase Auth

The primary key is the same UUID as

auth.users.id

No separate

auth_user_id

column exists.

| Column | Type | Constraints |
|---------|------|-------------|
| id | UUID | PK, FK → auth.users(id) |
| role_id | UUID | FK → roles(id) |
| full_name | TEXT | NOT NULL |
| email | CITEXT | UNIQUE, NOT NULL |
| avatar_url | TEXT | NULL |
| phone | TEXT | NULL |
| job_title | TEXT | NULL |
| bio | TEXT | NULL |
| is_active | BOOLEAN | DEFAULT TRUE |
| last_login_at | TIMESTAMPTZ | NULL |
| created_at | TIMESTAMPTZ | DEFAULT timezone('utc', now()) |
| updated_at | TIMESTAMPTZ | DEFAULT timezone('utc', now()) |

Indexes

- email
- role_id
- is_active

Relationships

roles

1

↓

∞

profiles

Supabase Auth

1

↓

1

profiles

Delete Rule

If an authenticated user is deleted,

their profile is automatically deleted.

Trigger

```
update_updated_at_column()
```

updates

```
updated_at
```

automatically on every update.

# 5. Content Management

---

# Table: blog_categories

Purpose

Stores blog categories.

Examples

- Compliance
- Safety
- ELD
- Immigration
- Truck Maintenance

| Column | Type | Constraints |
|---------|------|-------------|
| id | UUID | PK |
| name | TEXT | NOT NULL |
| slug | TEXT | UNIQUE, NOT NULL |
| description | TEXT | NULL |
| is_active | BOOLEAN | DEFAULT TRUE |
| display_order | INTEGER | DEFAULT 0 |
| created_at | TIMESTAMPTZ | DEFAULT timezone('utc', now()) |
| updated_at | TIMESTAMPTZ | DEFAULT timezone('utc', now()) |

Indexes

- UNIQUE(slug)
- name
- is_active

Relationship

One Category

↓

Many Blogs

Delete Rule

RESTRICT

A category cannot be deleted while blogs exist.

---

# Table: blogs

Purpose

Stores blog articles published on the website.

| Column | Type | Constraints |
|---------|------|-------------|
| id | UUID | PK |
| author_id | UUID | FK → profiles(id) |
| category_id | UUID | FK → blog_categories(id) |
| title | TEXT | NOT NULL |
| slug | TEXT | UNIQUE, NOT NULL |
| excerpt | TEXT | NULL |
| content | TEXT | NOT NULL |
| featured_image | TEXT | NULL |
| status | content_status | DEFAULT 'Draft' |
| featured | BOOLEAN | DEFAULT FALSE |
| allow_comments | BOOLEAN | DEFAULT FALSE |
| reading_time | INTEGER | NULL |
| meta_title | TEXT | NULL |
| meta_description | TEXT | NULL |
| canonical_url | TEXT | NULL |
| og_image | TEXT | NULL |
| published_at | TIMESTAMPTZ | NULL |
| created_at | TIMESTAMPTZ | DEFAULT timezone('utc', now()) |
| updated_at | TIMESTAMPTZ | DEFAULT timezone('utc', now()) |
| deleted_at | TIMESTAMPTZ | NULL |

Indexes

- UNIQUE(slug)
- category_id
- author_id
- status
- published_at
- featured

Relationships

profiles

1

↓

∞

blogs

blog_categories

1

↓

∞

blogs

Trigger

update_updated_at_column()

Delete Rule

RESTRICT for author

RESTRICT for category

---

# Table: video_categories

Purpose

Stores YouTube video categories.

Examples

- News
- Tutorials
- Immigration
- Safety
- Dispatch

| Column | Type | Constraints |
|---------|------|-------------|
| id | UUID | PK |
| name | TEXT | NOT NULL |
| slug | TEXT | UNIQUE |
| description | TEXT | NULL |
| is_active | BOOLEAN | DEFAULT TRUE |
| display_order | INTEGER | DEFAULT 0 |
| created_at | TIMESTAMPTZ | DEFAULT timezone('utc', now()) |
| updated_at | TIMESTAMPTZ | DEFAULT timezone('utc', now()) |

Indexes

- slug
- is_active

Relationship

One Category

↓

Many Videos

---

# Table: videos

Purpose

Stores YouTube videos displayed on the website.

| Column | Type | Constraints |
|---------|------|-------------|
| id | UUID | PK |
| author_id | UUID | FK → profiles(id) |
| category_id | UUID | FK → video_categories(id) |
| title | TEXT | NOT NULL |
| slug | TEXT | UNIQUE |
| youtube_url | TEXT | NOT NULL |
| youtube_video_id | TEXT | UNIQUE |
| thumbnail_url | TEXT | NULL |
| description | TEXT | NULL |
| duration | INTEGER | NULL |
| featured | BOOLEAN | DEFAULT FALSE |
| status | content_status | DEFAULT 'Draft' |
| meta_title | TEXT | NULL |
| meta_description | TEXT | NULL |
| canonical_url | TEXT | NULL |
| og_image | TEXT | NULL |
| published_at | TIMESTAMPTZ | NULL |
| created_at | TIMESTAMPTZ | DEFAULT timezone('utc', now()) |
| updated_at | TIMESTAMPTZ | DEFAULT timezone('utc', now()) |
| deleted_at | TIMESTAMPTZ | NULL |

Indexes

- slug
- youtube_video_id
- author_id
- category_id
- status
- featured

Relationships

profiles

1

↓

∞

videos

video_categories

1

↓

∞

videos

---

# Table: resource_categories

Purpose

Stores downloadable resource categories.

Examples

- PDF
- Checklist
- Guide
- Forms
- Templates

| Column | Type | Constraints |
|---------|------|-------------|
| id | UUID | PK |
| name | TEXT | NOT NULL |
| slug | TEXT | UNIQUE |
| description | TEXT | NULL |
| is_active | BOOLEAN | DEFAULT TRUE |
| display_order | INTEGER | DEFAULT 0 |
| created_at | TIMESTAMPTZ | DEFAULT timezone('utc', now()) |
| updated_at | TIMESTAMPTZ | DEFAULT timezone('utc', now()) |

Indexes

- slug
- is_active

Relationship

One Category

↓

Many Resources

---

# Table: resources

Purpose

Stores downloadable resources.

| Column | Type | Constraints |
|---------|------|-------------|
| id | UUID | PK |
| author_id | UUID | FK → profiles(id) |
| category_id | UUID | FK → resource_categories(id) |
| title | TEXT | NOT NULL |
| slug | TEXT | UNIQUE |
| description | TEXT | NULL |
| file_url | TEXT | NOT NULL |
| file_size | BIGINT | NULL |
| file_type | TEXT | NULL |
| thumbnail_url | TEXT | NULL |
| download_count | INTEGER | DEFAULT 0 |
| featured | BOOLEAN | DEFAULT FALSE |
| status | content_status | DEFAULT 'Draft' |
| meta_title | TEXT | NULL |
| meta_description | TEXT | NULL |
| canonical_url | TEXT | NULL |
| og_image | TEXT | NULL |
| published_at | TIMESTAMPTZ | NULL |
| created_at | TIMESTAMPTZ | DEFAULT timezone('utc', now()) |
| updated_at | TIMESTAMPTZ | DEFAULT timezone('utc', now()) |
| deleted_at | TIMESTAMPTZ | NULL |

Indexes

- slug
- category_id
- author_id
- featured
- status

Relationships

profiles

1

↓

∞

resources

resource_categories

1

↓

∞

resources

Delete Rule

RESTRICT

Trigger

update_updated_at_column()

# 6. Website Configuration

---

# Table: faq

Purpose

Stores frequently asked questions displayed on the website.

| Column | Type | Constraints |
|---------|------|-------------|
| id | UUID | PK |
| question | TEXT | NOT NULL |
| answer | TEXT | NOT NULL |
| display_order | INTEGER | DEFAULT 0 |
| is_active | BOOLEAN | DEFAULT TRUE |
| created_at | TIMESTAMPTZ | DEFAULT timezone('utc', now()) |
| updated_at | TIMESTAMPTZ | DEFAULT timezone('utc', now()) |
| deleted_at | TIMESTAMPTZ | NULL |

Indexes

- is_active
- display_order

---

# Table: announcements

Purpose

Stores website announcements.

| Column | Type | Constraints |
|---------|------|-------------|
| id | UUID | PK |
| author_id | UUID | FK → profiles(id) |
| title | TEXT | NOT NULL |
| content | TEXT | NOT NULL |
| priority | announcement_priority | DEFAULT 'Low' |
| starts_at | TIMESTAMPTZ | NULL |
| ends_at | TIMESTAMPTZ | NULL |
| is_active | BOOLEAN | DEFAULT TRUE |
| created_at | TIMESTAMPTZ | DEFAULT timezone('utc', now()) |
| updated_at | TIMESTAMPTZ | DEFAULT timezone('utc', now()) |
| deleted_at | TIMESTAMPTZ | NULL |

Indexes

- priority
- starts_at
- ends_at
- is_active

---

# Table: site_settings

Purpose

Stores global website configuration.

Only one row should exist.

| Column | Type | Constraints |
|---------|------|-------------|
| id | UUID | PK |
| site_name | TEXT | NOT NULL |
| logo_url | TEXT | NULL |
| favicon_url | TEXT | NULL |
| default_meta_title | TEXT | NULL |
| default_meta_description | TEXT | NULL |
| contact_email | CITEXT | NULL |
| contact_phone | TEXT | NULL |
| social_links | JSONB | DEFAULT '{}' |
| created_at | TIMESTAMPTZ | DEFAULT timezone('utc', now()) |
| updated_at | TIMESTAMPTZ | DEFAULT timezone('utc', now()) |

---

# Table: seo_metadata

Purpose

Reusable SEO metadata.

| Column | Type | Constraints |
|---------|------|-------------|
| id | UUID | PK |
| entity_type | TEXT | NOT NULL |
| entity_id | UUID | NOT NULL |
| title | TEXT | NULL |
| description | TEXT | NULL |
| keywords | TEXT | NULL |
| canonical_url | TEXT | NULL |
| og_image | TEXT | NULL |
| robots | TEXT | NULL |
| created_at | TIMESTAMPTZ | DEFAULT timezone('utc', now()) |
| updated_at | TIMESTAMPTZ | DEFAULT timezone('utc', now()) |

Indexes

- entity_type
- entity_id

---

# Table: redirects

Purpose

Stores URL redirects.

| Column | Type | Constraints |
|---------|------|-------------|
| id | UUID | PK |
| source_url | TEXT | UNIQUE |
| destination_url | TEXT | NOT NULL |
| redirect_type | redirect_type | DEFAULT 301 |
| created_at | TIMESTAMPTZ | DEFAULT timezone('utc', now()) |
| updated_at | TIMESTAMPTZ | DEFAULT timezone('utc', now()) |

---

# 7. Communication

---

# Table: newsletter_subscribers

Purpose

Stores newsletter subscribers.

| Column | Type | Constraints |
|---------|------|-------------|
| id | UUID | PK |
| email | CITEXT | UNIQUE |
| is_active | BOOLEAN | DEFAULT TRUE |
| subscribed_at | TIMESTAMPTZ | DEFAULT timezone('utc', now()) |
| unsubscribed_at | TIMESTAMPTZ | NULL |
| created_at | TIMESTAMPTZ | DEFAULT timezone('utc', now()) |
| updated_at | TIMESTAMPTZ | DEFAULT timezone('utc', now()) |

Indexes

- email

---

# Table: consultation_requests

Purpose

Stores consultation enquiries.

| Column | Type | Constraints |
|---------|------|-------------|
| id | UUID | PK |
| full_name | TEXT | NOT NULL |
| email | CITEXT | NOT NULL |
| phone | TEXT | NULL |
| company | TEXT | NULL |
| message | TEXT | NULL |
| status | consultation_status | DEFAULT 'New' |
| created_at | TIMESTAMPTZ | DEFAULT timezone('utc', now()) |
| updated_at | TIMESTAMPTZ | DEFAULT timezone('utc', now()) |

Indexes

- email
- status
- created_at

---

# Table: contact_messages

Purpose

Stores contact form submissions.

| Column | Type | Constraints |
|---------|------|-------------|
| id | UUID | PK |
| full_name | TEXT | NOT NULL |
| email | CITEXT | NOT NULL |
| subject | TEXT | NOT NULL |
| message | TEXT | NOT NULL |
| status | message_status | DEFAULT 'New' |
| created_at | TIMESTAMPTZ | DEFAULT timezone('utc', now()) |
| updated_at | TIMESTAMPTZ | DEFAULT timezone('utc', now()) |

Indexes

- email
- status

---

# 8. Business

---

# Table: affiliate_links

Purpose

Stores affiliate resources.

| Column | Type | Constraints |
|---------|------|-------------|
| id | UUID | PK |
| title | TEXT | NOT NULL |
| description | TEXT | NULL |
| partner_name | TEXT | NOT NULL |
| affiliate_url | TEXT | NOT NULL |
| image_url | TEXT | NULL |
| is_active | BOOLEAN | DEFAULT TRUE |
| created_at | TIMESTAMPTZ | DEFAULT timezone('utc', now()) |
| updated_at | TIMESTAMPTZ | DEFAULT timezone('utc', now()) |
| deleted_at | TIMESTAMPTZ | NULL |

Indexes

- partner_name
- is_active

---

# Table: donations

Purpose

Stores donation transactions.

| Column | Type | Constraints |
|---------|------|-------------|
| id | UUID | PK |
| donor_name | TEXT | NULL |
| email | CITEXT | NULL |
| amount | NUMERIC(10,2) | NOT NULL |
| currency | TEXT | DEFAULT 'USD' |
| payment_provider | TEXT | NOT NULL |
| payment_status | payment_status | DEFAULT 'Pending' |
| transaction_reference | TEXT | UNIQUE |
| donated_at | TIMESTAMPTZ | DEFAULT timezone('utc', now()) |
| created_at | TIMESTAMPTZ | DEFAULT timezone('utc', now()) |
| updated_at | TIMESTAMPTZ | DEFAULT timezone('utc', now()) |

Indexes

- payment_status
- donated_at

---

# 9. Security

---

# Table: audit_logs

Purpose

Stores administrator activity.

| Column | Type | Constraints |
|---------|------|-------------|
| id | UUID | PK |
| user_id | UUID | FK → profiles(id) |
| action | TEXT | NOT NULL |
| entity | TEXT | NOT NULL |
| entity_id | UUID | NULL |
| ip_address | TEXT | NULL |
| user_agent | TEXT | NULL |
| created_at | TIMESTAMPTZ | DEFAULT timezone('utc', now()) |

Indexes

- user_id
- created_at

Relationship

profiles

1

↓

∞

audit_logs

---

# 10. Global Rules

All tables use:

- UUID primary keys
- UTC timestamps
- Foreign key constraints
- Indexed lookup columns
- Automatic updated_at trigger
- Version-controlled migrations

Files are stored in Supabase Storage.

Only file paths are stored in PostgreSQL.

Sensitive credentials are never stored in the database.

Authentication is handled exclusively by Supabase Auth.

---

# 11. Database Statistics

Estimated Tables

16

Estimated Relationships

20+

Primary Keys

UUID

Storage

Supabase Storage

Authentication

Supabase Auth

Database

PostgreSQL

Architecture

Normalized (3NF)

Soft Deletes

Supported

RLS

Enabled

Audit Logging

Enabled

Production Ready

Yes

---

# Approval

This Data Dictionary is the official reference for implementing the Google Truck Route Platform database.

Any schema modifications must be reflected in this document before implementation.