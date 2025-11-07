import { motion } from "framer-motion";

export function BrandHeader() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.03] via-white/[0.04] to-white/[0.02] p-1 shadow-editorial">
      <div className="hero-gradient relative flex flex-col gap-16 overflow-hidden rounded-[26px] p-10 sm:p-14 md:flex-row md:items-center md:justify-between">
        <div className="absolute inset-0 opacity-50">
          <div className="absolute inset-0 bg-soft-noise mix-blend-overlay" />
        </div>

        <div className="relative z-10 max-w-2xl space-y-6">
          <p className="text-sm uppercase tracking-[0.4em] text-white/60">Aloha Nails Studio</p>
          <h1 className="font-display text-4xl leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl">
            AI Photoshoot Pro
          </h1>
          <p className="max-w-xl font-body text-lg text-white/80 sm:text-xl">
            Forge ultra-realistic campaign visuals with couture styling, perfect hand modeling, and
            editorial layouts engineered for social, paid, and OOH placements.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7, ease: "easeOut" }}
          className="relative z-10 h-80 w-full max-w-sm"
        >
          <div className="absolute inset-0 -rotate-6 rounded-3xl bg-gradient-to-br from-brand-coral via-brand-pink to-brand-sand opacity-50 blur-3xl" />
          <div className="relative flex h-full flex-col justify-between rounded-3xl border border-white/10 bg-white/8 p-7 backdrop-blur-xl">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/10 text-sm uppercase tracking-[0.3em]">
                AI
              </div>
              <div>
                <p className="font-body text-xs uppercase tracking-[0.25em] text-white/60">Campaign</p>
                <p className="font-display text-lg text-white">Color-Locked Editorials</p>
              </div>
            </div>

            <div className="space-y-4 font-body text-sm text-white/80">
              <p>• Ultra-realistic hand modeling with couture polish finish</p>
              <p>• Color-locked styling that mirrors garments</p>
              <p>• Luxury backgrounds with embedded claims ready for ads</p>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-white/60">Compliance</p>
                <p className="font-display text-lg text-white">TPO FREE • HEMA FREE</p>
              </div>
              <div className="h-12 w-12 rounded-full border border-white/20 bg-brand-mint/20 shadow-lg blur-[1px]" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
