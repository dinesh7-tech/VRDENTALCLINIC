import { motion, useInView, animate } from "framer-motion";
import { useEffect, useRef, useState } from "react";

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (inView) {
      const controls = animate(0, to, {
        duration: 2,
        ease: [0.22, 1, 0.36, 1],
        onUpdate(value) {
          setCount(Math.floor(value));
        },
        onComplete() {
          setCount(to);
        }
      });
      return () => controls.stop();
    }
  }, [inView, to]);

  return (
    <span ref={ref} className="tabular-nums">
      {count.toLocaleString()}{suffix}
    </span>
  );
}

const items = [
  { value: 158, suffix: "+", label: "Five-star reviews", note: "Verified on Google" },
  { value: 5, suffix: ".0★", label: "Average rating", note: "Across hundreds of patients" },
  { value: 15, suffix: "+", label: "Years of practice", note: "Refined over a decade" },
  { value: 1000, suffix: "+", label: "Smiles delivered", note: "And counting" },
];

export function Stats() {
  return (
    <section className="relative border-y border-border bg-background py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 flex items-end justify-between gap-8">
          <h2 className="font-display text-[clamp(2rem,4vw,3.4rem)] leading-[1.02] tracking-tight text-ink text-balance max-w-3xl">
            A practice measured not by numbers — <span className="italic text-ink-soft">but by trust.</span>
          </h2>
          <p className="hidden md:block max-w-xs text-sm text-ink-soft">
            Every figure below represents a person who chose us, and a smile we helped reshape.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-y-16 md:grid-cols-4 md:gap-y-0">
          {items.map((it, i) => (
            <motion.div
              key={it.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-15%" }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className={`relative px-2 md:px-6 ${i !== 0 ? "md:border-l md:border-border" : ""}`}
            >
              <div className="font-display text-[clamp(3.4rem,7vw,7rem)] leading-none tracking-[-0.04em] text-ink">
                <Counter to={it.value} suffix={it.suffix} />
              </div>
              <p className="mt-4 text-sm font-medium text-ink">{it.label}</p>
              <p className="mt-1 text-xs text-ink-soft">{it.note}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
