type PaletteSwatchProps = {
  label: string;
  hex: string;
};

export function PaletteSwatch({ label, hex }: PaletteSwatchProps) {
  return (
    <div className="flex flex-1 items-center justify-between rounded-lg border border-white/10 bg-black/20 px-3 py-2">
      <span className="text-xs uppercase tracking-[0.3em] text-white/50">{label}</span>
      <span className="font-mono text-xs text-white/80">{hex.toUpperCase()}</span>
    </div>
  );
}
