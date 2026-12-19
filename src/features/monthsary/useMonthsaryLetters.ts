import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";

export type MonthsaryAuthor = "sean" | "aya";

export type MonthsaryLetterRecord = {
  id: string;
  relationship_id: string;
  chapter_number: number;
  author: MonthsaryAuthor;
  recipient: MonthsaryAuthor;
  greeting: string;
  letter_body: string;
  subtitle: string | null;
  memory_caption: string | null;
  is_published: boolean;
  updated_at: string;
};

export type ResolvedMonthsaryLetter = {
  source: "database" | "fallback";
  chapter_number: number;
  author: MonthsaryAuthor;
  recipient: MonthsaryAuthor;
  greeting: string;
  letter_body: string;
  subtitle: string | null;
  memory_caption: string | null;
  is_published: boolean;
  updated_at: string | null;
};

export const saveMonthsaryLetterSchema = z
  .object({
    chapter_number: z.number().int().min(1).max(240),
    author: z.enum(["sean", "aya"]),
    recipient: z.enum(["sean", "aya"]),
    greeting: z.string().trim().min(1, "Please add a greeting").max(120),
    letter_body: z.string().trim().min(1, "Please write your letter before saving").max(4000),
    subtitle: z.string().trim().max(120).nullable(),
    memory_caption: z.string().trim().max(240).nullable(),
    is_published: z.boolean(),
  })
  .strict()
  .refine((data) => data.author !== data.recipient, {
    message: "Author and recipient must be different",
  });

export type SaveMonthsaryLetterInput = z.infer<typeof saveMonthsaryLetterSchema>;

export function slotToAuthor(slot: "a" | "b"): MonthsaryAuthor {
  return slot === "a" ? "sean" : "aya";
}

export function partnerAuthorOf(author: MonthsaryAuthor): MonthsaryAuthor {
  return author === "sean" ? "aya" : "sean";
}

/**
 * Preserved read-only fallbacks for Chapters 3, 5, and 6 (from Sean to Aya)
 * when no Supabase row exists yet for (chapter_number, 'sean').
 */
export function getFallbackSeanLetter(
  chapterNumber: number,
  recipientName: string,
): ResolvedMonthsaryLetter | null {
  if (chapterNumber === 3) {
    return {
      source: "fallback",
      chapter_number: 3,
      author: "sean",
      recipient: "aya",
      greeting: `Dearest ${recipientName},`,
      letter_body:
        "Happy 3rd monthsary! Thank you for three wonderful months of joy, sweetness and comfort. Even through the distance, you always make me feel like the happiest boy. Here's to endless more months, more memories, more stickers, and a lifetime together. I love you so much!",
      subtitle: null,
      memory_caption: null,
      is_published: true,
      updated_at: null,
    };
  }
  if (chapterNumber === 5) {
    return {
      source: "fallback",
      chapter_number: 5,
      author: "sean",
      recipient: "aya",
      greeting: `Dearest ${recipientName},`,
      letter_body: `Happy 5th monthsary, ${recipientName}. 5 months together, and even through all the misunderstandings and fights we've had along the way, we always find our way back to each other. Thank you for staying patient with me, for never giving up on us, and for making every single day worth it. No matter the distance or the rough days, I'll always keep choosing you. I love you so much!`,
      subtitle: null,
      memory_caption: null,
      is_published: true,
      updated_at: null,
    };
  }
  if (chapterNumber === 6) {
    return {
      source: "fallback",
      chapter_number: 6,
      author: "sean",
      recipient: "aya",
      greeting: `Dearest ${recipientName},`,
      letter_body: `Happy 6th monthsary, ${recipientName}, and merry first Christmas together. Six months and half a year of us, and I still feel so lucky that I get to spend all of it with you. Thank you for every quiet day, every laugh, every little memory we have kept here, and for staying by my side through all the ups and downs. Celebrating this season with you makes everything feel warmer, even from afar. Here is to many more months and Christmases together. I love you so much!`,
      subtitle: null,
      memory_caption: null,
      is_published: true,
      updated_at: null,
    };
  }
  return null;
}

const PREVIEW_LS_KEY = "seanaya.preview.monthsary_letters";

function isDevPreviewMode(): boolean {
  return (
    import.meta.env.DEV &&
    typeof window !== "undefined" &&
    new URLSearchParams(window.location.search).get("preview") === "true"
  );
}

function readPreviewLetters(): MonthsaryLetterRecord[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(PREVIEW_LS_KEY);
    return raw ? (JSON.parse(raw) as MonthsaryLetterRecord[]) : [];
  } catch {
    return [];
  }
}

