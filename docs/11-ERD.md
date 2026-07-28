# 11 – Entity Relationship Diagram (ERD)

**Project:** Google Truck Route Platform

**Document Version:** 1.0

**Status:** Approved

---

# 1. Purpose

This document defines the logical Entity Relationship Diagram (ERD) for the Google Truck Route Platform.

The ERD establishes how entities relate to one another before physical database implementation.

The detailed columns, data types, constraints, and indexes are documented separately in **12-Data-Dictionary.md**.

---

# 2. Design Principles

The database is designed around the following principles:

- Normalized structure
- Strong referential integrity
- UUID primary keys
- Explicit foreign key relationships
- Minimal data duplication
- Scalable architecture
- Modular design

---

# 3. Entity Groups

## Authentication

- profiles
- roles
- permissions

---

## Content Management

- blogs
- blog_categories

- videos
- video_categories

- resources
- resource_categories

- faq

- announcements

---

## Website

- site_settings
- seo_metadata
- redirects

---

## Communication

- newsletter_subscribers
- contact_messages
- consultation_requests

---

## Business

- affiliate_links
- donations

---

## Security

- audit_logs

---

# 4. Relationship Diagram

```text
roles
  │
  │ 1 ────────────< many
  │
profiles
  │
  ├──────────────< blogs
  │
  ├──────────────< videos
  │
  ├──────────────< resources
  │
  ├──────────────< announcements
  │
  └──────────────< audit_logs

blog_categories
      │
      │1
      │
      └──────────< many blogs

video_categories
      │
      └──────────< many videos

resource_categories
      │
      └──────────< many resources

blogs
   │
   │1
   │
   └──────────── seo_metadata

videos
   │
   └──────────── seo_metadata

resources
   │
   └──────────── seo_metadata

faq
   │
   └──────────── seo_metadata

announcements
   │
   └──────────── seo_metadata

site_settings

redirects

newsletter_subscribers

contact_messages

consultation_requests

affiliate_links

donations

permissions
```

---

# 5. Relationship Details

## roles → profiles

Relationship

One Role

↓

Many Profiles

Example

Administrator

↓

John

↓

Jane

↓

Editor

---

## profiles → blogs

One Profile

↓

Many Blogs

Each blog has exactly one author.

---

## profiles → videos

One Profile

↓

Many Videos

---

## profiles → resources

One Profile

↓

Many Resources

---

## profiles → announcements

One Profile

↓

Many Announcements

---

## profiles → audit_logs

One Profile

↓

Many Audit Log Entries

---

## blog_categories → blogs

One Category

↓

Many Blogs

Each blog belongs to one category.

---

## video_categories → videos

One Category

↓

Many Videos

---

## resource_categories → resources

One Category

↓

Many Resources

---

## Content → SEO Metadata

Every content record may have one SEO metadata record.

Supported content:

- Blog
- Video
- Resource
- FAQ
- Announcement

---

# 6. Independent Entities

The following entities are independent and do not require parent relationships.

## site_settings

Stores global website configuration.

---

## redirects

Stores URL redirects.

---

## newsletter_subscribers

Stores newsletter subscriptions.

---

## consultation_requests

Stores consultation booking requests.

---

## contact_messages

Stores contact form submissions.

---

## affiliate_links

Stores affiliate resources.

---

## donations

Stores donation records.

---

# 7. Security Relationships

profiles

↓

audit_logs

Every administrative action is traceable.

---

# 8. Future Relationships

Reserved for future implementation.

Possible future entities:

- comments
- tags
- media_library
- notifications
- email_campaigns
- content_versions
- revision_history
- events
- job_queue
- api_tokens

---

# 9. Cardinality Summary

| Parent | Child | Relationship |
|---------|-------|--------------|
| roles | profiles | One → Many |
| profiles | blogs | One → Many |
| profiles | videos | One → Many |
| profiles | resources | One → Many |
| profiles | announcements | One → Many |
| profiles | audit_logs | One → Many |
| blog_categories | blogs | One → Many |
| video_categories | videos | One → Many |
| resource_categories | resources | One → Many |
| blogs | seo_metadata | One → One |
| videos | seo_metadata | One → One |
| resources | seo_metadata | One → One |
| faq | seo_metadata | One → One |
| announcements | seo_metadata | One → One |

---

# 10. ERD Notes

- All primary keys use UUIDs.
- Every relationship uses foreign key constraints.
- Cascading deletes are used only where appropriate.
- Soft deletes are preferred for business and content records.
- Uploaded files are stored in Supabase Storage; only references are stored in the database.

---

# Approval

This ERD serves as the logical relationship model for the Google Truck Route Platform.

No physical database schema or SQL migrations should be created until the Data Dictionary (`12-Data-Dictionary.md`) has been completed and approved.