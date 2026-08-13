import React, { useRef, useState } from "react";
import { BuilderCardData, PresetRole } from "../types";
import {
  Upload,
  User,
  Sparkles,
  Check,
  Calendar,
  X,
  ZoomIn,
  ZoomOut,
  Move,
  RotateCw,
  Sliders,
  RefreshCw,
} from "lucide-react";

interface GeneratorFormProps {
  cardData: BuilderCardData;
  onChange: (updated: Partial<BuilderCardData>) => void;
  onSubmit: () => void;
  isSubmitting?: boolean;
}

const PRESET_ROLES: PresetRole[] = [
  "Full Stack Developer",
  "AI/ML Developer",
  "Frontend Developer",
  "Backend Developer",
  "Software Engineer",
  "Web3 / Smart Contract Dev",
  "UI/UX Designer",
  "Problem Solver",
];

export const GeneratorForm: React.FC<GeneratorFormProps> = ({
  cardData,
  onChange,
  onSubmit,
  isSubmitting = false,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = useState(false);

  // Photo pan / drag state
  const [isDraggingPhoto, setIsDraggingPhoto] = useState(false);
  const [dragStartPos, setDragStartPos] = useState({ x: 0, y: 0 });
  const [initialOffsets, setInitialOffsets] = useState({ x: 0, y: 0 });

  const handlePhotoUpload = (file: File) => {
    if (!file.type.startsWith("image/")) {
      alert("Please upload a valid image file (JPG, PNG, WEBP).");
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) {
        onChange({
          photo: e.target.result as string,
          photoZoom: 1,
          photoOffsetX: 0,
          photoOffsetY: 0,
          photoRotate: 0,
        });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handlePhotoUpload(e.dataTransfer.files[0]);
    }
  };

  // Interactive Photo Pan / Drag handlers
  const handlePhotoMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDraggingPhoto(true);
    setDragStartPos({ x: e.clientX, y: e.clientY });
    setInitialOffsets({
      x: cardData.photoOffsetX ?? 0,
      y: cardData.photoOffsetY ?? 0,
    });
  };

  const handlePhotoMouseMove = (e: React.MouseEvent) => {
    if (!isDraggingPhoto) return;
    const dx = e.clientX - dragStartPos.x;
    const dy = e.clientY - dragStartPos.y;
    onChange({
      photoOffsetX: Math.round(initialOffsets.x + dx),
      photoOffsetY: Math.round(initialOffsets.y + dy),
    });
  };

  const handlePhotoMouseUp = () => {
    setIsDraggingPhoto(false);
  };

  const handlePhotoTouchStart = (e: React.TouchEvent) => {
    if (e.touches[0]) {
      setIsDraggingPhoto(true);
      setDragStartPos({ x: e.touches[0].clientX, y: e.touches[0].clientY });
      setInitialOffsets({
        x: cardData.photoOffsetX ?? 0,
        y: cardData.photoOffsetY ?? 0,
      });
    }
  };

  const handlePhotoTouchMove = (e: React.TouchEvent) => {
    if (!isDraggingPhoto || !e.touches[0]) return;
    const dx = e.touches[0].clientX - dragStartPos.x;
    const dy = e.touches[0].clientY - dragStartPos.y;
    onChange({
      photoOffsetX: Math.round(initialOffsets.x + dx),
      photoOffsetY: Math.round(initialOffsets.y + dy),
    });
  };

  const handlePhotoWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const currentZoom = cardData.photoZoom ?? 1;
    const delta = e.deltaY < 0 ? 0.05 : -0.05;
    const newZoom = Math.min(3, Math.max(1, Math.round((currentZoom + delta) * 100) / 100));
    onChange({ photoZoom: newZoom });
  };

  return (
    <div className="bg-[#FFFDF7] border-2 border-[#08371C]/20 rounded-3xl p-6 md:p-8 shadow-xl text-[#08371C]">
      <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-[#08371C]/15">
        <div className="w-10 h-10 rounded-full bg-[#E63956] text-white flex items-center justify-center font-bold text-xl shadow-md">
          🌴
        </div>
        <div>
          <h2 className="text-xl md:text-2xl font-extrabold tracking-wide text-[#08371C] font-['Space_Grotesk']">
            Enter Builder Details
          </h2>
          <p className="text-xs md:text-sm text-[#1A5C36]">
            Personalize your official Hacker House Goa 2026 Pass
          </p>
        </div>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit();
        }}
        className="space-y-6"
      >
        {/* YOUR NAME */}
        <div>
          <label className="block text-xs md:text-sm font-bold uppercase tracking-wider text-[#E63956] mb-2">
            YOUR NAME <span className="text-[#08371C]">*</span>
          </label>
          <div className="relative">
            <input
              type="text"
              required
              placeholder="e.g. Satoshi Nakamoto"
              value={cardData.name}
              onChange={(e) => onChange({ name: e.target.value })}
              className="w-full bg-[#FAF8F0] border-2 border-[#08371C]/25 rounded-xl px-4 py-3 text-base text-[#08371C] placeholder-[#62846E] focus:outline-none focus:border-[#08371C] focus:bg-white transition-all font-semibold"
            />
            <User className="absolute right-4 top-3.5 w-5 h-5 text-[#62846E]" />
          </div>
        </div>

        {/* YOUR PHOTO UPLOAD */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="block text-xs md:text-sm font-bold uppercase tracking-wider text-[#E63956]">
              YOUR PHOTO <span className="text-[#08371C]">*</span>
            </label>
            {cardData.photo && (
              <button
                type="button"
                onClick={() =>
                  onChange({
                    photo: "",
                    photoZoom: 1,
                    photoOffsetX: 0,
                    photoOffsetY: 0,
                    photoRotate: 0,
                  })
                }
                className="text-xs text-[#E63956] hover:underline flex items-center gap-1 font-bold"
              >
                <X className="w-3.5 h-3.5" /> Remove Photo
              </button>
            )}
          </div>

          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`relative cursor-pointer border-2 border-dashed rounded-2xl p-4 transition-all text-center flex flex-col md:flex-row items-center justify-center gap-4 ${
              dragActive
                ? "border-[#08371C] bg-[#E8F3EB]"
                : cardData.photo
                ? "border-[#08371C]/40 bg-[#F4F9F5]"
                : "border-[#08371C]/25 bg-[#FAF8F0] hover:border-[#08371C]/60 hover:bg-[#F2EFE2]"
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                if (e.target.files && e.target.files[0]) {
                  handlePhotoUpload(e.target.files[0]);
                }
              }}
            />

            {cardData.photo ? (
              <div className="flex items-center gap-4 w-full">
                <div className="w-16 h-20 rounded-xl overflow-hidden border-2 border-[#08371C] bg-black shrink-0 shadow-md">
                  <img
                    src={cardData.photo}
                    alt="Preview"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="text-left flex-1 min-w-0">
                  <p className="text-sm font-bold text-[#08371C] flex items-center gap-1">
                    <Check className="w-4 h-4 text-green-600" /> Photo Uploaded
                  </p>
                  <p className="text-xs text-[#2A613F] truncate mt-0.5">
                    Click or drag new image to replace
                  </p>
                </div>
              </div>
            ) : (
              <div className="py-3 flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-[#E8F3EB] text-[#08371C] flex items-center justify-center mb-2 border border-[#08371C]/20">
                  <Upload className="w-6 h-6" />
                </div>
                <p className="text-sm font-bold text-[#08371C]">
                  Click to upload or drag & drop photo
                </p>
                <p className="text-xs text-[#3D7051] mt-1">
                  JPG, PNG or WEBP (Automatically framed)
                </p>
              </div>
            )}
          </div>

          {/* PHOTO ADJUSTMENT CONTROLS */}
          {cardData.photo && (
            <div className="mt-4 p-4 bg-[#F2F8F4] border-2 border-[#08371C]/20 rounded-2xl space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-[#08371C]/15">
                <span className="text-xs font-black uppercase tracking-wider text-[#08371C] flex items-center gap-1.5 font-['Space_Grotesk']">
                  <Sliders className="w-4 h-4 text-[#E63956]" />
                  ADJUST PICTURE IN FRAME
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      photoZoom: 1,
                      photoOffsetX: 0,
                      photoOffsetY: 0,
                      photoRotate: 0,
                    })
                  }
                  className="text-xs text-[#08371C] hover:text-[#E63956] font-bold flex items-center gap-1 transition-colors"
                  title="Reset Photo Adjustments"
                >
                  <RefreshCw className="w-3.5 h-3.5" /> Reset
                </button>
              </div>

              {/* DRAGGABLE & SCROLLABLE MINI-FRAME PREVIEW + SLIDERS */}
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <div className="relative shrink-0">
                  <div
                    onMouseDown={handlePhotoMouseDown}
                    onMouseMove={handlePhotoMouseMove}
                    onMouseUp={handlePhotoMouseUp}
                    onMouseLeave={handlePhotoMouseUp}
                    onTouchStart={handlePhotoTouchStart}
                    onTouchMove={handlePhotoTouchMove}
                    onTouchEnd={handlePhotoMouseUp}
                    onWheel={handlePhotoWheel}
                    className={`w-36 h-40 rounded-xl overflow-hidden border-2 border-[#08371C] bg-black cursor-grab active:cursor-grabbing relative select-none shadow-md transition-shadow ${
                      isDraggingPhoto ? "ring-2 ring-[#E63956]" : ""
                    }`}
                  >
                    <img
                      src={cardData.photo}
                      alt="Adjustable Preview"
                      draggable={false}
                      style={{
                        transform: `translate(${cardData.photoOffsetX ?? 0}px, ${
                          cardData.photoOffsetY ?? 0
                        }px) scale(${cardData.photoZoom ?? 1}) rotate(${
                          cardData.photoRotate ?? 0
                        }deg)`,
                        transformOrigin: "center center",
                      }}
                      className="w-full h-full object-cover pointer-events-none transition-transform duration-75"
                    />
                    <div className="absolute inset-0 bg-black/10 pointer-events-none flex items-end justify-center pb-1">
                      <span className="text-[10px] font-bold bg-black/60 text-white px-2 py-0.5 rounded-full backdrop-blur-sm flex items-center gap-1">
                        <Move className="w-3 h-3 text-[#F9D33A]" /> Drag / Scroll
                      </span>
                    </div>
                  </div>
                </div>

                {/* CONTROL SLIDERS */}
                <div className="flex-1 w-full space-y-3 text-xs font-semibold text-[#08371C]">
                  {/* ZOOM SLIDER */}
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="flex items-center gap-1 font-bold text-[#08371C]">
                        <ZoomIn className="w-3.5 h-3.5 text-[#E63956]" /> Zoom
                      </span>
                      <span className="font-mono text-xs font-bold text-[#E63956]">
                        {Math.round((cardData.photoZoom ?? 1) * 100)}%
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          onChange({
                            photoZoom: Math.max(
                              1,
                              Math.round(((cardData.photoZoom ?? 1) - 0.1) * 10) / 10
                            ),
                          })
                        }
                        className="p-1 bg-[#FFFDF7] hover:bg-white border border-[#08371C]/30 rounded-md shadow-sm text-[#08371C]"
                      >
                        <ZoomOut className="w-3.5 h-3.5" />
                      </button>
                      <input
                        type="range"
                        min="1"
                        max="3"
                        step="0.05"
                        value={cardData.photoZoom ?? 1}
                        onChange={(e) => onChange({ photoZoom: parseFloat(e.target.value) })}
                        className="w-full accent-[#08371C] cursor-pointer"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          onChange({
                            photoZoom: Math.min(
                              3,
                              Math.round(((cardData.photoZoom ?? 1) + 0.1) * 10) / 10
                            ),
                          })
                        }
                        className="p-1 bg-[#FFFDF7] hover:bg-white border border-[#08371C]/30 rounded-md shadow-sm text-[#08371C]"
                      >
                        <ZoomIn className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* PAN X SLIDER */}
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-bold text-[#08371C]">Horizontal Position (X)</span>
                      <span className="font-mono text-xs text-[#08371C]">
                        {cardData.photoOffsetX ?? 0}px
                      </span>
                    </div>
                    <input
                      type="range"
                      min="-120"
                      max="120"
                      step="1"
                      value={cardData.photoOffsetX ?? 0}
                      onChange={(e) => onChange({ photoOffsetX: parseInt(e.target.value, 10) })}
                      className="w-full accent-[#08371C] cursor-pointer"
                    />
                  </div>

                  {/* PAN Y SLIDER */}
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-bold text-[#08371C]">Vertical Position (Y)</span>
                      <span className="font-mono text-xs text-[#08371C]">
                        {cardData.photoOffsetY ?? 0}px
                      </span>
                    </div>
                    <input
                      type="range"
                      min="-120"
                      max="120"
                      step="1"
                      value={cardData.photoOffsetY ?? 0}
                      onChange={(e) => onChange({ photoOffsetY: parseInt(e.target.value, 10) })}
                      className="w-full accent-[#08371C] cursor-pointer"
                    />
                  </div>

                  {/* ROTATE BUTTON */}
                  <div className="pt-1 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() =>
                        onChange({
                          photoRotate: ((cardData.photoRotate ?? 0) + 90) % 360,
                        })
                      }
                      className="bg-[#FFFDF7] hover:bg-white border-2 border-[#08371C]/25 text-[#08371C] px-3 py-1.5 rounded-xl font-bold flex items-center gap-1.5 shadow-sm transition-all text-xs"
                    >
                      <RotateCw className="w-3.5 h-3.5 text-[#E63956]" /> Rotate 90° ({cardData.photoRotate ?? 0}°)
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* YOUR ROLE / STACK */}
        <div>
          <label className="block text-xs md:text-sm font-bold uppercase tracking-wider text-[#E63956] mb-2">
            YOUR ROLE / STACK
          </label>
          <input
            type="text"
            placeholder="e.g. Full Stack Developer"
            value={cardData.role}
            onChange={(e) => onChange({ role: e.target.value })}
            className="w-full bg-[#FAF8F0] border-2 border-[#08371C]/25 rounded-xl px-4 py-3 text-base text-[#08371C] placeholder-[#62846E] focus:outline-none focus:border-[#08371C] focus:bg-white transition-all font-semibold"
          />

          {/* PRESET CHIPS */}
          <div className="mt-3 flex flex-wrap gap-2">
            {PRESET_ROLES.map((role) => {
              const isSelected = cardData.role === role;
              return (
                <button
                  type="button"
                  key={role}
                  onClick={() => onChange({ role })}
                  className={`text-xs px-3 py-1.5 rounded-full border font-semibold transition-all ${
                    isSelected
                      ? "bg-[#08371C] text-[#F9D33A] border-[#08371C] shadow-sm"
                      : "bg-[#FAF8F0] text-[#08371C] border-[#08371C]/20 hover:border-[#08371C] hover:bg-[#EBF3ED]"
                  }`}
                >
                  {role}
                </button>
              );
            })}
          </div>
        </div>

        {/* EVENT DATE */}
        <div>
          <label className="block text-xs md:text-sm font-bold uppercase tracking-wider text-[#E63956] mb-2">
            EVENT DATE <span className="text-[#08371C]">*</span>
          </label>
          <div className="relative">
            <input
              type="date"
              required
              value={cardData.eventDate || "2026-10-28"}
              onChange={(e) => onChange({ eventDate: e.target.value })}
              className="w-full bg-[#FAF8F0] border-2 border-[#08371C]/25 rounded-xl px-4 py-3 text-base text-[#08371C] focus:outline-none focus:border-[#08371C] focus:bg-white transition-all font-semibold"
            />
            <Calendar className="absolute right-4 top-3.5 w-5 h-5 text-[#62846E] pointer-events-none" />
          </div>
        </div>

        {/* PRIMARY SUBMIT BUTTON */}
        <button
          type="submit"
          disabled={isSubmitting || !cardData.name.trim()}
          className="w-full bg-[#08371C] hover:bg-[#0C4E28] text-[#F9D33A] font-black text-lg py-4 px-6 rounded-2xl shadow-lg hover:shadow-xl hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed border-2 border-[#08371C]"
        >
          {isSubmitting ? (
            <span className="flex items-center gap-2">
              <span className="w-5 h-5 border-2 border-[#F9D33A] border-t-transparent rounded-full animate-spin" />
              Generating Builder ID...
            </span>
          ) : (
            <span className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#E63956]" />
              GENERATE MY ID CARD
            </span>
          )}
        </button>
      </form>
    </div>
  );
};
