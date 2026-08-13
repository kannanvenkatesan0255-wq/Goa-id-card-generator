import React, { useState } from "react";
import { BuilderCardData } from "../types";
import { CardRenderer, formatEventDate } from "./CardRenderer";
import { downloadCardAsPng } from "./CardExporter";
import { Download, Copy, PlusCircle, Check, Sparkles } from "lucide-react";

interface PublicShareViewProps {
  cardData: BuilderCardData;
  cardId?: string;
  svgRef: React.RefObject<SVGSVGElement | null>;
  onReset?: () => void;
  isPublicPage?: boolean;
}

export function getPublicOrigin(): string {
  // 1. VITE_PUBLIC_URL environment variable, if available
  const vitePublicUrl = (import.meta as any).env?.VITE_PUBLIC_URL;
  if (vitePublicUrl && typeof vitePublicUrl === "string" && vitePublicUrl.trim().length > 0) {
    return vitePublicUrl.trim().replace(/\/$/, "");
  }

  // 2. PUBLIC_URL environment variable, if available
  const publicUrl = (import.meta as any).env?.PUBLIC_URL;
  if (publicUrl && typeof publicUrl === "string" && publicUrl.trim().length > 0) {
    return publicUrl.trim().replace(/\/$/, "");
  }

  // 3. In production, use window.location.origin ONLY when running on Vercel or custom domain
  if (typeof window !== "undefined" && window.location?.origin) {
    const origin = window.location.origin;
    const hostname = window.location.hostname;

    const isAiStudioOrCloudRunOrLocal =
      hostname.includes("ais-dev") ||
      hostname.includes("asia-east1.run.app") ||
      hostname.includes("run.app") ||
      hostname.includes("localhost") ||
      hostname === "127.0.0.1";

    if (!isAiStudioOrCloudRunOrLocal) {
      return origin.replace(/\/$/, "");
    }
  }

  // Fallback production base URL for Vercel share links
  return "https://hackerhouse-goa-2026.vercel.app";
}

export const PublicShareView: React.FC<PublicShareViewProps> = ({
  cardData,
  cardId,
  svgRef,
  onReset,
  isPublicPage = false,
}) => {
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);

  // Construct exact unique public share URL
  const publicOrigin = getPublicOrigin();
  const publicShareUrl = cardId
    ? `${publicOrigin}/share/${cardId}`
    : publicOrigin;

  const handleDownload = async () => {
    if (!svgRef.current) return;
    try {
      setDownloading(true);
      const filename = `HHGoa2026_Builder_ID_${cardData.name.replace(/\s+/g, "_")}.png`;
      await downloadCardAsPng(svgRef.current, filename);
    } catch (err) {
      console.error("Failed to download card PNG:", err);
      alert("Failed to export PNG. Please try again.");
    } finally {
      setDownloading(false);
    }
  };

  const handleShareToX = () => {
    const name = cardData.name.trim() || "Builder";
    const dateInfo = formatEventDate(cardData.eventDate);
    const formattedDate = dateInfo.caption;

    const caption =
      `🌴 My Hacker House Goa 2026 Builder ID is ready!\n\n` +
      `I'm heading to Hacker House Goa 2026 on ${formattedDate}.\n\n` +
      `See you in Goa, ${name}!\n\n` +
      `#FrameInGoa\n` +
      `#HHGoa2026\n` +
      `#HackerHouseGoa\n` +
      `#BuildShipBelong\n\n` +
      `${publicShareUrl}`;

    const xUrl = `https://x.com/intent/post?text=${encodeURIComponent(caption)}`;
    window.open(xUrl, "_blank", "noopener,noreferrer");
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(publicShareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      console.error("Failed to copy URL:", err);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-[1000px] mx-auto">
      {/* Banner message */}
      <div className="bg-[#08371C] border-2 border-[#08371C]/20 rounded-2xl p-4 md:p-5 text-center text-[#FAF8F2] shadow-md">
        <h2 className="text-xl md:text-2xl font-black text-[#F9D33A] tracking-wider font-['Space_Grotesk'] flex items-center justify-center gap-2">
          <Sparkles className="w-5 h-5 text-[#E63956]" />
          BUILDER ID UNLOCKED
        </h2>
        <p className="text-xs md:text-sm text-[#D1E6D6] mt-1">
          {cardData.name}'s Official Hacker House Goa 2026 Digital Pass
        </p>
      </div>

      {/* ID CARD PREVIEW */}
      <div className="bg-[#FFFDF7] border-2 border-[#08371C]/20 rounded-3xl p-3 md:p-6 shadow-xl flex justify-center">
        <CardRenderer cardData={cardData} svgRef={svgRef} />
      </div>

      {/* ACTION BUTTONS PANEL */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {/* 1. SHARE TO X */}
        <button
          onClick={handleShareToX}
          className="bg-black hover:bg-gray-900 text-white font-black text-sm py-3.5 px-4 rounded-xl shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 border border-black"
        >
          <span className="text-base font-serif font-bold">𝕏</span>
          <span>SHARE TO X</span>
        </button>

        {/* 2. DOWNLOAD ID CARD */}
        <button
          onClick={handleDownload}
          disabled={downloading}
          className="bg-[#08371C] hover:bg-[#0C4E28] text-[#F9D33A] font-black text-sm py-3.5 px-4 rounded-xl shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 border border-[#08371C]"
        >
          {downloading ? (
            <span className="w-4 h-4 border-2 border-[#F9D33A] border-t-transparent rounded-full animate-spin" />
          ) : (
            <Download className="w-4 h-4" />
          )}
          <span>DOWNLOAD ID CARD</span>
        </button>

        {/* 3. COPY SHARE LINK */}
        <button
          onClick={handleCopyLink}
          className="bg-[#E63956] hover:bg-[#D62845] text-white font-black text-sm py-3.5 px-4 rounded-xl shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 border border-[#E63956]"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 text-green-300" />
              <span>LINK COPIED!</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              <span>COPY SHARE LINK</span>
            </>
          )}
        </button>

        {/* 4. CREATE ANOTHER / CREATE YOUR OWN */}
        <button
          onClick={onReset || (() => (window.location.href = "/"))}
          className="bg-[#165B33] hover:bg-[#114828] text-white font-black text-sm py-3.5 px-4 rounded-xl shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 border border-[#165B33]"
        >
          {isPublicPage ? (
            <>
              <Sparkles className="w-4 h-4 text-[#F9D33A]" />
              <span>CREATE YOUR OWN</span>
            </>
          ) : (
            <>
              <PlusCircle className="w-4 h-4" />
              <span>CREATE ANOTHER</span>
            </>
          )}
        </button>
      </div>

      {/* Share URL Banner */}
      <div className="bg-[#FFFDF7] border-2 border-[#08371C]/20 rounded-xl p-3 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs shadow-sm">
        <span className="text-[#08371C] truncate w-full sm:w-auto font-mono font-semibold">
          Public Link: <span className="text-[#E63956] font-bold">{publicShareUrl}</span>
        </span>
        <button
          onClick={handleCopyLink}
          className="text-[#08371C] hover:underline font-bold shrink-0 bg-[#E8F3EB] px-3 py-1 rounded-md border border-[#08371C]/20"
        >
          {copied ? "Copied!" : "Copy Link"}
        </button>
      </div>
    </div>
  );
};
