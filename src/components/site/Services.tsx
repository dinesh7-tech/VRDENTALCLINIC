import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import implants from "@/assets/service-implants.jpg";
import root from "@/assets/service-rootcanal.jpg";
import smile from "@/assets/service-smile.jpg";
import whitening from "@/assets/service-whitening.jpg";
import braces from "@/assets/service-braces.jpg";
import kids from "@/assets/service-kids.jpg";
import preventive from "@/assets/service-preventive.jpg";

const services = [
  { n: "01", title: "Dental Implants", img: implants, desc: "Permanent, natural-feeling tooth replacement with 3D-guided precision." },
  { n: "02", title: "Root Canal", img: root, desc: "Calm, single-sitting endodontics with virtually no discomfort." },
  { n: "03", title: "Smile Design", img: smile, desc: "Bespoke aesthetic transformations, planned around your face." },
  { n: "04", title: "Teeth Whitening", img: whitening, desc: "Clinical-grade brightening, gentle on enamel." },
  { n: "05", title: "Braces & Aligners", img: braces, desc: "Clear, invisible orthodontics — quietly straightening your bite." },
  { n: "06", title: "Kids Dentistry", img: kids, desc: "Warm, playful care that builds a lifetime of healthy habits." },
  { n: "07", title: "Preventive Care", img: preventive, desc: "Considered hygiene routines tailored to your mouth." },
];

export function Services() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  // move horizontally — accounting for N panels
  const x = useTransform(scrollYProgress, [0, 1], ["0%", `-${(services.length - 1) * (100 / services.length)}%`]);

  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");
    const listener = () => setIsMobile(media.matches);
    listener();
    media.addEventListener("change", listener);
    return () => media.removeEventListener("change", listener);
  }, []);

  if (isMobile) {
    return (
      <section id="services" className="bg-primary text-primary-foreground py-20 px-6 overflow-hidden">
        {/* heading */}
        <div className="mx-auto max-w-7xl mb-16">
          <p className="text-[11px] uppercase tracking-[0.22em] text-primary-foreground/60">— What we do</p>
          <h2 className="mt-3 font-mosquich-bold text-[clamp(2rem,4vw,3.4rem)] leading-[1.02] tracking-tight text-balance">
            Services, presented like products.
          </h2>
        </div>

        {/* vertical layout */}
        <div className="mx-auto max-w-7xl flex flex-col gap-20">
          {services.map((s) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.7 }}
              className="relative grid grid-cols-1 items-center gap-8 md:grid-cols-2 border-b border-white/10 pb-16 last:border-0 last:pb-0"
            >
              <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full max-w-[520px] justify-self-center overflow-hidden rounded-[2rem] ring-1 ring-white/10">
                <img
                  src={s.img}
                  alt={s.title}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
              </div>
              <div className="max-w-md">
                <p className="font-display text-sm text-accent">{s.n} / 07</p>
                <h3 className="mt-4 font-mosquich-bold text-3xl leading-[1.1] tracking-tight text-balance">
                  {s.title}
                </h3>
                <p className="mt-4 text-[14.5px] leading-relaxed text-primary-foreground/70">
                  {s.desc}
                </p>
                <a
                  href="#book"
                  className="magnetic-btn mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs font-semibold text-primary hover:shadow-glow"
                >
                  Discuss treatment →
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      id="services"
      ref={ref}
      className="relative bg-primary text-primary-foreground"
      style={{ height: `${services.length * 100}vh` }}
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* heading overlay */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 mx-auto max-w-7xl px-6 pt-10">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-primary-foreground/60">— What we do</p>
              <h2 className="mt-3 font-mosquich-bold text-[clamp(2rem,4vw,3.4rem)] leading-[1.02] tracking-tight text-balance">
                Services, presented like products.
              </h2>
            </div>
            <p className="hidden md:block text-xs text-primary-foreground/60">
              Scroll ↓ to glide through
            </p>
          </div>
        </div>

        <motion.div
          style={{ x, width: `${services.length * 100}%` }}
          className="flex h-full"
        >
          {services.map((s) => (
            <div
              key={s.n}
              className="relative grid h-full shrink-0 grid-cols-1 items-center gap-12 px-6 md:grid-cols-2 md:px-20"
              style={{ width: `${100 / services.length}%` }}
            >
              <div className="relative aspect-[4/5] w-full max-w-[520px] justify-self-center overflow-hidden rounded-[2rem] ring-1 ring-white/10">
                <img
                  src={s.img}
                  alt={s.title}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
              </div>
              <div className="max-w-md">
                <p className="font-display text-sm text-accent">{s.n} / 07</p>
                <h3 className="mt-4 font-mosquich-bold text-[clamp(2.4rem,5vw,4.5rem)] leading-[1] tracking-tight text-balance">
                  {s.title}
                </h3>
                <p className="mt-6 text-[15px] leading-relaxed text-primary-foreground/70">
                  {s.desc}
                </p>
                <a
                  href="#book"
                  className="magnetic-btn mt-10 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm text-primary hover:shadow-glow"
                >
                  Discuss treatment →
                </a>
              </div>
            </div>
          ))}
        </motion.div>

        {/* progress bar */}
        <div className="absolute bottom-8 left-1/2 z-10 h-[2px] w-[280px] -translate-x-1/2 overflow-hidden rounded-full bg-white/10">
          <motion.div
            style={{ scaleX: scrollYProgress, transformOrigin: "0% 50%" }}
            className="h-full w-full bg-accent"
          />
        </div>
      </div>
    </section>
  );
}
