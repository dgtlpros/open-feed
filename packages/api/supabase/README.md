# Standalone Supabase Migrations (Coming Next)

Open Feed uses its **own standalone Supabase project** — completely isolated from any private DGTL PROS databases (`platform`).

When issue `#1` lands:
- SQL migrations will live in `packages/api/supabase/migrations/`
- Local mock seeds will live in `packages/api/supabase/seed.sql`
- Any contributor will be able to run `supabase start` locally in 60 seconds with zero private credentials.
