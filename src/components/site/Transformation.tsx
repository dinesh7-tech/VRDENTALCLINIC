import { useRef, useState } from "react";
import { motion } from "framer-motion";
import before from "@/assets/smile-before.jpeg";
import after from "@/assets/smile-after.jpg";

export function Transformation() {
  const [pos, setPos] = useState(52);
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const update = (clientX: number) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const p = Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100));
    setPos(p);
  };

  return (
    <section className="relative overflow-hidden bg-background py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-14 flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-ink-soft">— Smile Transformation</p>
            <h2 className="mt-4 font-mosquich-italic text-[clamp(2.2rem,4.6vw,4.2rem)] leading-[1.02] tracking-tight text-balance">
              The first day, and the day after.
            </h2>
          </div>
          <p className="max-w-sm text-sm text-ink-soft">
            Drag the slider to see Aanya's full-mouth rehabilitation —
            twelve weeks, four visits, one quietly life-changing result.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 0.9 }}
          ref={ref}
          className="relative aspect-[16/9] w-full select-none overflow-hidden rounded-[2rem] shadow-glow ring-1 ring-border"
          onMouseDown={(e) => { dragging.current = true; update(e.clientX); }}
          onMouseMove={(e) => dragging.current && update(e.clientX)}
          onMouseUp={() => (dragging.current = false)}
          onMouseLeave={() => (dragging.current = false)}
          onTouchStart={(e) => update(e.touches[0].clientX)}
          onTouchMove={(e) => update(e.touches[0].clientX)}
        >
          {/* after */}
          <img src={after} alt="After dental treatment" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          <span className="absolute right-6 top-6 rounded-full glass px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-ink">After</span>
          {/* before */}
          <div className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${pos}%` }}>
            <img src={before} alt="Before dental treatment" loading="lazy" className="absolute inset-0 h-full w-full object-cover" style={{ width: `${100 / (pos / 100)}%`, maxWidth: "none" }} />
            <span className="absolute left-6 top-6 rounded-full glass-dark px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-white/90">Before</span>
          </div>
          {/* handle */}
          <div className="pointer-events-none absolute inset-y-0" style={{ left: `${pos}%` }}>
            <div className="absolute inset-y-0 -ml-px w-[2px] bg-white/90" />
            <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 grid h-12 w-12 place-items-center rounded-full bg-white shadow-glow ring-pulse">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary">
                <path d="M15 6l-6 6 6 6M9 6l6 6-6 6" />
              </svg>
            </div>
          </div>
        </motion.div>

        <div className="mt-10 flex flex-col items-start gap-2 md:flex-row md:items-center md:justify-between">
          <p className="font-display text-lg text-ink italic">"I forgot what my real smile looked like — until now."</p>
          <p className="text-xs text-ink-soft">— Aanya R., full-mouth rehabilitation, 2024</p>
        </div>
      </div>
    </section>
  );
}
