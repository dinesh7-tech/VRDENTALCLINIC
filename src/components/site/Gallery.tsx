import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import g5 from "@/assets/gallery-5.jpg";
import g6 from "@/assets/gallery-6.jpg";

const imgs = [
  { src: g1, ratio: "aspect-[4/5]" },
  { src: g2, ratio: "aspect-[4/3]" },
  { src: g3, ratio: "aspect-square" },
  { src: g4, ratio: "aspect-[4/5]" },
  { src: g5, ratio: "aspect-[4/3]" },
  { src: g6, ratio: "aspect-[4/5]" },
];

export function Gallery() {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <section id="gallery" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-14 flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-ink-soft">— Inside the clinic</p>
            <h2 className="mt-4 font-mosquich-italic text-[clamp(2.2rem,4.6vw,4.2rem)] leading-[1.02] tracking-tight text-balance">
              A space designed to feel<br/><span className="italic text-ink-soft">nothing like a clinic.</span>
            </h2>
          </div>
        </div>

        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [column-fill:_balance]">
          {imgs.map((im, i) => (
            <motion.button
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.1 }}
              onClick={() => setOpen(im.src)}
              className={`group relative mb-4 block w-full overflow-hidden rounded-2xl ${im.ratio}`}
            >
              <img
                src={im.src}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-primary/0 transition group-hover:bg-primary/15" />
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] grid place-items-center bg-primary/85 p-6 backdrop-blur-xl"
            onClick={() => setOpen(null)}
          >
            <button className="absolute right-6 top-6 grid h-11 w-11 place-items-center rounded-full glass text-ink">
              <X className="h-5 w-5" />
            </button>
            <motion.img
              initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
              src={open} alt=""
              className="max-h-[88vh] max-w-[92vw] rounded-2xl shadow-glow"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
