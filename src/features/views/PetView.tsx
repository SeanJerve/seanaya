import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Plus, Trash2, Eye, EyeOff, Pencil, X, Cat, Upload } from "lucide-react";
import { useAppStore } from "@/features/app/store";
import { differenceInCalendarDays, parseISO } from "date-fns";
import { uploadImage } from "@/lib/storage";
import { useLongPress } from "@/hooks/useLongPress";
import { LongPressModal } from "@/components/ui/LongPressModal";
import { SnowCap } from "@/components/christmas/SnowCap";
import { useChristmasTheme } from "@/lib/seasonal-utils";

type Pet = {
  id: string;
  name: string;
  species: string;
  birthday: string | null;
  photos: string[]; // photos[0] is face, photos[1] is pattern
  variant: string | null; // "faceMode:patternMode:patternColor"
  created_at: string;
};

export function PetView({ relationshipId }: { relationshipId: string }) {
  const {
    confirm,
    activeRoamingPetIds,
    isPetVisible,
    toggleActiveRoamingPetId,
    setActiveRoamingPetIds,
    setIsPetVisible,
  } = useAppStore();
  const christmas = useChristmasTheme();
  const qc = useQueryClient();
  const [petName, setPetName] = useState("");
  const [birthday, setBirthday] = useState("");
  const [isAddingPet, setIsAddingPet] = useState(false);
  const [showLongPressInfo, setShowLongPressInfo] = useState(false);
  const longPressProps = useLongPress({
    onLongPress: () => setShowLongPressInfo(true),
    onClick: () => setIsAddingPet(true),
  });

  useEffect(() => {
    const key = "intro-dismissed-pet";
    const val = localStorage.getItem(key);
    if (!val) {
      localStorage.setItem(key, "true");
    }
  }, []);

  // Mandatory file upload states for creation dialog
  const [faceFile, setFaceFile] = useState<File | null>(null);
  const [facePreviewUrl, setFacePreviewUrl] = useState<string | null>(null);
  const [patternFile, setPatternFile] = useState<File | null>(null);
  const [patternPreviewUrl, setPatternPreviewUrl] = useState<string | null>(null);

  // Revoke each object URL when it is replaced or on unmount (separately, so
  // changing one preview doesn't revoke the other while it's still shown).
  useEffect(() => {
    return () => {
      if (facePreviewUrl) URL.revokeObjectURL(facePreviewUrl);
    };
  }, [facePreviewUrl]);
  useEffect(() => {
    return () => {
      if (patternPreviewUrl) URL.revokeObjectURL(patternPreviewUrl);
    };
  }, [patternPreviewUrl]);

  // Cropper states (handles "new" cat face or an existing Pet face update)
  const [croppingTarget, setCroppingTarget] = useState<"new" | Pet | null>(null);
  const [croppingFileSrc, setCroppingFileSrc] = useState<string | null>(null);
  const [cropScale, setCropScale] = useState(1.5);
  const [cropOffsetX, setCropOffsetX] = useState(0);
  const [cropOffsetY, setCropOffsetY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [isUploading, setIsUploading] = useState(false);

  // Per-cat edit panel (face / coat uploads and delete)
  const [editingPetId, setEditingPetId] = useState<string | null>(null);

  const { data: pets = [], isLoading: loadingPets } = useQuery({
    queryKey: ["pets", relationshipId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("pets")
        .select("id,name,species,birthday,photos,variant,created_at")
        .eq("relationship_id", relationshipId)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data as Pet[];
    },
  });

  // Creation action: uploads files sequentially and inserts row
  const createPet = useMutation({
    mutationFn: async () => {
      if (!petName.trim()) throw new Error("Please enter a name for the cat");
      if (!faceFile) throw new Error("Please select and crop a face photo");
      if (!patternFile) throw new Error("Please select a coat pattern photo");

      // Generate a client-side UUID so we can group uploads
      const tempId = crypto.randomUUID();

      // 1. Upload face photo
      const faceSubpath = `pets/${tempId}/face_${Date.now()}`;
      const { url: faceUrl } = await uploadImage("wall", relationshipId, faceFile, faceSubpath);

      // 2. Upload pattern photo
      const patternSubpath = `pets/${tempId}/pattern_${Date.now()}`;
      const { url: patternUrl } = await uploadImage(
        "wall",
        relationshipId,
        patternFile,
        patternSubpath,
      );

      // 3. Insert cat record
      const { error } = await supabase.from("pets").insert({
        relationship_id: relationshipId,
        name: petName.trim(),
        species: "cat",
        birthday: birthday ? birthday : null,
        photos: [faceUrl, patternUrl],
        variant: "photo:photo:none", // Configured directly for photos
      });

      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Welcome home to your new cat!");
      setPetName("");
      setBirthday("");
      setFaceFile(null);
      setFacePreviewUrl(null);
      setPatternFile(null);
      setPatternPreviewUrl(null);
      setIsAddingPet(false);
      qc.invalidateQueries({ queryKey: ["pets", relationshipId] });
    },
    onError: (e: any) => toast.error(e?.message || String(e)),
  });

  const deletePet = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("pets").delete().eq("id", id);
      if (error) throw error;
      setActiveRoamingPetIds(activeRoamingPetIds.filter((x) => x !== id));
    },
    onSuccess: () => {
      toast.success("Cat removed from your home");
      qc.invalidateQueries({ queryKey: ["pets", relationshipId] });
    },
    onError: (e: any) => toast.error(e?.message || String(e)),
  });

  // Face File Trigger for existing pet list items
  const handleFaceFileChange = (e: React.ChangeEvent<HTMLInputElement>, pet: Pet) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setCroppingTarget(pet);
      setCroppingFileSrc(reader.result as string);
      setCropScale(1.5);
      setCropOffsetX(0);
      setCropOffsetY(0);
    };
    reader.readAsDataURL(file);
  };

  // Face File Trigger for creation modal
  const handleNewFaceFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setCroppingTarget("new");
      setCroppingFileSrc(reader.result as string);
      setCropScale(1.5);
      setCropOffsetX(0);
      setCropOffsetY(0);
    };
    reader.readAsDataURL(file);
  };

  // Pattern File Trigger for creation modal
  const handleNewPatternFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPatternFile(file);
    setPatternPreviewUrl(URL.createObjectURL(file));
  };

  // Pattern Photo update trigger for existing pet list items
  const handlePatternUpload = async (e: React.ChangeEvent<HTMLInputElement>, pet: Pet) => {
    const file = e.target.files?.[0];
    if (!file) return;

    toast.info("Uploading coat pattern...");
    try {
      const subpath = `pets/${pet.id}/pattern_${Date.now()}`;
      const { url } = await uploadImage("wall", relationshipId, file, subpath);

      const existingPhotos = pet.photos || [];
      const newPhotos = [existingPhotos[0] || "", url];

      const { error } = await supabase
        .from("pets")
        .update({ photos: newPhotos, variant: "photo:photo:none" })
        .eq("id", pet.id);

      if (error) throw error;

      toast.success("Cat coat pattern updated!");
      qc.invalidateQueries({ queryKey: ["pets", relationshipId] });
      qc.invalidateQueries({ queryKey: ["active-roaming-pet"] });
    } catch (err: any) {
      toast.error(err?.message || String(err));
    }
  };

  // Dragging handlers for crop preview canvas
  const handleStart = (clientX: number, clientY: number) => {
    setIsDragging(true);
    setDragStart({ x: clientX - cropOffsetX, y: clientY - cropOffsetY });
  };

  const handleMove = (clientX: number, clientY: number) => {
    if (!isDragging) return;
    setCropOffsetX(clientX - dragStart.x);
    setCropOffsetY(clientY - dragStart.y);
  };

  const handleEnd = () => {
    setIsDragging(false);
  };

  const onMouseDown = (e: React.MouseEvent) => handleStart(e.clientX, e.clientY);
  const onMouseMove = (e: React.MouseEvent) => handleMove(e.clientX, e.clientY);
  const onTouchStart = (e: React.TouchEvent) => {
    if (e.touches[0]) handleStart(e.touches[0].clientX, e.touches[0].clientY);
  };
  const onTouchMove = (e: React.TouchEvent) => {
    if (e.touches[0]) handleMove(e.touches[0].clientX, e.touches[0].clientY);
  };

  const saveCroppedFace = async () => {
    if (!croppingTarget || !croppingFileSrc) return;
    setIsUploading(true);
    // Once toBlob takes over, its callback owns resetting isUploading.
    let handedOff = false;
    try {
      const img = document.getElementById("crop-target-img") as HTMLImageElement | null;
      if (!img) throw new Error("Couldn't read the image, try again");

      const canvas = document.createElement("canvas");
      canvas.width = 200;
      canvas.height = 200;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Couldn't crop the image on this device");

      ctx.beginPath();
      ctx.arc(100, 100, 100, 0, Math.PI * 2);
      ctx.clip();

      const naturalAspect = img.naturalHeight / img.naturalWidth;
      const img_left = 128 + cropOffsetX - (256 * cropScale) / 2;
      const img_top = 128 + cropOffsetY - (256 * naturalAspect * cropScale) / 2;

      const canvas_img_left = (img_left - 48) * 1.25;
      const canvas_img_top = (img_top - 48) * 1.25;
      const canvas_img_width = 320 * cropScale;
      const canvas_img_height = 320 * naturalAspect * cropScale;

      ctx.drawImage(img, canvas_img_left, canvas_img_top, canvas_img_width, canvas_img_height);

      handedOff = true;
      canvas.toBlob(async (blob) => {
        if (!blob) {
          toast.error("Failed to crop image");
          setIsUploading(false);
          return;
        }

        const file = new File([blob], "face.png", { type: "image/png" });

        // If target is "new", we save to state without uploading yet
        if (croppingTarget === "new") {
          setFaceFile(file);
          setFacePreviewUrl(URL.createObjectURL(blob));
          setCroppingTarget(null);
          setCroppingFileSrc(null);
          setIsUploading(false);
          return;
        }

        // Otherwise target is an existing pet object, upload right away
        try {
          const subpath = `pets/${croppingTarget.id}/face_${Date.now()}`;
          const { url } = await uploadImage("wall", relationshipId, file, subpath);

          const existingPhotos = croppingTarget.photos || [];
          const newPhotos = [url, existingPhotos[1] || ""];

          const { error } = await supabase
            .from("pets")
            .update({ photos: newPhotos, variant: "photo:photo:none" })
            .eq("id", croppingTarget.id);

          if (error) throw error;

          toast.success("Cat face photo updated!");
          qc.invalidateQueries({ queryKey: ["pets", relationshipId] });
          qc.invalidateQueries({ queryKey: ["active-roaming-pet"] });

          setCroppingTarget(null);
          setCroppingFileSrc(null);
        } catch (err: any) {
          toast.error(err?.message || String(err));
        } finally {
          setIsUploading(false);
        }
      }, "image/png");
    } catch (e: any) {
      handedOff = false;
      toast.error(e?.message || String(e));
    } finally {
      if (!handedOff) setIsUploading(false);
    }
  };

  const editingPet = editingPetId ? (pets.find((x) => x.id === editingPetId) ?? null) : null;

  // Escape closes the edit panel (but not while the face cropper is on top of it)
  useEffect(() => {
    if (!editingPetId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !croppingFileSrc) setEditingPetId(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [editingPetId, croppingFileSrc]);

  const handleEyeToggle = (p: Pet, isActive: boolean) => {
    toggleActiveRoamingPetId(p.id);
    if (!isActive && !isPetVisible) {
      setIsPetVisible(true);
    }
  };

  return (
    <div className="relative mx-auto max-w-[640px] select-none px-4 pb-44 pt-6 sm:px-6 lg:max-w-[1186px]">
      <section>

        {loadingPets ? (
          <ul className="grid grid-cols-1 gap-3 animate-pulse min-[360px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
            {[1, 2].map((i) => (
              <li
                key={i}
                className="flex flex-col items-center gap-2 rounded-2xl border border-white/20 bg-white/50 p-3"
              >
                <div className="h-14 w-14 shrink-0 rounded-full bg-foreground/10" />
                <div className="h-3.5 w-20 rounded bg-foreground/10" />
                <div className="h-2.5 w-14 rounded bg-foreground/10" />
                <div className="flex items-center gap-2">
                  <div className="h-10 w-10 rounded-full bg-foreground/10" />
                  <div className="h-10 w-10 rounded-full bg-foreground/10" />
                </div>
              </li>
            ))}
          </ul>
        ) : pets.length === 0 ? (
          <div className="flex flex-col items-center pt-6 text-center">
            <img src="/art/cats-cloud.webp" alt="" aria-hidden className="w-[220px] select-none [mask-image:radial-gradient(ellipse_70%_65%_at_50%_55%,#000_60%,transparent_100%)]" />
            <div className="mt-3 font-serif text-[22px] font-semibold text-sn-navy">No cats here yet</div>
          </div>
        ) : (
          <ul className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
            {pets.map((p, idx) => {
              const ageInDays = p.birthday
                ? Math.max(0, differenceInCalendarDays(new Date(), parseISO(p.birthday)))
                : null;
              const hasFace = p.photos && p.photos.length > 0 && !!p.photos[0];
              const isActive = activeRoamingPetIds.includes(p.id);
              const isCurrentlyVisible = isActive && isPetVisible;

              return (
                <li
                  key={p.id}
                  className="sn-card relative flex min-w-0 flex-col items-center gap-1.5 overflow-visible p-3 text-center"
                >
                  {christmas.active && (
                    <SnowCap
                      variant={idx % 2 === 0 ? "corner-left" : "corner-right"}
                      className="-top-[5px] h-[14px] w-[52%]"
                    />
                  )}
                  <div className="flex h-14 w-14 shrink-0 select-none items-center justify-center overflow-hidden rounded-full border border-white/50 bg-white/60 text-foreground/45 shadow-inner">
                    {hasFace ? (
                      <img src={p.photos[0]} alt="" className="h-full w-full object-cover" />
                    ) : (
                      <Cat size={20} />
                    )}
                  </div>

                  <div
                    className="w-full min-w-0 truncate font-serif text-[17px] font-semibold leading-tight text-sn-navy"
                    title={p.name}
                  >
                    {p.name}
                  </div>

                  <div className="flex w-full min-w-0 items-center justify-center gap-1.5 text-[12px] leading-tight text-sn-muted">
                    {isCurrentlyVisible ? (
                      <span className="shrink-0 font-semibold text-[#3a9c7a]">Roaming</span>
                    ) : isActive && !isPetVisible ? (
                      <span className="shrink-0 font-semibold">Hidden</span>
                    ) : null}
                    {ageInDays !== null && (
                      <span className="min-w-0 truncate">{ageInDays} days with us</span>
                    )}
                    {!isActive && ageInDays === null && <span>&nbsp;</span>}
                  </div>

                  <div className="mt-1 flex items-center justify-center gap-2">
                    <button
                      onClick={() => handleEyeToggle(p, isActive)}
                      className={`sn-pill sn-icon-btn h-10 w-10 ${isCurrentlyVisible ? "sn-active" : ""}`}
                      title={
                        isCurrentlyVisible ? "Hide cat from navbar" : "Make cat roam on navbar"
                      }
                      aria-label={
                        isCurrentlyVisible ? `Hide ${p.name} from navbar` : `Let ${p.name} roam on navbar`
                      }
                      aria-pressed={isCurrentlyVisible}
                    >
                      {isCurrentlyVisible ? <Eye size={17} /> : <EyeOff size={17} />}
                    </button>

                    <button
                      onClick={() => setEditingPetId(p.id)}
                      className="sn-pill sn-icon-btn h-10 w-10"
                      title="Edit cat"
                      aria-label={`Edit ${p.name}`}
                    >
                      <Pencil size={16} />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {/* ── Welcome Cat FAB bottom right ── */}
      <button
        {...longPressProps}
        className="sn-fab-dock sn-pill h-12 overflow-visible px-5 text-[15px]"
      >
        {christmas.active && <SnowCap variant="button" />}
        <Plus size={16} /> Welcome Cat
      </button>

      <LongPressModal
        isOpen={showLongPressInfo}
        onClose={() => setShowLongPressInfo(false)}
        title="Welcome Cat"
        description="Tap to welcome a new cat to our space. You'll be able to name them, set their birthday, upload their face photo, and add a pattern photo to customize their coat. Once welcomed, they'll wander around our home."
      />

      {/* ── Add New Cat Bottom Sheet Modal ── */}
      {isAddingPet && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/10 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="w-full max-w-sm sn-card p-5 shadow-2xl space-y-4 animate-in slide-in-from-bottom-8 duration-300">
            <div className="flex items-center justify-between">
              <h3 className="flex items-center gap-1.5 text-[13px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                <Cat size={15} className="text-primary" /> Welcome new cat
              </h3>
              <button
                onClick={() => {
                  setPetName("");
                  setBirthday("");
                  setFaceFile(null);
                  setFacePreviewUrl(null);
                  setPatternFile(null);
                  setPatternPreviewUrl(null);
                  setIsAddingPet(false);
                }}
                className="sn-pill sn-icon-btn h-10 w-10 shrink-0"
                aria-label="Close"
              >
                <X size={17} />
              </button>
            </div>

            <div className="space-y-3.5">
              <div>
                <label
                  htmlFor="new-cat-name"
                  className="mb-1 block text-[13px] font-semibold uppercase tracking-wider text-muted-foreground"
                >
                  Cat Name
                </label>
                <input
                  id="new-cat-name"
                  type="text"
                  placeholder="Mocha, Lily, etc..."
                  value={petName}
                  onChange={(e) => setPetName(e.target.value)}
                  className="font-sans w-full rounded-[16px] border border-[#e1e4f5] bg-white/85 px-4 py-3 text-[16px] text-sn-navy placeholder:text-sn-faint outline-none focus:border-sn-periwinkle"
                />
              </div>

              <div>
                <label
                  htmlFor="new-cat-birthday"
                  className="mb-1 block text-[13px] font-semibold uppercase tracking-wider text-muted-foreground"
                >
                  Adopt Date / Birthday (Optional)
                </label>
                <input
                  id="new-cat-birthday"
                  type="date"
                  value={birthday}
                  onChange={(e) => setBirthday(e.target.value)}
                  className="font-sans w-full rounded-[16px] border border-[#e1e4f5] bg-white/85 px-4 py-3 text-[16px] text-sn-navy outline-none focus:border-sn-periwinkle"
                />
              </div>

              {/* Mandatory File Uploaders */}
              <div className="grid grid-cols-2 gap-2 text-[13px] border-t border-white/20 pt-3.5">
                {/* Required Face Image Picker */}
                <div className="flex flex-col gap-1.5 items-center text-center">
                  <span className="text-muted-foreground uppercase tracking-wider font-bold text-[12.5px]">
                    Face Image (Required)
                  </span>
                  <label className="w-16 h-16 rounded-full border border-dashed border-white/80 bg-white/40 flex flex-col items-center justify-center cursor-pointer hover:bg-white/60 transition-all overflow-hidden shadow-inner">
                    {facePreviewUrl ? (
                      <img src={facePreviewUrl} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <>
                        <Upload size={16} className="text-foreground/40" />
                        <span className="mt-1 text-[12.5px] text-foreground/60">Upload photo</span>
                      </>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleNewFaceFileSelect}
                      className="sr-only"
                    />
                  </label>
                </div>

                {/* Required Pattern Image Picker */}
                <div className="flex flex-col gap-1.5 items-center text-center border-l border-white/10 pl-2">
                  <span className="text-muted-foreground uppercase tracking-wider font-bold text-[12.5px]">
                    Coat Pattern (Required)
                  </span>
                  <label className="w-16 h-16 rounded-2xl border border-dashed border-white/80 bg-white/40 flex flex-col items-center justify-center cursor-pointer hover:bg-white/60 transition-all overflow-hidden shadow-inner">
                    {patternPreviewUrl ? (
                      <img src={patternPreviewUrl} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <>
                        <Upload size={16} className="text-foreground/40" />
                        <span className="mt-1 text-[12.5px] text-foreground/60">Upload photo</span>
                      </>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleNewPatternFileSelect}
                      className="sr-only"
                    />
                  </label>
                </div>
              </div>

              <button
                onClick={() => createPet.mutate()}
                disabled={createPet.isPending || !petName.trim() || !faceFile || !patternFile}
                className="sn-pill mt-2 h-12 w-full text-[15px]"
              >
                {createPet.isPending ? "Welcoming Cat..." : "Welcome Cat"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Edit Cat Panel (face / coat uploads, delete) ── */}
      {editingPet && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1f2a5c]/20 p-4 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setEditingPetId(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="edit-cat-title"
            onClick={(e) => e.stopPropagation()}
            className="sn-card w-full max-w-[360px] space-y-4 rounded-[24px] p-5 shadow-2xl animate-in fade-in zoom-in-95 duration-200"
          >
            <div className="flex items-center justify-between gap-3">
              <h3
                id="edit-cat-title"
                className="min-w-0 truncate font-serif text-[22px] font-semibold text-sn-navy"
                title={editingPet.name}
              >
                {editingPet.name}
              </h3>
              <button
                onClick={() => setEditingPetId(null)}
                className="sn-pill sn-icon-btn h-10 w-10 shrink-0"
                aria-label="Close"
              >
                <X size={17} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col items-center gap-2 text-center">
                <span className="text-[13px] font-semibold text-sn-ink">Face photo</span>
                <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-full border border-white/50 bg-white/60 text-foreground/45 shadow-inner">
                  {editingPet.photos?.[0] ? (
                    <img src={editingPet.photos[0]} alt="" className="h-full w-full object-cover" />
                  ) : (
                    <Cat size={20} />
                  )}
                </div>
                <label className="sn-pill h-10 cursor-pointer px-3.5 text-[13px]">
                  <Upload size={14} />
                  Upload
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFaceFileChange(e, editingPet)}
                    className="sr-only"
                  />
                </label>
              </div>

              <div className="flex flex-col items-center gap-2 text-center">
                <span className="text-[13px] font-semibold text-sn-ink">Coat photo</span>
                <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl border border-white/50 bg-white/60 text-foreground/45 shadow-inner">
                  {editingPet.photos?.[1] ? (
                    <img src={editingPet.photos[1]} alt="" className="h-full w-full object-cover" />
                  ) : (
                    <Upload size={18} />
                  )}
                </div>
                <label className="sn-pill h-10 cursor-pointer px-3.5 text-[13px]">
                  <Upload size={14} />
                  Upload
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handlePatternUpload(e, editingPet)}
                    className="sr-only"
                  />
                </label>
              </div>
            </div>

            <div className="border-t border-[#ebe8f6] pt-3">
              <button
                onClick={() => {
                  const pet = editingPet;
                  setEditingPetId(null);
                  confirm({
                    title: "Remove cat?",
                    message: `Are you sure you want to release "${pet.name}" to the wild?`,
                    onConfirm: () => deletePet.mutate(pet.id),
                  });
                }}
                className="sn-ghost h-10 w-full justify-center gap-1.5 px-3.5 text-[14px] font-semibold !text-[#c2416c]"
              >
                <Trash2 size={15} />
                Delete cat
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Custom Interactive Face Cropper Modal ── */}
      {croppingFileSrc && croppingTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm select-none">
          <div className="w-full max-w-sm sn-card p-5 shadow-2xl flex flex-col items-center gap-4 animate-in fade-in zoom-in-95 duration-200">
            <div className="w-full flex items-center justify-between">
              <h3 className="sn-label">
                Crop Face
              </h3>
              <button
                onClick={() => {
                  setCroppingTarget(null);
                  setCroppingFileSrc(null);
                }}
                className="sn-pill sn-icon-btn h-10 w-10 shrink-0"
                aria-label="Close"
              >
                <X size={17} />
              </button>
            </div>

            <div
              className="relative w-64 h-64 overflow-hidden rounded-2xl bg-black/60 border border-white/30 select-none cursor-move flex items-center justify-center shadow-inner"
              onMouseDown={onMouseDown}
              onMouseMove={onMouseMove}
              onMouseUp={handleEnd}
              onMouseLeave={handleEnd}
              onTouchStart={onTouchStart}
              onTouchMove={onTouchMove}
              onTouchEnd={handleEnd}
            >
              <img
                id="crop-target-img"
                src={croppingFileSrc}
                alt=""
                className="absolute pointer-events-none select-none max-w-none origin-center"
                style={{
                  width: "256px",
                  left: "128px",
                  top: "128px",
                  transform: `translate(-50%, -50%) translate(${cropOffsetX}px, ${cropOffsetY}px) scale(${cropScale})`,
                }}
              />

              <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                <div className="w-40 h-40 rounded-full border-2 border-dashed border-white ring-[999px] ring-black/50 shadow-[inset_0_2px_8px_rgba(0,0,0,0.5)]" />
              </div>
            </div>

            <div className="w-full space-y-1.5">
              <div className="flex justify-between text-[12px] text-muted-foreground font-semibold">
                <span>Scale / Zoom</span>
                <span>{cropScale.toFixed(1)}x</span>
              </div>
              <input
                type="range"
                min="0.8"
                max="4"
                step="0.05"
                value={cropScale}
                onChange={(e) => setCropScale(parseFloat(e.target.value))}
                className="w-full h-1 bg-foreground/10 rounded-lg appearance-none cursor-pointer accent-primary"
              />
            </div>

            <p className="text-[12px] text-muted-foreground text-center px-4 leading-relaxed">
              Drag the cat picture and slide the zoom slider until your cat's face fits perfectly
              inside the circle!
            </p>

            <button
              onClick={saveCroppedFace}
              disabled={isUploading}
              className="sn-pill w-full h-12 text-[15px]"
            >
              {isUploading ? "Processing..." : "Save Face Image"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
