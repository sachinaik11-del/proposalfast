/*
# Create proposals and proposal_generations tables (single-tenant, no auth)

1. New Tables
- `proposals`
  - `id` (uuid, primary key)
  - `client_name` (text, not null)
  - `project_type` (text, not null)
  - `scope_notes` (text, not null)
  - `timeline` (text, not null)
  - `price_quote` (text, not null)
  - `theme` (text, defaults to 'modern')
  - `generated_sections` (jsonb, nullable — stores AI-generated section content)
  - `created_at` (timestamptz)
- `proposal_generations`
  - `id` (uuid, primary key)
  - `visitor_id` (text, not null — anonymous browser fingerprint for freemium limit)
  - `created_at` (timestamptz)
  - Purpose: track how many proposals each visitor has generated for the 1-free-then-paywall model.

2. Indexes
- `proposal_generations_visitor_id_idx` on `visitor_id` for fast count lookups.

3. Security
- Enable RLS on both tables.
- Grant CRUD to `anon` + `authenticated` so the Data API can reach them (no sign-in app).
- All policies use `TO anon, authenticated` with `USING (true)` / `WITH CHECK (true)` because
  the data is intentionally public/shared in this single-tenant demo app.

4. Notes
- `visitor_id` is a client-generated UUID stored in localStorage, used only to count free generations.
- This is not a security boundary; the edge function enforces the actual generation limit server-side.
*/

CREATE TABLE IF NOT EXISTS proposals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  client_name text NOT NULL,
  project_type text NOT NULL,
  scope_notes text NOT NULL,
  timeline text NOT NULL,
  price_quote text NOT NULL,
  theme text NOT NULL DEFAULT 'modern',
  generated_sections jsonb,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS proposal_generations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  visitor_id text NOT NULL,
  created_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS proposal_generations_visitor_id_idx
  ON proposal_generations (visitor_id);

ALTER TABLE proposals ENABLE ROW LEVEL SECURITY;
ALTER TABLE proposal_generations ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON proposals TO anon, authenticated;
GRANT SELECT, INSERT, DELETE ON proposal_generations TO anon, authenticated;

DROP POLICY IF EXISTS "anon_select_proposals" ON proposals;
CREATE POLICY "anon_select_proposals" ON proposals FOR SELECT
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_proposals" ON proposals;
CREATE POLICY "anon_insert_proposals" ON proposals FOR INSERT
TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_proposals" ON proposals;
CREATE POLICY "anon_update_proposals" ON proposals FOR UPDATE
TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_proposals" ON proposals;
CREATE POLICY "anon_delete_proposals" ON proposals FOR DELETE
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_select_generations" ON proposal_generations;
CREATE POLICY "anon_select_generations" ON proposal_generations FOR SELECT
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_generations" ON proposal_generations;
CREATE POLICY "anon_insert_generations" ON proposal_generations FOR INSERT
TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_generations" ON proposal_generations;
CREATE POLICY "anon_delete_generations" ON proposal_generations FOR DELETE
TO anon, authenticated USING (true);
