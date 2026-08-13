import React, { useState, useEffect, useRef } from "react";
import { BuilderCardData } from "./types";
import { Header } from "./components/Header";
import { GeneratorForm } from "./components/GeneratorForm";
import { CardRenderer } from "./components/CardRenderer";
import { PublicShareView } from "./components/PublicShareView";
import { Sparkles, ArrowLeft } from "lucide-react";

export default function App() {
  const svgRef = useRef<SVGSVGElement | null>(null);

  // Form state
  const [formData, setFormData] = useState<BuilderCardData>({
    name: "",
    photo: "",
    role: "Full Stack Developer",
    eventDate: "2026-10-28",
  });

  // Submitted card result state
  const [generatedCard, setGeneratedCard] = useState<BuilderCardData | null>(null);
  const [cardId, setCardId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoadingCard, setIsLoadingCard] = useState(false);

  // Check URL path on mount for /share/:id
  useEffect(() => {
    const path = window.location.pathname;
    const match = path.match(/\/share\/([a-zA-Z0-9_-]+)/);

    if (match && match[1]) {
      const id = match[1];
      fetchCard(id);
    }
  }, []);

  const fetchCard = async (id: string) => {
    try {
      setIsLoadingCard(true);
      const res = await fetch(`/api/cards/${id}`);
      if (res.ok) {
        const data = await res.json();
        if (data.card) {
          setGeneratedCard(data.card);
          setCardId(id);
          setFormData({
            name: data.card.name,
            photo: data.card.photo,
            role: data.card.role,
            eventDate: data.card.eventDate || "2026-10-28",
          });
        }
      } else {
        console.warn("Card not found, showing generator");
      }
    } catch (err) {
      console.error("Error fetching card:", err);
    } finally {
      setIsLoadingCard(false);
    }
  };

  const handleFormChange = (updated: Partial<BuilderCardData>) => {
    setFormData((prev) => ({ ...prev, ...updated }));
  };

  const handleGenerate = async () => {
    if (!formData.name.trim()) return;

    try {
      setIsSubmitting(true);
      const res = await fetch("/api/cards", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        const data = await res.json();
        setGeneratedCard(data.card);
        setCardId(data.card.id);

        // Update URL to /share/:id without page reload
        if (data.sharePath) {
          window.history.pushState({}, "", data.sharePath);
        }
      } else {
        alert("Failed to generate ID card. Please try again.");
      }
    } catch (err) {
      console.error("Error generating card:", err);
      alert("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setGeneratedCard(null);
    setCardId(null);
    window.history.pushState({}, "", "/");
  };

  if (isLoadingCard) {
    return (
      <div className="min-h-screen bg-[#FAF7F0] text-[#08371C] flex flex-col items-center justify-center p-6">
        <div className="w-12 h-12 border-4 border-[#08371C] border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-lg font-bold text-[#08371C] tracking-wider uppercase font-['Space_Grotesk']">
          Loading Hacker House Goa Builder ID...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF7F0] text-[#08371C] flex flex-col selection:bg-[#F9D33A] selection:text-[#08371C]">
      {/* Top Accent Bar */}
      <div className="h-2 w-full bg-gradient-to-r from-[#E63956] via-[#F9D33A] to-[#08371C]" />

      <div className="container mx-auto px-4 py-6 max-w-7xl flex-1 flex flex-col">
        {/* Header */}
        <Header />

        {/* Main Content Area */}
        <main className="mt-6 flex-1">
          {generatedCard ? (
            /* GENERATED CARD DISPLAY VIEW */
            <div>
              <div className="mb-4 text-center">
                <button
                  onClick={handleReset}
                  className="inline-flex items-center gap-2 text-xs md:text-sm text-[#08371C] hover:bg-[#E8F3EB] font-bold bg-[#FFFDF7] px-4 py-2 rounded-full border border-[#08371C]/30 shadow-sm transition-all"
                >
                  <ArrowLeft className="w-4 h-4 text-[#E63956]" /> Back to Card Generator
                </button>
              </div>

              <PublicShareView
                cardData={generatedCard}
                cardId={cardId || undefined}
                svgRef={svgRef}
                onReset={handleReset}
                isPublicPage={Boolean(cardId && window.location.pathname.startsWith("/share"))}
              />
            </div>
          ) : (
            /* CARD GENERATOR & LIVE PREVIEW VIEW */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Form Column */}
              <div className="lg:col-span-5">
                <GeneratorForm
                  cardData={formData}
                  onChange={handleFormChange}
                  onSubmit={handleGenerate}
                  isSubmitting={isSubmitting}
                />
              </div>

              {/* Live Preview Column */}
              <div className="lg:col-span-7 space-y-4">
                <div className="bg-[#FFFDF7] border-2 border-[#08371C]/20 rounded-3xl p-4 md:p-6 shadow-xl">
                  <div className="flex items-center justify-between mb-4 pb-2 border-b border-[#08371C]/15">
                    <span className="text-xs font-black uppercase tracking-widest text-[#08371C] flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-[#E63956]" />
                      LIVE CARD PREVIEW
                    </span>
                    <span className="text-[11px] font-bold text-[#165B33] bg-[#E8F3EB] px-2.5 py-1 rounded-full border border-[#08371C]/20">
                      Official Goa Pass
                    </span>
                  </div>

                  {/* Responsive Card Container */}
                  <div className="p-2 md:p-4 bg-[#F4F9F5] rounded-2xl border border-[#08371C]/15 shadow-inner flex justify-center">
                    <CardRenderer cardData={formData} svgRef={svgRef} />
                  </div>

                  <p className="text-center text-xs text-[#28633D] mt-3 italic font-medium">
                    Your photo, name, role, and date will be rendered on the official Hacker House Goa 2026 Pass.
                  </p>
                </div>
              </div>
            </div>
          )}
        </main>

        {/* FOOTER */}
        <footer className="mt-12 pt-6 pb-8 border-t border-[#08371C]/15 text-center text-xs text-[#165B33] space-y-2">
          <p className="font-bold tracking-widest text-[#08371C]">
            HACKER HOUSE GOA 2026 • GOA, INDIA
          </p>
          <p className="opacity-80">
            #FrameInGoa &nbsp;✦&nbsp; #HHGoa2026 &nbsp;✦&nbsp; #HackerHouseGoa &nbsp;✦&nbsp; #BuildShipBelong
          </p>
        </footer>
      </div>
    </div>
  );
}
