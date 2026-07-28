-- ==========================================================
-- Migration: 202607230009_seed.sql
-- Purpose : Initial Seed Data
-- ==========================================================

BEGIN;

------------------------------------------------------------
-- Roles
------------------------------------------------------------

INSERT INTO public.roles (name, description)
VALUES
('Super Admin', 'Full system access'),
('Admin', 'Website administrator'),
('Editor', 'Content management')
ON CONFLICT (name) DO NOTHING;

------------------------------------------------------------
-- Permissions
------------------------------------------------------------

INSERT INTO public.permissions (name, description)
VALUES

('manage_users','Manage administrator accounts'),

('manage_roles','Manage roles'),

('manage_permissions','Manage permissions'),

('manage_blogs','Manage blogs'),

('manage_videos','Manage videos'),

('manage_resources','Manage downloadable resources'),

('manage_faq','Manage FAQ'),

('manage_announcements','Manage announcements'),

('manage_settings','Manage website settings'),

('manage_newsletter','Manage newsletter'),

('manage_consultations','Manage consultation requests'),

('manage_contacts','Manage contact messages'),

('manage_affiliates','Manage affiliate links'),

('manage_donations','Manage donations'),

('view_audit_logs','View audit logs')

ON CONFLICT (name) DO NOTHING;

------------------------------------------------------------
-- Role Permissions
------------------------------------------------------------

INSERT INTO public.role_permissions
(role_id, permission_id)

SELECT

r.id,
p.id

FROM public.roles r
CROSS JOIN public.permissions p

WHERE r.name = 'Super Admin'

ON CONFLICT DO NOTHING;

------------------------------------------------------------
-- Admin Permissions
------------------------------------------------------------

INSERT INTO public.role_permissions
(role_id, permission_id)

SELECT

r.id,
p.id

FROM public.roles r

JOIN public.permissions p
ON p.name IN (

'manage_blogs',

'manage_videos',

'manage_resources',

'manage_faq',

'manage_announcements',

'manage_settings',

'manage_newsletter',

'manage_consultations',

'manage_contacts',

'manage_affiliates',

'manage_donations'

)

WHERE r.name='Admin'

ON CONFLICT DO NOTHING;

------------------------------------------------------------
-- Editor Permissions
------------------------------------------------------------

INSERT INTO public.role_permissions
(role_id, permission_id)

SELECT

r.id,
p.id

FROM public.roles r

JOIN public.permissions p
ON p.name IN (

'manage_blogs',

'manage_videos',

'manage_resources',

'manage_faq'

)

WHERE r.name='Editor'

ON CONFLICT DO NOTHING;

------------------------------------------------------------
-- Default Website Settings
------------------------------------------------------------

INSERT INTO public.site_settings (

site_name,

default_meta_title,

default_meta_description,

contact_email,

social_links

)

VALUES (

'Google Truck Route Platform',

'Google Truck Route Platform',

'Professional trucking education and compliance platform.',

'admin@example.com',

'{}'

)

ON CONFLICT DO NOTHING;

------------------------------------------------------------
-- Default Blog Category
------------------------------------------------------------

INSERT INTO public.blog_categories
(name,slug,description)

VALUES

('General','general','General articles')

ON CONFLICT (slug)
DO NOTHING;

------------------------------------------------------------
-- Default Video Category
------------------------------------------------------------

INSERT INTO public.video_categories
(name,slug,description)

VALUES

('General','general','General videos')

ON CONFLICT (slug)
DO NOTHING;

------------------------------------------------------------
-- Default Resource Category
------------------------------------------------------------

INSERT INTO public.resource_categories
(name,slug,description)

VALUES

('General','general','General resources')

ON CONFLICT (slug)
DO NOTHING;

------------------------------------------------------------
-- Default FAQ
------------------------------------------------------------

INSERT INTO public.faq (

question,

answer,

display_order

)

VALUES (

'Coming Soon',

'Frequently asked questions will appear here.',

1

);

COMMIT;