CREATE TABLE audits (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  url text NOT NULL,
  status text DEFAULT 'pending',
  overall_score int,
  grade text,
  verdict text,
  summary text,
  scores jsonb,
  sections jsonb,
  top_priorities jsonb,
  html_snapshot text,
  created_at timestamp DEFAULT now()
);