function writePreviewLetters(rows: MonthsaryLetterRecord[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(PREVIEW_LS_KEY, JSON.stringify(rows));
}

function isMissingTableError(err: { code?: string; message?: string } | null | undefined): boolean {
  if (!err) return false;
  return (
    err.code === "42P01" ||
    err.code === "PGRST205" ||
    (err.message?.includes("monthsary_letters") && err.message?.includes("does not exist")) ||
    Boolean(err.message?.includes("Could not find the table"))
  );
}

export function useMonthsaryLetters(relationshipId: string) {
  return useQuery({
    queryKey: ["monthsary-letters", relationshipId],
    enabled: !!relationshipId,
    retry: false,
    queryFn: async (): Promise<MonthsaryLetterRecord[]> => {
      if (isDevPreviewMode()) {
        return readPreviewLetters();
      }
      const { data, error } = await (supabase as any)
        .from("monthsary_letters")
        .select(
          "id,relationship_id,chapter_number,author,recipient,greeting,letter_body,subtitle,memory_caption,is_published,updated_at",
        )
        .eq("relationship_id", relationshipId)
        .order("chapter_number", { ascending: true });

      if (error) {
        if (isMissingTableError(error)) {
          return [];
        }
        throw error;
      }
      return (data ?? []) as MonthsaryLetterRecord[];
    },
  });
}

export function resolveChapterLetter({
  letters,
  chapterNumber,
  author,
  viewerAuthor,
  recipientName,
}: {
  letters: MonthsaryLetterRecord[];
  chapterNumber: number;
  author: MonthsaryAuthor;
  viewerAuthor: MonthsaryAuthor;
  recipientName: string;
}): ResolvedMonthsaryLetter | null {
  const row = letters.find(
    (l) => l.chapter_number === chapterNumber && l.author === author,
  );

  if (row) {
    // Draft privacy guard in UI as well as DB RLS: only the author can view unpublished drafts.
    if (!row.is_published && viewerAuthor !== author) {
      return null;
    }
    return {
      source: "database",
      chapter_number: row.chapter_number,
      author: row.author,
      recipient: row.recipient,
      greeting: row.greeting || `Dearest ${recipientName},`,
      letter_body: row.letter_body,
      subtitle: row.subtitle,
      memory_caption: row.memory_caption,
      is_published: row.is_published,
      updated_at: row.updated_at,
    };
  }

  // Fallback for Sean -> Aya chapters 3, 5, and 6 when no DB row exists yet.
  if (author === "sean") {
    return getFallbackSeanLetter(chapterNumber, recipientName);
  }

  return null;
}

export function useSaveMonthsaryLetter(relationshipId: string) {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async (input: SaveMonthsaryLetterInput): Promise<MonthsaryLetterRecord> => {
      const parsed = saveMonthsaryLetterSchema.parse(input);
      if (!relationshipId) {
        throw new Error("Relationship is not linked yet.");
      }

      const payload = {
        relationship_id: relationshipId,
        chapter_number: parsed.chapter_number,
        author: parsed.author,
        recipient: parsed.recipient,
        greeting: parsed.greeting,
        letter_body: parsed.letter_body,
        subtitle: parsed.subtitle && parsed.subtitle.length > 0 ? parsed.subtitle : null,
        memory_caption:
          parsed.memory_caption && parsed.memory_caption.length > 0 ? parsed.memory_caption : null,
        is_published: parsed.is_published,
        updated_at: new Date().toISOString(),
      };

      if (isDevPreviewMode()) {
        const current = readPreviewLetters();
        const existingIdx = current.findIndex(
          (r) => r.chapter_number === payload.chapter_number && r.author === payload.author,
        );
        const saved: MonthsaryLetterRecord = {
          id: existingIdx >= 0 ? current[existingIdx].id : crypto.randomUUID(),
          ...payload,
        };
        const next =
          existingIdx >= 0
            ? current.map((r, i) => (i === existingIdx ? saved : r))
            : [...current, saved];
        writePreviewLetters(next);
        return saved;
      }

      const { data, error } = await (supabase as any)
        .from("monthsary_letters")
        .upsert(payload, { onConflict: "relationship_id,chapter_number,author" })
        .select(
          "id,relationship_id,chapter_number,author,recipient,greeting,letter_body,subtitle,memory_caption,is_published,updated_at",
        )
        .single();

      if (error) {
        if (isMissingTableError(error)) {
          throw new Error(
            "Run the monthsary_letters SQL migration in Supabase before saving letters.",
          );
        }
        throw error;
      }

      return data as MonthsaryLetterRecord;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["monthsary-letters", relationshipId] });
    },
  });
}
