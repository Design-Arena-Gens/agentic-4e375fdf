import { forwardRef, useCallback, useRef } from "react";
import { motion } from "framer-motion";
import { toPng } from "html-to-image";
import type { PhotoVariation } from "@/lib/types";
import { StyledHand } from "@/components/styled-hand";

type VariationCardProps = {
  variation: PhotoVariation;
  index: number;
};

export function VariationCard({ variation, index }: VariationCardProps) {
  const nodeRef = useRef<HTMLDivElement>(null);

  const handleDownload = useCallback(async () => {
    if (!nodeRef.current) {
      return;
    }
    try {
      const dataUrl = await toPng(nodeRef.current, {
        cacheBust: true,
        pixelRatio: 2
      });
      const link = document.createElement("a");
      link.download = variation.downloadName;
      link.href = dataUrl;
      link.click();
    } catch (error) {
      console.error("Failed to export image", error);
    }
  }, [variation.downloadName]);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] shadow-editorial"
    >
      <VisualFrame ref={nodeRef} variation={variation} />

      <div className="flex flex-1 flex-col gap-6 p-6">
        <header className="space-y-2">
          <p className="text-xs uppercase tracking-[0.3em] text-white/50">
            Scene {index + 1 < 10 ? `0${index + 1}` : index + 1}
          </p>
          <h3 className="font-display text-2xl text-white">{variation.title}</h3>
          <p className="font-body text-sm text-white/70">{variation.tagline}</p>
        </header>

        <div className="grid gap-4 font-body text-xs text-white/70 sm:grid-cols-2">
          <InfoBlock label="Lighting Plan" value={variation.lighting} />
          <InfoBlock label="Camera Direction" value={variation.camera} />
          <InfoBlock label="Prop Styling" value={variation.props.join(" • ")} />
          <InfoBlock label="Creative Hook" value={variation.spotlight} />
        </div>

        <p className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm text-white/75">
          {variation.description}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={handleDownload}
            className="rounded-full border border-brand-pink/40 bg-brand-pink/30 px-4 py-2 text-xs uppercase tracking-[0.3em] text-white transition hover:border-brand-pink hover:bg-brand-pink/60"
          >
            Export Variation
          </button>
          <ColorLegend nailColor={variation.nailColor} outfitColor={variation.outfitColor} />
        </div>
      </div>
    </motion.article>
  );
}

type VisualFrameProps = {
  variation: PhotoVariation;
};

const VisualFrame = forwardRef<HTMLDivElement, VisualFrameProps>(function VisualFrame(
  { variation },
  ref
) {
  return (
    <div
      ref={ref}
      className="relative aspect-[5/6] overflow-hidden bg-black"
      style={{
        backgroundImage: variation.backgroundGradient
      }}
    >
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-soft-noise mix-blend-overlay opacity-40" />
      </div>

      <div className="absolute right-6 top-6 flex size-20 items-center justify-center rounded-full border border-white/20 text-center font-display text-sm uppercase tracking-[0.3em] text-brand-obsidian shadow-lg"
        style={{
          backgroundColor: variation.safetySpot.background
        }}
      >
        {variation.safetySpot.text}
      </div>

      <div className="absolute inset-x-10 bottom-10">
        <StyledHand
          nailColor={variation.nailColor}
          outfitColor={variation.outfitColor}
          handTone={variation.handTone}
          finishOverlay={variation.textureOverlay}
        />
      </div>

      <div className="absolute inset-x-8 top-10 flex justify-between text-xs uppercase tracking-[0.3em] text-white/60">
        <span>Editorial Ready</span>
        <span>Aloha Nails</span>
      </div>
    </div>
  );
});

type InfoBlockProps = {
  label: string;
  value: string;
};

function InfoBlock({ label, value }: InfoBlockProps) {
  return (
    <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-4">
      <p className="text-[10px] uppercase tracking-[0.4em] text-white/40">{label}</p>
      <p className="mt-2 text-sm text-white/80">{value}</p>
    </div>
  );
}

type ColorLegendProps = {
  nailColor: string;
  outfitColor: string;
};

function ColorLegend({ nailColor, outfitColor }: ColorLegendProps) {
  return (
    <div className="flex items-center gap-3 text-xs font-medium text-white/70">
      <span className="flex items-center gap-1">
        <span className="block size-4 rounded-full" style={{ backgroundColor: nailColor }} />
        Nail
      </span>
      <span className="flex items-center gap-1">
        <span className="block size-4 rounded-full" style={{ backgroundColor: outfitColor }} />
        Outfit
      </span>
    </div>
  );
}
