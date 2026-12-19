import React, { useState, useEffect, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAppStore } from "@/features/app/store";
import { useCoupleNames } from "@/hooks/useCouple";
import { useRelationship } from "@/hooks/useRelationship";
import { X, RotateCcw, ChevronLeft, ChevronRight, PenLine, Lock } from "lucide-react";
import { format } from "date-fns";
import { getMonthsaryDetails } from "./monthsary-utils";
import {
  partnerAuthorOf,
  resolveChapterLetter,
  slotToAuthor,
  useMonthsaryLetters,
} from "./useMonthsaryLetters";
import { isDecemberChapter } from "@/lib/seasonal-utils";
import { ChristmasSnowCanvas } from "@/components/christmas/ChristmasSnowCanvas";
import { ChristmasLightsBar } from "@/components/christmas/ChristmasLightsBar";
import { SnowCap } from "@/components/christmas/SnowCap";
import {
  CandyCaneIcon,
  ChristmasBauble,
  ChristmasStockingIcon,
  EditorialSantaHat,
  GingerbreadCookie,
  GoldenJingleBells,
  HolidayWashiTape,
  MinimalistSnowman,
} from "@/components/christmas/ChristmasStickers";
import { SnowflakeCatPlay } from "@/components/christmas/SnowflakeCatPlay";

type Pet = {
  id: string;
  name: string;
  species: string;
  photos: string[];
  created_at: string;
};

type Memory = {
  id: string;
  title: string;
  cover_url: string | null;
  memory_date: string | null;
  description: string | null;
  category?: string | null;
  tags?: string[] | null;
};

type StickerItem = {
  id: string;
  image_url: string;
};

type NoteItem = {
  id: string;
  body: string;
  image_url: string | null;
};

const TOTAL_SLIDES = 6;
const SLIDE_DURATION_MS = 7500;

const STICKER_SOURCES = [
  "/stickers/sticker_0_dbf609.png",
  "/stickers/sticker_1_25567c.png",
  "/couple-sticker.webp",
  "/stickers/sticker_3_311950.png",
  "/stickers/sticker_4_8591e5.png",
  "/stickers/sticker_5_6523c4.png",
  "/stickers/sticker_6_b7873e.png",
  "/stickers/sticker_7_b6c6c2.png",
  "/stickers/sticker_8_5c6d55.png",
];

const PRELOADED_STICKER_IMAGES: HTMLImageElement[] =
  typeof window !== "undefined"
    ? STICKER_SOURCES.map((src) => {
        const img = new Image();
        img.src = src;
        return img;
      })
    : [];

if (typeof window !== "undefined") {
  const coupleImg = new Image();
  coupleImg.src = "/couple-sticker.webp";
}

const sentenceVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.04,
    },
  },
};

const letterVariants = {
  hidden: { opacity: 0, y: 14, scale: 0.85 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring" as const,
      damping: 12,
      stiffness: 160,
    },
  },
};

