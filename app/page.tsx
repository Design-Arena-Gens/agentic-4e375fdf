// @ts-nocheck
"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BrandHeader } from "@/components/brand-header";
import { ControlPanel } from "@/components/control-panel";
import { VariationCard } from "@/components/variation-card";
import { buildVariations } from "@/lib/generator";
import type { GeneratorRequest, PhotoVariation } from "@/lib/types";

export default function HomePage() {
  const [loading, setLoading] = useState(false);
  const [variations, setVariations] = useState<PhotoVariation[]>(() =>
    buildVariations({
      campaignName: "Aloha Atelier",
      primaryColor: "#FF7A90",
      secondaryColor: "#F2C1D1",
      finish: "gloss",
      mood: "tropical-luxe",
      background: "runway",
      accessory: "glass shells with liquid reflections",
      copyTone: "glam",
      aiNotes: "Layered perfume bottles, silk scarf movement, negative space for typography.",
      variations: 4
    })
  );

  const handleGenerate = (request: GeneratorRequest) => {
    setLoading(true);
    setTimeout(() => {
      setVariations(buildVariations(request));
      setLoading(false);
    }, 520);
  };

  const heroPalette = useMemo(() => {
    if (!variations.length) {
      return ["#FF7A90", "#F2C1D1"];
    }
    const featured = variations[0];
    return [featured.nailColor, featured.outfitColor];
  }, [variations]);

  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-10 px-4 py-10 sm:px-6 lg:px-10">
      <BrandHeader />
      <ControlPanel onGenerate={handleGenerate} loading={loading} />

      <section className="space-y-6 rounded-3xl border border-white/10 bg-white/[0.02] p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-white/50">
              Editorial Variations
            </p>
            <h2 className="font-display text-3xl text-white">Campaign Storyboard</h2>
          </div>
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-white/60">
            <span className="flex items-center gap-2">
              <ColorSwatch hex={heroPalette[0]} label="Polish" />
              <ColorSwatch hex={heroPalette[1]} label="Wardrobe" />
            </span>
          </div>
        </div>

        <AnimatePresence initial={false}>
          <motion.div
            layout
            className="grid gap-6 md:grid-cols-2"
            transition={{ staggerChildren: 0.08 }}
          >
            {variations.map((variation, index) => (
              <VariationCard key={variation.id} variation={variation} index={index} />
            ))}
          </motion.div>
        </AnimatePresence>
      </section>
    </main>
  );
}

function ColorSwatch({ hex, label }: { hex: string; label: string }) {
  return (
    <span className="flex items-center gap-2">
      <span className="block size-5 rounded-full border border-white/20" style={{ background: hex }} />
      <span>{label}</span>
    </span>
  );
}
