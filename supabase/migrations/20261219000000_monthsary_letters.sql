-- Two-way dynamic monthsary letters & custom story captions for Sean & Aya.
-- Each partner (slot 'a' = 'sean', slot 'b' = 'aya') can author one entry per chapter.
-- Drafts (is_published = false) remain private to the author via RLS until sealed.
-- Safe to run more than once.

CREATE TABLE IF NOT EXISTS public.monthsary_letters (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  relationship_id uuid NOT NULL REFERENCES public.relationships (id) ON DELETE CASCADE,
  chapter_number integer NOT NULL CHECK (chapter_number >= 1),
  author text NOT NULL CHECK (author IN ('sean', 'aya')),
  recipient text NOT NULL CHECK (recipient IN ('sean', 'aya')),
  greeting text NOT NULL DEFAULT '',
  letter_body text NOT NULL,
  subtitle text,
  memory_caption text,
  is_published boolean NOT NULL DEFAULT true,
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT monthsary_letters_distinct_pair CHECK (author <> recipient),
  CONSTRAINT monthsary_letters_unique_entry UNIQUE (relationship_id, chapter_number, author)
);

CREATE INDEX IF NOT EXISTS idx_monthsary_letters_rel_chapter
  ON public.monthsary_letters (relationship_id, chapter_number);

ALTER TABLE public.monthsary_letters ENABLE ROW LEVEL SECURITY;

-- Auto-update updated_at on every edit.
CREATE OR REPLACE FUNCTION public.touch_monthsary_letters_updated_at()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = ''
AS $$
BEGIN
  NEW.updated_at := now();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_monthsary_letters_updated_at ON public.monthsary_letters;
CREATE TRIGGER trg_monthsary_letters_updated_at
  BEFORE UPDATE ON public.monthsary_letters
  FOR EACH ROW
  EXECUTE FUNCTION public.touch_monthsary_letters_updated_at();

-- SELECT: Members can always read their own drafts & published entries,
-- and can read their partner's entries only once is_published = true.
DROP POLICY IF EXISTS "members read own or published monthsary letters" ON public.monthsary_letters;
CREATE POLICY "members read own or published monthsary letters"
  ON public.monthsary_letters
  FOR SELECT
  TO authenticated
  USING (
    public.is_relationship_member(relationship_id)
    AND (
      is_published = true
      OR (author = 'sean' AND public.slot_of(relationship_id) = 'a')
      OR (author = 'aya' AND public.slot_of(relationship_id) = 'b')
    )
  );

-- INSERT: Only the signed-in slot can author letters as themselves for their partner.
DROP POLICY IF EXISTS "member inserts own monthsary letter" ON public.monthsary_letters;
CREATE POLICY "member inserts own monthsary letter"
  ON public.monthsary_letters
  FOR INSERT
  TO authenticated
  WITH CHECK (
    public.is_relationship_member(relationship_id)
    AND (
      (author = 'sean' AND recipient = 'aya' AND public.slot_of(relationship_id) = 'a')
      OR (author = 'aya' AND recipient = 'sean' AND public.slot_of(relationship_id) = 'b')
    )
  );

-- UPDATE: Only the original author matching the signed-in slot can edit their letter.
DROP POLICY IF EXISTS "member updates own monthsary letter" ON public.monthsary_letters;
CREATE POLICY "member updates own monthsary letter"
  ON public.monthsary_letters
  FOR UPDATE
  TO authenticated
  USING (
    public.is_relationship_member(relationship_id)
    AND (
      (author = 'sean' AND public.slot_of(relationship_id) = 'a')
      OR (author = 'aya' AND public.slot_of(relationship_id) = 'b')
    )
  )
  WITH CHECK (
    public.is_relationship_member(relationship_id)
    AND (
      (author = 'sean' AND recipient = 'aya' AND public.slot_of(relationship_id) = 'a')
      OR (author = 'aya' AND recipient = 'sean' AND public.slot_of(relationship_id) = 'b')
    )
  );

-- DELETE: Only the author matching the signed-in slot can remove their letter.
DROP POLICY IF EXISTS "member deletes own monthsary letter" ON public.monthsary_letters;
CREATE POLICY "member deletes own monthsary letter"
  ON public.monthsary_letters
  FOR DELETE
  TO authenticated
  USING (
    public.is_relationship_member(relationship_id)
    AND (
      (author = 'sean' AND public.slot_of(relationship_id) = 'a')
      OR (author = 'aya' AND public.slot_of(relationship_id) = 'b')
    )
  );

-- Enable realtime sync so sealed letters appear live on the partner's screen.
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_publication_tables
    WHERE pubname = 'supabase_realtime'
      AND schemaname = 'public'
      AND tablename = 'monthsary_letters'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.monthsary_letters;
  END IF;
END $$;