function AmbientBlobs() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      <motion.div
        animate={{
          x: [0, 20, 0],
          y: [0, -15, 0],
          scale: [1, 1.08, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-white/50 blur-3xl"
      />
      <motion.div
        animate={{
          x: [0, -25, 0],
          y: [0, 20, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-[#c9d6fb]/60 blur-3xl"
      />
      <motion.div
        animate={{
          scale: [1, 1.06, 1],
          opacity: [0.35, 0.55, 0.35],
        }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/3 right-1/4 h-72 w-72 rounded-full bg-[#e4eafc]/50 blur-2xl"
      />
    </div>
  );
}

function BackgroundSparkles() {
  const sparkles = [
    { top: "12%", left: "15%", delay: 0.5, scale: 0.6 },
    { top: "25%", left: "80%", delay: 1.2, scale: 0.8 },
    { top: "15%", left: "60%", delay: 0.2, scale: 0.5 },
    { top: "45%", left: "10%", delay: 1.8, scale: 0.7 },
    { top: "60%", left: "85%", delay: 0.9, scale: 0.6 },
    { top: "75%", left: "20%", delay: 1.4, scale: 0.5 },
    { top: "80%", left: "70%", delay: 0.3, scale: 0.8 },
    { top: "35%", left: "90%", delay: 2.1, scale: 0.4 },
    { top: "50%", left: "40%", delay: 0.7, scale: 0.6 },
    { top: "90%", left: "30%", delay: 1.5, scale: 0.7 },
  ];
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {sparkles.map((s, idx) => (
        <motion.svg
          key={idx}
          animate={{
            opacity: [0.15, 0.6, 0.15],
            scale: [s.scale * 0.8, s.scale * 1.2, s.scale * 0.8],
          }}
          transition={{
            duration: 4 + Math.random() * 3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: s.delay,
          }}
          style={{ top: s.top, left: s.left }}
          className="absolute w-4 h-4 text-white drop-shadow-[0_0_6px_rgba(255,255,255,0.9)]"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 0l3 9 9 3-9 3-3 9-3-9-9-3 9-3z" />
        </motion.svg>
      ))}
    </div>
  );
}

export function MonthsaryWrapped({ relationshipId }: { relationshipId: string }) {
  const { isMonthsaryOpen, monthsaryMonthOverride, closeMonthsary, openMonthsaryComposer } =
    useAppStore();
  const couple = useCoupleNames();
  const nameA = couple.slot === "a" ? couple.me : couple.partner;
  const nameB = couple.slot === "a" ? couple.partner : couple.me;
  const viewerAuthor = slotToAuthor(couple.slot);
  const partnerAuthor = partnerAuthorOf(viewerAuthor);
  const { data: rel } = useRelationship();
  const startISO = rel?.anniversary || "2026-06-19";
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [selectedChapter, setSelectedChapter] = useState<number | null>(null);
  const [perspective, setPerspective] = useState<"for-me" | "from-me">("for-me");

  useEffect(() => {
    if (isMonthsaryOpen) {
      setSelectedChapter(monthsaryMonthOverride ?? null);
      setCurrentSlide(0);
      setPerspective("for-me");
    }
  }, [isMonthsaryOpen, monthsaryMonthOverride]);

  const { data: monthsaryLetters = [] } = useMonthsaryLetters(relationshipId);

  const details = useMemo(
    () => getMonthsaryDetails(selectedChapter ?? monthsaryMonthOverride, startISO),
    [selectedChapter, monthsaryMonthOverride, startISO],
  );
  const {
    activeMonth,
    currentMaxMonth,
    ordinal,
    monthWord,
    monthWordCap,
    startFormatted: startLabel,
    milestoneShortDate,
    milestoneLongDate,
    milestoneDateISO,
    daysTogether,
  } = details;
  const isChristmasChapter = isDecemberChapter(activeMonth, startISO);

  // Two-way perspective resolution:
  // "for-me"  -> letter written by partnerAuthor for viewerAuthor (default)
  // "from-me" -> preview of letter written by viewerAuthor for partnerAuthor
  const storyAuthor = perspective === "for-me" ? partnerAuthor : viewerAuthor;
  const storyAuthorName = perspective === "for-me" ? couple.partner : couple.me;
  const storyRecipientName = perspective === "for-me" ? couple.me : couple.partner;

  const activeLetter = useMemo(
    () =>
      resolveChapterLetter({
        letters: monthsaryLetters,
        chapterNumber: activeMonth,
        author: storyAuthor,
        viewerAuthor,
        recipientName: storyRecipientName,
      }),
    [monthsaryLetters, activeMonth, storyAuthor, viewerAuthor, storyRecipientName],
  );

  const myOwnLetterForChapter = useMemo(
    () =>
      resolveChapterLetter({
        letters: monthsaryLetters,
        chapterNumber: activeMonth,
        author: viewerAuthor,
        viewerAuthor,
        recipientName: couple.partner,
      }),
    [monthsaryLetters, activeMonth, viewerAuthor, couple.partner],
  );

  const partnerPossessive = partnerAuthor === "aya" ? "her" : "his";

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const pressStartRef = useRef<number | null>(null);
  const [reducedMotion] = useState(
    () => typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,
  );

  // Fetch real data for Sean and Aya
  const { data: stats } = useQuery({
    queryKey: ["wrapped-stats", relationshipId],
    enabled: isMonthsaryOpen,
    queryFn: async () => {
      const db = supabase as any;
      const [notesRes, stickersRes, petsRes, memoriesRes, hugsRes, albumPagesRes] =
        await Promise.all([
          supabase
            .from("notes")
            .select("id,body,image_url,created_at")
            .eq("relationship_id", relationshipId)
            .order("created_at", { ascending: false }),
          supabase
            .from("stickers")
            .select("id,image_url,created_at")
            .eq("relationship_id", relationshipId)
            .order("created_at", { ascending: false }),
          supabase
            .from("pets")
            .select("id,name,species,photos,created_at")
            .eq("relationship_id", relationshipId)
            .order("created_at", { ascending: true }),
          supabase
            .from("memories")
            .select("id,title,cover_url,memory_date,description,category,tags")
            .eq("relationship_id", relationshipId)
            .order("memory_date", { ascending: false }),
          supabase
            .from("hugs")
            .select("id", { count: "exact", head: true })
            .eq("relationship_id", relationshipId),
          db
            .from("album_pages")
            .select("id,name,created_at,album_items(id,image_url,item_type,created_at)")
            .eq("relationship_id", relationshipId)
            .order("created_at", { ascending: false }),
        ]);

      // Extract saved Photo Booth strips from the Album book
      const boothMemories: Memory[] = [];
      for (const page of (albumPagesRes?.data as any[]) || []) {
        const pageName = String(page.name || "");
        const items = Array.isArray(page.album_items) ? page.album_items : [];
        const pic = items.find(
          (it: any) =>
            it?.image_url &&
            (pageName.toLowerCase().includes("booth") ||
              String(it.image_url).toLowerCase().includes("booth-")),
        );
        if (pic?.image_url) {
          const dateISO = String(pic.created_at || page.created_at || "2026-11-17").slice(0, 10);
          boothMemories.push({
            id: `booth-${pic.id || page.id}`,
            title: pageName || "Photo booth",
            cover_url: pic.image_url,
            memory_date: dateISO,
            description: "Taken in our photo booth.",
            category: "photobooth",
            tags: ["photobooth"],
          });
        }
      }

      return {
        notes: (notesRes.data as NoteItem[]) || [],
        stickers: (stickersRes.data as StickerItem[]) || [],
        pets: (petsRes.data as Pet[]) || [],
        memories: (memoriesRes.data as Memory[]) || [],
        boothMemories,
        hugsCount: hugsRes.count ?? 0,
      };
    },
  });

  // Curated memories for Slide 2: only Monthsary memories + Photo Booth (Nov 17), excluding birthday & Day 1 ni Sj
  const realMemories = useMemo(() => {
    const all = stats?.memories ?? [];
    const boothFromAlbum = stats?.boothMemories ?? [];

    const isExcluded = (m: Memory) => {
      const t = (m.title || "").toLowerCase();
      return (
        m.tags?.includes("wrapped") ||
        m.category === "wrapped" ||
        t.includes("monthsary wrapped") ||
        /\b(bday|b-day|birthday)\b/i.test(t) ||
        /\bday\s*1\b/i.test(t)
      );
    };

    const isMonthsaryOrBooth = (m: Memory) => {
      const t = (m.title || "").toLowerCase();
      const d = m.memory_date || "";
      return (
        t.includes("monthsary") ||
        t.includes("booth") ||
        m.category === "photobooth" ||
        m.tags?.includes("photobooth") ||
        d.endsWith("-19") ||
        d.endsWith("-11-17")
      );
    };

    const filteredMemories = all.filter((m) => !isExcluded(m) && isMonthsaryOrBooth(m));
    const upToChapter = filteredMemories.filter(
      (m) => !m.memory_date || m.memory_date <= milestoneDateISO,
    );

    // Prioritize Nov 17 photo booth strip first, then other booth strips up to chapter
    const eligibleBooth = boothFromAlbum
      .filter((b) => !b.memory_date || b.memory_date <= milestoneDateISO)
      .sort((a, b) => {
        const aNov17 = (a.memory_date || "").endsWith("-11-17") || (a.title || "").toLowerCase().includes("nov 17");
        const bNov17 = (b.memory_date || "").endsWith("-11-17") || (b.title || "").toLowerCase().includes("nov 17");
        if (aNov17 && !bNov17) return -1;
        if (!aNov17 && bNov17) return 1;
        return (b.memory_date || "").localeCompare(a.memory_date || "");
      });

    const primaryBooth = eligibleBooth.slice(0, 1);
    const combined = [...primaryBooth, ...upToChapter];
    if (combined.length > 0) return combined;

    // Fallback to any non-excluded memories if none matched strictly
    return all.filter((m) => !isExcluded(m));
  }, [stats?.memories, stats?.boothMemories, milestoneDateISO]);

  // Featured text note from Love Wall
  const featuredNote = useMemo(() => {
    const list = (stats?.notes ?? []).filter(
      (n) => n.body && n.body.trim() !== "" && n.body !== "(photo)",
    );
    return list[0] ?? null;
  }, [stats?.notes]);

  // Dynamic caption for memories slide
  const memoriesCaption = useMemo(() => {
    if (activeMonth === 3) {
      return "From our 1st and 2nd monthsary to every milestone along the way, thank you for always making me smile.";
    }
    const hasBooth = realMemories.some(
      (m) => m.category === "photobooth" || (m.title || "").toLowerCase().includes("booth"),
    );
    if (hasBooth) {
      return `From our monthsaries to our photo booth strip together, thank you for every memory across ${monthWord} ${activeMonth === 1 ? "month" : "months"} of us.`;
    }
    return `Every monthsary and snapshot we've kept across ${monthWord} ${activeMonth === 1 ? "month" : "months"} together, thank you for always making me smile.`;
  }, [activeMonth, realMemories, monthWord]);

  // Ensure all 9 stickers are always available and rendered on the board
  const displayStickers = useMemo(() => {
    const list = stats?.stickers && stats.stickers.length > 0 ? stats.stickers : [];
    if (list.length >= 9) return list;

    const set = new Set(list.map((s) => s.image_url));
    const filler = STICKER_SOURCES.filter((src) => !set.has(src)).map((src, i) => ({
      id: `fallback-stk-${i}`,
      image_url: src,
    }));
    return [...list, ...filler].slice(0, 9);
  }, [stats?.stickers]);

  // Lily Popper physics on canvas
  const cancelLilyPoppers = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  };

  const fireLilyPoppers = () => {
    cancelLilyPoppers();
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      rotation: number;
      rotationSpeed: number;
      scale: number;
      opacity: number;
      imgIdx: number;
      delay: number;
    }[] = [];

    // Left popper (40 lilies)
    for (let i = 0; i < 40; i++) {
      particles.push({
        x: -5 + Math.random() * 12,
        y: 100,
        vx: 0.4 + Math.random() * 1.1,
        vy: -1.8 - Math.random() * 1.5,
        rotation: Math.random() * 360,
        rotationSpeed: -2.5 + Math.random() * 5,
        scale: 0.45 + Math.random() * 0.4,
        opacity: 1,
        imgIdx: Math.floor(Math.random() * PRELOADED_STICKER_IMAGES.length),
        delay: Math.random() * 85,
      });
    }

    // Right popper (40 lilies)
    for (let i = 0; i < 40; i++) {
      particles.push({
        x: 93 + Math.random() * 12,
        y: 100,
        vx: -0.4 - Math.random() * 1.1,
        vy: -1.8 - Math.random() * 1.5,
        rotation: Math.random() * 360,
        rotationSpeed: -2.5 + Math.random() * 5,
        scale: 0.45 + Math.random() * 0.4,
        opacity: 1,
        imgIdx: Math.floor(Math.random() * PRELOADED_STICKER_IMAGES.length),
        delay: Math.random() * 85,
      });
    }

    let lastTime = performance.now();

    const update = (time: number) => {
      rafRef.current = null;
      if (!canvas.isConnected) return;
      const dt = (time - lastTime) / 16.666;
      lastTime = time;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let allDead = true;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (p.delay > 0) {
          p.delay -= dt;
          allDead = false;
          continue;
        }

        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 0.022 * dt;

        if (p.vy > 0) {
          p.opacity = Math.max(0, p.opacity - 0.007 * dt);
        }
        if (p.opacity > 0) {
          allDead = false;
        }

        p.rotation += p.rotationSpeed * dt;

        const xPx = (p.x / 100) * canvas.width;
        const yPx = (p.y / 100) * canvas.height;
        const size = 90 * p.scale;

        ctx.save();
        ctx.translate(xPx, yPx);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.globalAlpha = p.opacity;
        const img = PRELOADED_STICKER_IMAGES[p.imgIdx];
        if (img && img.complete) {
          ctx.drawImage(img, -size / 2, -size / 2, size, size);
        }
        ctx.restore();
      }

      if (allDead) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      } else {
        rafRef.current = requestAnimationFrame(update);
      }
    };

    rafRef.current = requestAnimationFrame(update);
  };

  // Fire poppers on initial mount and on slide 0 & 5; stop them when closing.
  // fireLilyPoppers cancels any loop already running before starting a new one.
  useEffect(() => {
    if (!isMonthsaryOpen) {
      cancelLilyPoppers();
      return;
    }
    if (currentSlide === 0 || currentSlide === 5) {
      fireLilyPoppers();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isMonthsaryOpen, currentSlide]);

  // Cancel any running popper loop on unmount
  useEffect(() => cancelLilyPoppers, []);

  // Advance when the current slide's CSS progress bar finishes
  const handleProgressEnd = () => {
    if (currentSlide < TOTAL_SLIDES - 1) {
      setCurrentSlide((s) => Math.min(s + 1, TOTAL_SLIDES - 1));
    }
  };

  const handleNext = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (currentSlide < TOTAL_SLIDES - 1) {
      setCurrentSlide((c) => c + 1);
    } else {
      closeMonthsary();
    }
  };

  const handlePrev = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (currentSlide > 0) {
      setCurrentSlide((c) => c - 1);
    }
  };

  const startHold = () => {
    pressStartRef.current = Date.now();
    setIsPaused(true);
  };

  const endHold = () => {
    setIsPaused(false);
  };

  const handleContainerTap = (e: React.MouseEvent<HTMLDivElement>) => {
    // A long press was a hold-to-pause, not a tap: don't change slides on release
    const pressedAt = pressStartRef.current;
    pressStartRef.current = null;
    if (pressedAt !== null && Date.now() - pressedAt > 250) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const width = rect.width;

    // Left 30% goes back, right 70% goes forward
    if (x < width * 0.3) {
      handlePrev();
    } else {
      handleNext();
    }
  };

  const handleRestart = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (currentSlide === 0) {
      fireLilyPoppers();
    } else {
      // The slide-change effect fires the poppers for slide 0
      setCurrentSlide(0);
    }
  };

  // Keyboard: arrows change slides, Escape closes
  const closeRef = useRef(closeMonthsary);
  closeRef.current = closeMonthsary;
  useEffect(() => {
    if (!isMonthsaryOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeRef.current();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        setCurrentSlide((s) => Math.min(s + 1, TOTAL_SLIDES - 1));
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        setCurrentSlide((s) => Math.max(s - 1, 0));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isMonthsaryOpen]);

  if (!isMonthsaryOpen) return null;

  const pets = stats?.pets ?? [];
  const petNames =
    pets.length === 0
      ? ""
      : pets.length === 1
        ? pets[0].name
        : `${pets.slice(0, -1).map((p) => p.name).join(", ")} and ${pets[pets.length - 1].name}`;
  const slideMotion = {
    initial: { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -10 },
    transition: { duration: 0.38, ease: [0.2, 0, 0, 1] as const },
  };
  const title = "font-serif text-[34px] font-semibold leading-[1.1] text-sn-navy sm:text-[44px]";

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${ordinal} monthsary story`}
        className="fixed inset-0 z-50 flex select-none flex-col justify-between overflow-hidden"
        style={{ background: "var(--gradient-sky)" }}
        onPointerDown={startHold}
        onPointerUp={endHold}
        onPointerCancel={endHold}
        onPointerLeave={endHold}
        onClick={handleContainerTap}
      >
        {/* Progress keyframes. The class beats the global reduced-motion rule
            (animation-duration: 0.01ms) so slides keep their real duration. */}
        <style>{`
          @keyframes sn-wrapped-progress { from { width: 0%; } to { width: 100%; } }
          .sn-wrapped-progress {
            animation-name: sn-wrapped-progress;
            animation-timing-function: linear;
            animation-fill-mode: forwards;
            animation-duration: ${SLIDE_DURATION_MS}ms !important;
            animation-iteration-count: 1 !important;
          }
        `}</style>
        {!reducedMotion && (
          <canvas
            ref={canvasRef}
            className="pointer-events-none absolute inset-0 z-[16]"
            style={{ width: "100%", height: "100%" }}
          />
        )}
        <AmbientBlobs />
        <BackgroundSparkles />
        <ChristmasSnowCanvas active={isChristmasChapter} variant="wrapped" />

        {/* Draping warm fairy lights on Slide 0 & Slide 5 for Christmas Edition */}
        {isChristmasChapter && (currentSlide === 0 || currentSlide === 5) && (
          <div className="pointer-events-none absolute inset-x-0 top-[74px] z-[25] mx-auto max-w-[760px] px-2 sm:top-[76px]">
            <ChristmasLightsBar />
          </div>
        )}

        {/* Progress + close */}
        <div className="relative z-40 mx-auto flex w-full max-w-[720px] flex-col gap-3 px-5 pt-[max(1rem,env(safe-area-inset-top))]">
          <div className="flex w-full items-center gap-1.5">
            {Array.from({ length: TOTAL_SLIDES }).map((_, idx) => {
              const bar = "h-full rounded-full bg-[linear-gradient(90deg,#a9c0f6,#7f9fe9)]";
              return (
                <div key={idx} className="h-[5px] flex-1 overflow-hidden rounded-full bg-white/55">
                  {idx === currentSlide ? (
                    <div
                      // keyed by slide so the animation restarts whenever the slide changes
                      key={`progress-${currentSlide}`}
                      className={`${bar} sn-wrapped-progress`}
                      style={{ width: 0, animationPlayState: isPaused ? "paused" : "running" }}
                      onAnimationEnd={handleProgressEnd}
                    />
                  ) : (
                    <div className={bar} style={{ width: idx < currentSlide ? "100%" : "0%" }} />
                  )}
                </div>
              );
            })}
          </div>
          <div className="flex items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2 min-w-0" onClick={(e) => e.stopPropagation()}>
              <span className="sn-label whitespace-nowrap">
                {ordinal} monthsary
                <span className="hidden sm:inline"> · {milestoneShortDate}</span>
              </span>
              {currentMaxMonth > 1 && (
                <div className="inline-flex items-center gap-0.5 rounded-full border border-white/75 bg-white/55 px-1.5 py-0.5 text-[11px] font-semibold text-sn-navy backdrop-blur-sm">
                  <button
                    type="button"
                    disabled={activeMonth <= 1}
                    onClick={() => {
                      setSelectedChapter(Math.max(1, activeMonth - 1));
                      setCurrentSlide(0);
                    }}
                    aria-label="Previous monthsary chapter"
                    className="p-0.5 text-sn-navy/70 transition hover:text-sn-navy disabled:opacity-30"
                  >
                    <ChevronLeft size={13} strokeWidth={2} />
                  </button>
                  <span className="px-1 tabular-nums">{ordinal}</span>
                  <button
                    type="button"
                    disabled={activeMonth >= currentMaxMonth}
                    onClick={() => {
                      setSelectedChapter(Math.min(currentMaxMonth, activeMonth + 1));
                      setCurrentSlide(0);
                    }}
                    aria-label="Next monthsary chapter"
                    className="p-0.5 text-sn-navy/70 transition hover:text-sn-navy disabled:opacity-30"
                  >
                    <ChevronRight size={13} strokeWidth={2} />
                  </button>
                </div>
              )}
              {/* Subtle two-way perspective switcher: For me / From me */}
              <div
                role="tablist"
                aria-label="Story perspective"
                className="inline-flex items-center rounded-full border border-white/75 bg-white/55 p-0.5 text-[11px] font-semibold text-sn-navy backdrop-blur-sm"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={perspective === "for-me"}
                  onClick={() => setPerspective("for-me")}
                  className={`rounded-full px-2 py-0.5 transition ${
                    perspective === "for-me"
                      ? "bg-white text-sn-navy shadow-2xs"
                      : "text-sn-navy/65 hover:text-sn-navy"
                  }`}
                >
                  For me
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={perspective === "from-me"}
                  onClick={() => setPerspective("from-me")}
                  className={`rounded-full px-2 py-0.5 transition ${
                    perspective === "from-me"
                      ? "bg-white text-sn-navy shadow-2xs"
                      : "text-sn-navy/65 hover:text-sn-navy"
                  }`}
                >
                  From me
                </button>
              </div>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                closeMonthsary();
              }}
              aria-label="Close"
              className="sn-pill sn-icon-btn h-10 w-10 shrink-0"
            >
              <X size={17} strokeWidth={2} />
            </button>
          </div>
        </div>

        {/* Slides */}
        <div className="relative z-20 mx-auto flex min-h-0 w-full max-w-[560px] flex-1 flex-col items-center justify-center px-6 text-center">
          <AnimatePresence mode="wait">
            {currentSlide === 0 && (
              <motion.div key={`s0-${activeMonth}-${perspective}`} {...slideMotion} className="flex w-full flex-col items-center">
                {isChristmasChapter && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15, duration: 0.4 }}
                    className="relative mb-3 inline-flex items-center gap-2 overflow-visible rounded-full border border-white/85 bg-white/75 px-4 py-1.5 text-[12px] font-semibold tracking-[0.04em] text-[#246340] shadow-xs backdrop-blur-sm"
                  >
                    <SnowCap variant="pill" />
                    <CandyCaneIcon className="h-6 w-5 shrink-0" />
                    <span>Christmas Edition · {milestoneShortDate}</span>
                  </motion.div>
                )}
                <motion.h1
                  variants={sentenceVariants}
                  initial="hidden"
                  animate="visible"
                  className={`${title} flex flex-wrap justify-center`}
                >
                  {`Happy ${ordinal} monthsary, ${storyRecipientName}`.split(" ").map((word, wi) => (
                    <span key={wi} className="mr-2.5 inline-block whitespace-nowrap">
                      {Array.from(word).map((ch, ci) => (
                        <motion.span key={ci} variants={letterVariants} className="inline-block">
                          {ch}
                        </motion.span>
                      ))}
                    </span>
                  ))}
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.5 }}
                  className="sn-hand mt-2 text-[22px] text-sn-ink"
                >
                  {activeLetter?.subtitle ||
                    `${monthWord} ${activeMonth === 1 ? "month" : "months"} of us`}
                </motion.p>
                <motion.div
                  initial={{ scale: 0.85, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.3, type: "spring", stiffness: 95 }}
                  className="relative my-8 flex items-center justify-center"
                >
                  <motion.div
                    animate={{ scale: [1, 1.12, 1], opacity: [0.45, 0.7, 0.45] }}
                    transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.95)_0%,rgba(201,214,251,0.5)_60%,transparent_100%)] blur-lg"
                  />
                  <motion.img
                    animate={{ y: [0, -9, 0] }}
                    transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                    src="/couple-sticker.webp"
                    alt={`${nameA} and ${nameB}`}
                    className="relative h-60 w-60 object-contain drop-shadow-[0_14px_28px_rgba(50,70,150,0.25)] sm:h-72 sm:w-72"
                  />
                  <TwinklingStar top="12%" left="18%" delay={0} duration={2.0} rotate={90} />
                  <TwinklingStar top="16%" right="20%" delay={0.6} duration={1.8} rotate={-90} />
                  <TwinklingStar bottom="18%" left="20%" delay={0.4} duration={2.1} rotate={-90} />
                  <TwinklingStar bottom="12%" right="22%" delay={0.9} duration={1.9} rotate={90} />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className="text-[14px] text-sn-muted"
                >
                  Tap to begin
                </motion.div>
              </motion.div>
            )}

            {currentSlide === 1 && (
              <motion.div key={`s1-${activeMonth}`} {...slideMotion} className="flex w-full flex-col items-center">
                <h2 className={title}>
                  {monthWordCap} {activeMonth === 1 ? "month" : "months"} together
                </h2>
                <div className="mt-8 flex items-baseline gap-3">
                  <span className="font-serif text-[96px] font-bold leading-none tracking-[-0.02em] text-sn-navy tabular-nums sm:text-[120px]">
                    {daysTogether}
                  </span>
                  <span className="font-serif text-[28px] text-sn-ink">days</span>
                </div>
                <div className="mt-1 text-[15px] text-sn-muted">since {startLabel}</div>
                {isChristmasChapter && (
                  <div className="mt-5 flex items-center justify-center gap-3">
                    <CandyCaneIcon className="h-10 w-9 rotate-[-8deg]" />
                    <ChristmasBauble color="red" className="h-9 w-8" />
                  </div>
                )}
                <div className={`${isChristmasChapter ? "mt-5 gap-5" : "mt-10 gap-14"} flex items-start justify-center`}>
                  <div
                    className={
                      isChristmasChapter
                        ? "sn-card relative min-w-[132px] overflow-visible px-5 pb-4 pt-5"
                        : ""
                    }
                  >
                    {isChristmasChapter && <SnowCap variant="compact" />}
                    <div className="font-serif text-[40px] font-semibold leading-none text-sn-navy tabular-nums">
                      {stats?.hugsCount ?? 0}
                    </div>
                    <div className="mt-2 text-[14px] text-sn-ink">hugs sent</div>
                  </div>
                  <div
                    className={
                      isChristmasChapter
                        ? "sn-card relative min-w-[132px] overflow-visible px-5 pb-4 pt-5"
                        : ""
                    }
                  >
                    {isChristmasChapter && <SnowCap variant="compact" />}
                    <div className="font-serif text-[40px] font-semibold leading-none text-sn-navy tabular-nums">
                      {stats?.notes.length ?? 0}
                    </div>
                    <div className="mt-2 text-[14px] text-sn-ink">notes on the wall</div>
                  </div>
                </div>
              </motion.div>
            )}

            {currentSlide === 2 && (
              <motion.div key={`s2-${activeMonth}`} {...slideMotion} className="flex w-full flex-col items-center">
                <h2 className={title}>Memories we kept</h2>
                <div className="mt-8 flex w-full flex-wrap items-start justify-center gap-3 sm:gap-4">
                  {realMemories.slice(0, 4).map((m, idx) => {
                    const rot = [-4, 3, -2, 2.5][idx % 4];
                    const isBooth =
                      m.category === "photobooth" ||
                      m.tags?.includes("photobooth") ||
                      (m.title || "").toLowerCase().includes("booth");
                    const dateLabel = m.memory_date
                      ? format(new Date(`${m.memory_date.split("T")[0]}T00:00:00`), "MMM d")
                      : null;
                    return (
                      <motion.figure
                        key={m.id}
                        initial={{ opacity: 0, y: 16, rotate: 0 }}
                        animate={{ opacity: 1, y: 0, rotate: rot }}
                        transition={{ delay: 0.1 * idx, duration: 0.4 }}
                        className="relative w-[42%] max-w-[132px] rounded-[3px] bg-white p-2 pb-3 shadow-[0_16px_30px_-16px_rgba(50,70,150,0.6)] sm:w-[23%]"
                      >
                        {isChristmasChapter && (
                          <HolidayWashiTape className="absolute -top-2 left-1/2 z-10 h-3.5 w-11 -translate-x-1/2 rotate-[-3deg]" />
                        )}
                        <div className="aspect-square w-full overflow-hidden bg-[#eef3fe]">
                          {m.cover_url ? (
                            <img
                              src={m.cover_url}
                              alt={m.title}
                              className={
                                isBooth
                                  ? "h-full w-full object-contain p-0.5"
                                  : "h-full w-full object-cover"
                              }
                            />
                          ) : (
                            <img src="/lily2.webp" alt="" className="h-full w-full object-contain p-3" />
                          )}
                        </div>
                        <figcaption className="mt-2 truncate text-left font-serif text-[13px] font-semibold text-sn-navy">
                          {m.title}
                        </figcaption>
                        {dateLabel && (
                          <div className="text-left text-[11px] text-sn-muted">{dateLabel}</div>
                        )}
                      </motion.figure>
                    );
                  })}
                </div>
                <p className="sn-hand mt-8 max-w-[440px] text-[20px] leading-snug text-sn-ink">
                  {activeLetter?.memory_caption || memoriesCaption}
                </p>
              </motion.div>
            )}

            {currentSlide === 3 && (
              <motion.div key="s3" {...slideMotion} className="flex w-full flex-col items-center">
                <h2 className={title}>Our stickers</h2>
                <div className="mt-1 text-[15px] text-sn-muted">
                  {stats?.stickers.length ?? 0} made together
                </div>
                <div className="relative mt-6 h-64 w-full sm:h-72">
                  {displayStickers.map((s, idx) => {
                    const positions = [
                      { top: "4%", left: "4%", rotate: -10 },
                      { top: "2%", left: "39%", rotate: 8 },
                      { top: "5%", right: "4%", rotate: -12 },
                      { top: "36%", left: "2%", rotate: 10 },
                      { top: "32%", left: "36%", rotate: -4, big: true },
                      { top: "35%", right: "2%", rotate: -8 },
                      { bottom: "4%", left: "6%", rotate: -7 },
                      { bottom: "2%", left: "40%", rotate: 6 },
                      { bottom: "4%", right: "6%", rotate: 11 },
                    ];
                    const pos = positions[idx % positions.length];
                    return (
                      <motion.img
                        key={s.id}
                        src={s.image_url}
                        alt=""
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{
                          scale: pos.big ? 1.15 : 1,
                          opacity: 1,
                          rotate: [pos.rotate - 2, pos.rotate + 2, pos.rotate - 2],
                        }}
                        transition={{
                          delay: 0.05 * idx,
                          opacity: { duration: 0.25 },
                          rotate: { duration: 3 + (idx % 3) * 0.4, repeat: Infinity, ease: "easeInOut" },
                        }}
                        style={{ position: "absolute", top: pos.top, left: pos.left, right: pos.right, bottom: pos.bottom }}
                        className={`${pos.big ? "h-20 w-20 sm:h-24 sm:w-24" : "h-16 w-16 sm:h-20 sm:w-20"} object-contain drop-shadow-[0_6px_12px_rgba(50,70,150,0.25)]`}
                      />
                    );
                  })}
                  {isChristmasChapter && (
                    <>
                      <MinimalistSnowman className="pointer-events-none absolute -bottom-2 left-[16%] h-18 w-16 rotate-[-6deg]" />
                      <GingerbreadCookie className="pointer-events-none absolute -top-2 right-[16%] h-18 w-16 rotate-[8deg]" />
                      <ChristmasStockingIcon className="pointer-events-none absolute -bottom-1 right-[16%] h-16 w-14 rotate-[6deg]" />
                    </>
                  )}
                </div>
                {featuredNote && (
                  <p className="sn-hand mt-4 max-w-[420px] line-clamp-2 text-[19px] leading-snug text-sn-ink">
                    "{featuredNote.body}"
                  </p>
                )}
              </motion.div>
            )}

            {currentSlide === 4 && (
              <motion.div key="s4" {...slideMotion} className="flex w-full flex-col items-center">
                <div className="relative inline-flex items-center">
                  <h2 className={title}>{pets.length ? `Our ${pets.length} cats` : "Our cats"}</h2>
                  {isChristmasChapter && (
                    <EditorialSantaHat className="absolute -right-9 -top-5 h-9 w-12 rotate-[12deg]" />
                  )}
                </div>
                {petNames && <div className="mt-1 text-[15px] text-sn-muted">{petNames}</div>}
                {pets.length > 0 ? (
                  <div className="mt-10 flex flex-wrap items-start justify-center gap-8">
                    {pets.map((pet, idx) => (
                      <motion.div
                        key={pet.id}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.12 * idx }}
                        className="flex flex-col items-center"
                      >
                        <SnowflakeCatPlay
                          active={isChristmasChapter}
                          intervalMs={4600 + idx * 1400}
                        >
                          <div className="h-24 w-24 overflow-hidden rounded-full border-[3px] border-white bg-[#e6ecfc] shadow-[0_12px_24px_-12px_rgba(50,70,150,0.55)]">
                            {pet.photos?.[0] ? (
                              <img src={pet.photos[0]} alt={pet.name} className="h-full w-full object-cover" />
                            ) : (
                              <img src="/art/cat-peek.webp" alt="" className="h-full w-full scale-150 object-contain pt-4" />
                            )}
                          </div>
                        </SnowflakeCatPlay>
                        <span className="mt-2.5 font-serif text-[18px] font-semibold text-sn-navy">{pet.name}</span>
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <SnowflakeCatPlay active={isChristmasChapter} className="mt-8" intervalMs={4400}>
                    <img src="/art/cats-cloud.webp" alt="" className="w-[220px]" />
                  </SnowflakeCatPlay>
                )}
              </motion.div>
            )}

            {currentSlide === 5 && (
              <motion.div key={`s5-${activeMonth}-${perspective}`} {...slideMotion} className="flex w-full flex-col items-center">
                <h2 className={title}>
                  {nameA} &amp; {nameB}
                </h2>
                <div className="mt-1 text-[15px] text-sn-muted">
                  {ordinal} monthsary · {milestoneLongDate}
                </div>
                <div className="mt-7 grid w-full grid-cols-4 gap-2">
                  {[
                    [daysTogether, "days"],
                    [realMemories.length, "memories"],
                    [stats?.stickers.length ?? 0, "stickers"],
                    [pets.length, pets.length === 1 ? "cat" : "cats"],
                  ].map(([n, label]) => (
                    <div key={label as string}>
                      <div className="font-serif text-[30px] font-semibold leading-none text-sn-navy tabular-nums">{n}</div>
                      <div className="mt-1.5 text-[13px] text-sn-ink">{label}</div>
                    </div>
                  ))}
                </div>

                {/* The letter: dynamic two-way keepsake paper card or warm empty state */}
                <div
                  onClick={(e) => e.stopPropagation()}
                  className={`sn-card relative mt-8 w-full rotate-[-0.6deg] overflow-visible p-6 pt-7 text-left ${
                    isChristmasChapter
                      ? "shadow-[0_18px_40px_-18px_rgba(246,211,139,0.55),var(--shadow-panel)]"
                      : ""
                  }`}
                >
                  {isChristmasChapter && <SnowCap variant="wide" />}
                  {isChristmasChapter && (
                    <>
                      <GoldenJingleBells className="pointer-events-none absolute -top-7 left-3 z-20 h-12 w-14" />
                      <CandyCaneIcon className="pointer-events-none absolute -top-6 right-3 z-20 h-14 w-11 rotate-[12deg]" />
                    </>
                  )}

                  {activeLetter ? (
                    <>
                      {perspective === "from-me" && (
                        <div className="mb-2 flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-sn-muted">
                            {!activeLetter.is_published && <Lock size={12} />}
                            {!activeLetter.is_published
                              ? "Private draft (only you can see this)"
                              : `Your sealed letter to ${couple.partner}`}
                          </span>
                          <button
                            type="button"
                            onClick={() => openMonthsaryComposer(activeMonth)}
                            className="sn-pill h-8 px-3 text-[12.5px]"
                          >
                            <PenLine size={13} strokeWidth={1.9} />
                            Edit my letter
                          </button>
                        </div>
                      )}
                      <p className="font-serif text-[20px] font-semibold text-sn-navy">
                        {activeLetter.greeting || `Dearest ${storyRecipientName},`}
                      </p>
                      <p className="mt-2 whitespace-pre-wrap text-[15px] leading-relaxed text-sn-ink">
                        {activeLetter.letter_body}
                      </p>
                      <div className="mt-3 flex items-center justify-between gap-3">
                        {perspective === "for-me" ? (
                          <button
                            type="button"
                            onClick={() => openMonthsaryComposer(activeMonth)}
                            className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-sn-muted transition hover:text-sn-navy"
                          >
                            <PenLine size={13} strokeWidth={1.9} />
                            {myOwnLetterForChapter
                              ? `Edit my letter to ${couple.partner}`
                              : `Write for ${couple.partner}`}
                          </button>
                        ) : (
                          <span />
                        )}
                        <p className="sn-hand text-right text-[22px] text-sn-navy">
                          Forever yours, {storyAuthorName}
                        </p>
                      </div>
                    </>
                  ) : perspective === "for-me" ? (
                    <div className="py-2 text-center">
                      <p className="font-serif text-[21px] font-semibold leading-snug text-sn-navy">
                        {couple.partner} hasn&apos;t sealed {partnerPossessive} {ordinal} monthsary letter for you yet.
                      </p>
                      <p className="mt-2 text-[14.5px] leading-relaxed text-sn-muted">
                        Check back soon. When {couple.partner} seals it, it will appear right here on this page.
                      </p>
                      <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                        {myOwnLetterForChapter && (
                          <button
                            type="button"
                            onClick={() => setPerspective("from-me")}
                            className="sn-pill h-10 px-4 text-[13.5px]"
                          >
                            Preview your letter to {couple.partner}
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => openMonthsaryComposer(activeMonth)}
                          className="sn-pill sn-active h-10 px-4 text-[13.5px]"
                        >
                          <PenLine size={14} strokeWidth={1.9} />
                          {myOwnLetterForChapter
                            ? `Edit your letter to ${couple.partner}`
                            : `Write your letter for ${couple.partner}`}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="py-2 text-center">
                      <p className="font-serif text-[21px] font-semibold leading-snug text-sn-navy">
                        You haven&apos;t written your {ordinal} monthsary letter for {couple.partner} yet.
                      </p>
                      <p className="mt-2 text-[14.5px] leading-relaxed text-sn-muted">
                        Save a private draft anytime, then seal it when you are ready for {couple.partner} to read it.
                      </p>
                      <div className="mt-5 flex justify-center">
                        <button
                          type="button"
                          onClick={() => openMonthsaryComposer(activeMonth)}
                          className="sn-pill sn-active h-10 px-5 text-[14px]"
                        >
                          <PenLine size={14} strokeWidth={1.9} />
                          Write your letter for {couple.partner}
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-6 flex w-full gap-2.5" onClick={(e) => e.stopPropagation()}>
                  <button onClick={handleRestart} className="sn-pill h-12 flex-1 text-[15px]">
                    <RotateCcw size={16} strokeWidth={1.9} />
                    Replay
                  </button>
                  <button
                    onClick={closeMonthsary}
                    className="sn-pill relative h-12 flex-[2] overflow-visible text-[15px]"
                  >
                    {isChristmasChapter && <SnowCap variant="button" />}
                    Continue
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="relative z-30 px-6 pb-[max(1rem,env(safe-area-inset-bottom))] text-center text-[13px] text-sn-muted">
          {currentSlide < TOTAL_SLIDES - 1 ? "Tap left or right to browse · hold to pause" : `${nameA} & ${nameB}`}
        </div>
      </div>
    </AnimatePresence>
  );
}

function TwinklingStar({
  top,
  left,
  right,
  bottom,
  delay,
  duration,
  rotate,
}: {
  top?: string;
  left?: string;
  right?: string;
  bottom?: string;
  delay: number;
  duration: number;
  rotate: number;
}) {
  return (
    <motion.svg
      animate={{
        scale: [0, 1.2, 0],
        opacity: [0, 1, 0],
        rotate: [0, rotate],
      }}
      transition={{
        duration,
        repeat: Infinity,
        repeatDelay: 0.5,
        delay,
      }}
      style={{ top, left, right, bottom }}
      className="absolute w-4 h-4 text-white drop-shadow-[0_0_8px_rgba(255,255,255,1)] drop-shadow-[0_0_16px_rgba(255,255,255,0.9)]"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M12 0l3 9 9 3-9 3-3 9-3-9-9-3 9-3z" />
    </motion.svg>
  );
}
