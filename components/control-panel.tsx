import { useState } from "react";
import { motion } from "framer-motion";
import type { GeneratorRequest } from "@/lib/types";
import { PaletteSwatch } from "@/components/palette-swatch";

type ControlPanelProps = {
  onGenerate: (request: GeneratorRequest) => void;
  loading?: boolean;
};

const defaultConfig: GeneratorRequest = {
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
};

export function ControlPanel({ onGenerate, loading }: ControlPanelProps) {
  const [form, setForm] = useState<GeneratorRequest>(defaultConfig);

  const handleChange = <Field extends keyof GeneratorRequest>(field: Field, value: GeneratorRequest[Field]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="grid gap-6 rounded-3xl border border-white/10 bg-white/[0.03] p-6 shadow-editorial backdrop-blur-2xl lg:grid-cols-[1.5fr,1fr]"
    >
      <div className="space-y-5">
        <div>
          <label className="text-xs uppercase tracking-[0.25em] text-white/50">Campaign</label>
          <input
            value={form.campaignName}
            onChange={(event) => handleChange("campaignName", event.target.value)}
            className="mt-2 w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 font-body text-sm text-white/90 focus:border-brand-pink/70 focus:outline-none focus:ring-2 focus:ring-brand-pink/30"
            placeholder="New launch headline"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="text-xs uppercase tracking-[0.25em] text-white/50">Primary polish</label>
            <div className="mt-2 flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3">
              <input
                type="color"
                value={form.primaryColor}
                onChange={(event) => handleChange("primaryColor", event.target.value)}
                className="h-12 w-12 cursor-pointer rounded-xl border border-white/30"
                aria-label="Primary polish color"
              />
              <PaletteSwatch label="Shade" hex={form.primaryColor} />
            </div>
          </div>
          <div>
            <label className="text-xs uppercase tracking-[0.25em] text-white/50">Styling accent</label>
            <div className="mt-2 flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3">
              <input
                type="color"
                value={form.secondaryColor}
                onChange={(event) => handleChange("secondaryColor", event.target.value)}
                className="h-12 w-12 cursor-pointer rounded-xl border border-white/30"
                aria-label="Wardrobe accent color"
              />
              <PaletteSwatch label="Accent" hex={form.secondaryColor} />
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <FieldSelect
            label="Finish sheen"
            value={form.finish}
            onChange={(value) => handleChange("finish", value)}
            options={[
              { value: "gloss", label: "Glossed" },
              { value: "matte", label: "Velvet Matte" },
              { value: "sparkle", label: "Diamond Sparkle" },
              { value: "chrome", label: "Mirror Chrome" }
            ]}
          />
          <FieldSelect
            label="Art direction mood"
            value={form.mood}
            onChange={(value) => handleChange("mood", value)}
            options={[
              { value: "tropical-luxe", label: "Tropical Luxe" },
              { value: "futuristic", label: "Futuristic Opal" },
              { value: "bohemian", label: "Bohemian Dream" },
              { value: "midnight-deco", label: "Midnight Deco" },
              { value: "sunset-editorial", label: "Sunset Editorial" }
            ]}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <FieldSelect
            label="Set location"
            value={form.background}
            onChange={(value) => handleChange("background", value)}
            options={[
              { value: "studio", label: "Studio Luxe" },
              { value: "on-location", label: "On Location" },
              { value: "texture", label: "Texture Study" },
              { value: "runway", label: "Runway Moment" },
              { value: "dreamscape", label: "Dreamscape" }
            ]}
          />
          <FieldSelect
            label="Copy voice"
            value={form.copyTone}
            onChange={(value) => handleChange("copyTone", value)}
            options={[
              { value: "bold", label: "Bold" },
              { value: "glam", label: "Glam" },
              { value: "romantic", label: "Romantic" },
              { value: "minimal", label: "Minimal" }
            ]}
          />
        </div>

        <div>
          <label className="text-xs uppercase tracking-[0.25em] text-white/50">Hero prop or accessory</label>
          <input
            value={form.accessory}
            onChange={(event) => handleChange("accessory", event.target.value)}
            className="mt-2 w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 font-body text-sm text-white/90 focus:border-brand-pink/70 focus:outline-none focus:ring-2 focus:ring-brand-pink/30"
            placeholder="eg. submerged shells, sculptural glass, silk ribbons"
          />
        </div>

        <div>
          <label className="text-xs uppercase tracking-[0.25em] text-white/50">Art director notes</label>
          <textarea
            value={form.aiNotes}
            onChange={(event) => handleChange("aiNotes", event.target.value)}
            className="mt-2 h-28 w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 font-body text-sm text-white/90 focus:border-brand-pink/70 focus:outline-none focus:ring-2 focus:ring-brand-pink/30"
            placeholder="Motion cues, styling direction, typography needs..."
          />
        </div>
      </div>

      <div className="flex flex-col justify-between gap-6 rounded-2xl border border-white/10 bg-white/[0.02] p-5">
        <div className="space-y-5">
          <div>
            <label className="text-xs uppercase tracking-[0.25em] text-white/50">Output variations</label>
            <input
              type="range"
              min={3}
              max={8}
              step={1}
              value={form.variations}
              onChange={(event) => handleChange("variations", Number(event.target.value))}
              className="mt-2 w-full accent-brand-pink"
            />
            <p className="mt-2 font-body text-sm text-white/70">
              {form.variations} editorial-ready scenes
            </p>
          </div>

          <div className="rounded-2xl border border-white/5 bg-brand-obsidian/60 p-4 font-body text-xs text-white/70">
            <p className="uppercase tracking-[0.3em] text-white/50">AI Blueprint</p>
            <p className="mt-3 text-sm text-white/80">
              Generate couture-grade storytelling layouts with perfect polish-to-outfit harmony and
              compliance built into every frame.
            </p>
            <p className="mt-3 text-xs text-white/50">
              Notes flow into prop direction, lighting cues, and copy blocks for each variation.
            </p>
          </div>
        </div>

        <motion.button
          whileTap={{ scale: 0.98 }}
          disabled={loading}
          onClick={() => onGenerate(form)}
          className="flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-brand-pink via-brand-coral to-brand-sand py-4 font-display text-lg text-brand-obsidian shadow-lg shadow-brand-pink/25 transition hover:shadow-2xl disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? (
            <span className="flex items-center gap-2 text-sm uppercase tracking-[0.4em]">
              Rendering <DotLoader />
            </span>
          ) : (
            <span className="text-sm uppercase tracking-[0.4em]">Generate Storyboard</span>
          )}
        </motion.button>
      </div>
    </motion.section>
  );
}

type FieldSelectProps<T extends string> = {
  label: string;
  value: T;
  onChange: (value: T) => void;
  options: { value: T; label: string }[];
};

function FieldSelect<T extends string>({ label, value, onChange, options }: FieldSelectProps<T>) {
  return (
    <div>
      <label className="text-xs uppercase tracking-[0.25em] text-white/50">{label}</label>
      <div className="mt-2">
        <select
          value={value}
          onChange={(event) => onChange(event.target.value as T)}
          className="w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 font-body text-sm text-white/90 focus:border-brand-pink/70 focus:outline-none focus:ring-2 focus:ring-brand-pink/30"
        >
          {options.map((option) => (
            <option key={option.value} value={option.value} className="bg-brand-obsidian text-white">
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

function DotLoader() {
  return (
    <span className="flex gap-2">
      {[0, 1, 2].map((dot) => (
        <motion.span
          key={dot}
          className="h-2 w-2 rounded-full bg-white"
          animate={{ opacity: [0.2, 1, 0.2], scale: [0.9, 1.1, 0.9] }}
          transition={{ repeat: Infinity, duration: 1, delay: dot * 0.2 }}
        />
      ))}
    </span>
  );
}
