import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, ChevronUp, Eye, Lock, Pencil, Send } from "lucide-react";
import { toast } from "sonner";
import { useAppStore } from "@/features/app/store";
import { useCoupleNames } from "@/hooks/useCouple";
import { useRelationship } from "@/hooks/useRelationship";
import {
  getMonthsaryDetails,
  getOrdinal,
} from "@/features/monthsary/monthsary-utils";
import {
  partnerAuthorOf,
  resolveChapterLetter,
  slotToAuthor,
  useMonthsaryLetters,
  useSaveMonthsaryLetter,
} from "@/features/monthsary/useMonthsaryLetters";
import { isDecemberChapter } from "@/lib/seasonal-utils";
import { SnowCap } from "@/components/christmas/SnowCap";
import {
  CandyCaneIcon,
  GoldenJingleBells,
} from "@/components/christmas/ChristmasStickers";
import { FieldWrap, FormStack, Input, Select } from "./form-ui";

export function MonthsaryComposerSheet({ relationshipId }: { relationshipId: string }) {
  const { closeSheet, monthsaryComposerChapter } = useAppStore();
  const { me, partner, slot } = useCoupleNames();
  const { data: rel } = useRelationship();
  const startISO = rel?.anniversary || "2026-06-19";

  const viewerAuthor = slotToAuthor(slot);
  const recipientAuthor = partnerAuthorOf(viewerAuthor);

  const currentDetails = useMemo(() => getMonthsaryDetails(null, startISO), [startISO]);
  const maxSelectableChapter = currentDetails.currentMaxMonth + 1;

  const [chapter, setChapter] = useState<number>(
    () => monthsaryComposerChapter ?? currentDetails.currentMaxMonth,
  );
  const [greeting, setGreeting] = useState(`Dearest ${partner},`);
  const [letterBody, setLetterBody] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [memoryCaption, setMemoryCaption] = useState("");
  const [showCaptions, setShowCaptions] = useState(false);
  const [previewMode, setPreviewMode] = useState(false);

  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const { data: letters = [], isLoading } = useMonthsaryLetters(relationshipId);
  const saveLetter = useSaveMonthsaryLetter(relationshipId);

  useEffect(() => {
    if (typeof monthsaryComposerChapter === "number" && monthsaryComposerChapter >= 1) {
      setChapter(monthsaryComposerChapter);
    }
  }, [monthsaryComposerChapter]);

  const chapterDetails = useMemo(
    () => getMonthsaryDetails(chapter, startISO),
    [chapter, startISO],
  );
  const isChristmasChapter = isDecemberChapter(chapter, startISO);

  const existingEntry = useMemo(
    () =>
      resolveChapterLetter({
        letters,
        chapterNumber: chapter,
        author: viewerAuthor,
        viewerAuthor,
        recipientName: partner,
      }),
    [letters, chapter, viewerAuthor, partner],
  );

  // Sync form fields whenever chapter or loaded letters change.
  useEffect(() => {
    if (existingEntry) {
      setGreeting(existingEntry.greeting || `Dearest ${partner},`);
      setLetterBody(existingEntry.letter_body);
      setSubtitle(existingEntry.subtitle ?? "");
      setMemoryCaption(existingEntry.memory_caption ?? "");
      setShowCaptions(Boolean(existingEntry.subtitle || existingEntry.memory_caption));
    } else {
      setGreeting(`Dearest ${partner},`);
      setLetterBody("");
      setSubtitle("");
      setMemoryCaption("");
      setShowCaptions(false);
    }
  }, [existingEntry, partner, chapter]);

  // Auto-expand textarea height cleanly as the user writes.
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.max(150, Math.min(el.scrollHeight, 340))}px`;
  }, [letterBody, previewMode]);

  const trimmedBody = letterBody.trim();
  const wordCount = trimmedBody ? trimmedBody.split(/\s+/).length : 0;
  const charCount = letterBody.length;

  const chapterOptions = useMemo(() => {
    const list: { num: number; label: string }[] = [];
    for (let n = 1; n <= maxSelectableChapter; n++) {
      const info = getMonthsaryDetails(n, startISO);
      const upcomingTag = n > currentDetails.currentMaxMonth ? " (Upcoming)" : "";
      list.push({
        num: n,
        label: `${getOrdinal(n)} Monthsary · ${info.milestoneShortDate}${upcomingTag}`,
      });
    }
    return list;
  }, [maxSelectableChapter, startISO, currentDetails.currentMaxMonth]);

  const statusLabel = !existingEntry
    ? "Not written yet"
    : existingEntry.source === "fallback"
      ? "Saved default"
      : existingEntry.is_published
        ? `Sealed for ${partner}`
        : "Private draft";

  const handleSave = (publish: boolean) => {
    if (!trimmedBody) {
      toast.error("Write a few words before saving your letter.");
      return;
    }

    saveLetter.mutate(
      {
        chapter_number: chapter,
        author: viewerAuthor,
        recipient: recipientAuthor,
        greeting: greeting.trim() || `Dearest ${partner},`,
        letter_body: trimmedBody,
        subtitle: subtitle.trim() || null,
        memory_caption: memoryCaption.trim() || null,
        is_published: publish,
      },
      {
        onSuccess: () => {
          toast.success(
            publish
              ? `Sealed and sent to ${partner}'s ${chapterDetails.ordinal} monthsary story.`
              : `Saved as a private draft for ${chapterDetails.ordinal} monthsary.`,
          );
          closeSheet();
        },
        onError: (err: unknown) => {
          const msg = err instanceof Error ? err.message : "Could not save your letter. Try again.";
          toast.error(msg);
        },
      },
    );
  };

  return (
    <FormStack>
      {/* Top row: status + Live Preview toggle */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-[13px] text-sn-muted">
          <span
            className={`inline-block h-2 w-2 rounded-full ${
              existingEntry?.is_published
                ? "bg-[#3a9c7a]"
                : existingEntry
                  ? "bg-[#d6a85a]"
                  : "bg-[#b4bddb]"
            }`}
          />
          <span>{isLoading ? "Checking saved letter..." : statusLabel}</span>
        </div>
        <button
          type="button"
          onClick={() => setPreviewMode((v) => !v)}
          className={`sn-pill h-9 px-3.5 text-[13px] ${previewMode ? "sn-active" : ""}`}
        >
          {previewMode ? (
            <>
              <Pencil size={14} strokeWidth={1.9} />
              Back to editor
            </>
          ) : (
            <>
              <Eye size={14} strokeWidth={1.9} />
              Preview slide
            </>
          )}
        </button>
      </div>

      {/* Chapter selector */}
      <FieldWrap label="Monthsary chapter">
        <Select
          value={String(chapter)}
          onChange={(e) => setChapter(Number(e.target.value))}
          aria-label="Monthsary chapter"
          className="normal-case"
        >
          {chapterOptions.map((opt) => (
            <option key={opt.num} value={opt.num}>
              {opt.label}
            </option>
          ))}
        </Select>
      </FieldWrap>

      {previewMode ? (
        /* Live Slide 5 Keepsake Preview */
        <div className="space-y-4 pt-1">
          <div className="text-center">
            <div className="font-serif text-[26px] font-semibold leading-tight text-sn-navy">
              Happy {chapterDetails.ordinal} monthsary, {partner}
            </div>
            <div className="sn-hand mt-1 text-[20px] text-sn-ink">
              {subtitle.trim() ||
                `${chapterDetails.monthWord} ${chapter === 1 ? "month" : "months"} of us`}
            </div>
            <div className="mt-1 text-[13px] text-sn-muted">
              {chapterDetails.ordinal} monthsary · {chapterDetails.milestoneLongDate}
            </div>
          </div>

          <div
            className={`sn-card relative mt-5 w-full rotate-[-0.5deg] overflow-visible p-6 pt-7 text-left ${
              isChristmasChapter
                ? "shadow-[0_18px_40px_-18px_rgba(246,211,139,0.55),var(--shadow-panel)]"
                : ""
            }`}
          >
            {isChristmasChapter && <SnowCap variant="wide" />}
            {isChristmasChapter && (
              <>
                <GoldenJingleBells className="pointer-events-none absolute -top-7 left-3 z-20 h-11 w-13" />
                <CandyCaneIcon className="pointer-events-none absolute -top-6 right-3 z-20 h-12 w-10 rotate-[12deg]" />
              </>
            )}
            <p className="font-serif text-[20px] font-semibold text-sn-navy">
              {greeting.trim() || `Dearest ${partner},`}
            </p>
            <p className="mt-2 whitespace-pre-wrap text-[15px] leading-relaxed text-sn-ink">
              {trimmedBody || `Your ${chapterDetails.ordinal} monthsary letter for ${partner} will appear right here.`}
            </p>
            <p className="sn-hand mt-3 text-right text-[22px] text-sn-navy">
              Forever yours, {me}
            </p>
          </div>

          {memoryCaption.trim() && (
            <div className="rounded-[16px] border border-white/80 bg-white/55 px-4 py-3 text-center">
              <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-sn-muted">
                Memories slide caption
              </div>
              <p className="sn-hand mt-1 text-[19px] leading-snug text-sn-ink">
                {memoryCaption.trim()}
              </p>
            </div>
          )}
        </div>
      ) : (
        /* Distraction-free Editorial Composer */
        <>
          <FieldWrap label="Greeting">
            <Input
              value={greeting}
              onChange={(e) => setGreeting(e.target.value)}
              placeholder={`Dearest ${partner},`}
              maxLength={120}
            />
          </FieldWrap>

          <div>
            <div className="mb-2 flex items-baseline justify-between gap-2">
              <label htmlFor="monthsary-letter-body" className="text-[13px] font-semibold text-sn-ink">
                Your letter for {partner}
              </label>
              <span className="text-[12px] text-sn-muted tabular-nums">
                {wordCount} {wordCount === 1 ? "word" : "words"} · {charCount}/4000
              </span>
            </div>
            <textarea
              id="monthsary-letter-body"
              ref={textareaRef}
              value={letterBody}
              onChange={(e) => setLetterBody(e.target.value)}
              placeholder={`Write what you want ${partner} to read on your ${chapterDetails.ordinal} monthsary...`}
              maxLength={4000}
              rows={6}
              className="w-full resize-none rounded-[18px] border border-[#e1e4f5] bg-white/90 px-4 py-3.5 font-serif text-[16px] leading-relaxed text-sn-navy outline-none transition-colors placeholder:font-sans placeholder:text-[14.5px] placeholder:text-sn-faint focus:border-sn-periwinkle focus:bg-white focus:ring-4 focus:ring-[#8faaf0]/15"
            />
          </div>

          {/* Collapsible Optional Story Captions */}
          <div className="rounded-[18px] border border-white/85 bg-white/50 p-3.5">
            <button
              type="button"
              onClick={() => setShowCaptions((v) => !v)}
              aria-expanded={showCaptions}
              className="flex w-full items-center justify-between text-left text-[13.5px] font-semibold text-sn-ink"
            >
              <span>Customize story captions (optional)</span>
              {showCaptions ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>

            {showCaptions && (
              <div className="mt-3.5 space-y-3.5 border-t border-[#e5e8f7] pt-3.5">
                <FieldWrap label="Cover subtitle (Slide 1)">
                  <Input
                    value={subtitle}
                    onChange={(e) => setSubtitle(e.target.value)}
                    placeholder={`${chapterDetails.monthWord} ${chapter === 1 ? "month" : "months"} of us`}
                    maxLength={120}
                  />
                </FieldWrap>
                <FieldWrap label="Memories caption (Slide 3)">
                  <Input
                    value={memoryCaption}
                    onChange={(e) => setMemoryCaption(e.target.value)}
                    placeholder="Every date, every quiet moment, kept here together."
                    maxLength={240}
                  />
                </FieldWrap>
              </div>
            )}
          </div>
        </>
      )}

      {/* Save Draft & Seal/Publish Actions */}
      <div className="space-y-2.5 pt-1">
        <button
          type="button"
          disabled={saveLetter.isPending || !trimmedBody}
          onClick={() => handleSave(true)}
          className="sn-pill sn-active h-12 w-full text-[15px] disabled:opacity-50"
        >
          <Send size={16} strokeWidth={1.9} />
          {saveLetter.isPending ? "Saving..." : `Seal & Send to ${partner}'s Story`}
        </button>

        <button
          type="button"
          disabled={saveLetter.isPending || !trimmedBody}
          onClick={() => handleSave(false)}
          className="sn-pill h-11 w-full text-[14px] disabled:opacity-50"
        >
          <Lock size={15} strokeWidth={1.9} />
          Save as Draft (private to you)
        </button>
      </div>
    </FormStack>
  );
}
