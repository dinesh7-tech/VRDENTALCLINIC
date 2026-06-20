import { motion } from "framer-motion";
import { Phone, Calendar, Star, Sparkles, ShieldCheck } from "lucide-react";
import dentist from "@/assets/dentist-hero.jpg";
import { MeshBg, Particles } from "./MeshBg";

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate min-h-screen overflow-hidden pt-28 pb-16"
    >
      <MeshBg />
      <Particles count={22} />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
        {/* LEFT */}
        <div className="relative">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs uppercase tracking-[0.18em] text-ink-soft"
          >
            <Sparkles className="h-3.5 w-3.5 text-accent" strokeWidth={1.5} />
            V.R. Dental Care & Dental Implant Centre
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="mt-6 font-display text-[clamp(2.8rem,7vw,5.8rem)] leading-[0.95] tracking-[-0.03em] text-ink text-balance"
          >
            Your Smile
            <br />
            Deserves
            <br />
            <span className="italic text-ink-soft">Exceptional</span> Care.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-7 max-w-md text-[15px] leading-relaxed text-ink-soft text-pretty"
          >
            A quiet, world-class dental practice — built around precision,
            comfort, and the people we treat like family. Fifteen years of
            craft, in one calm room.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a
              href="#book"
              className="magnetic-btn group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm text-primary-foreground hover:shadow-glow transition-shadow"
            >
              <Calendar className="h-4 w-4" strokeWidth={1.6} />
              Book Appointment
            </a>
            <a
              href="tel:+910000000000"
              className="inline-flex items-center gap-2 rounded-full glass px-6 py-3.5 text-sm text-ink hover:bg-white/80 transition"
            >
              <Phone className="h-4 w-4" strokeWidth={1.6} />
              Call the Clinic
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="mt-10 inline-flex items-center gap-3 rounded-full glass px-4 py-2"
          >
            <div className="flex">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="h-4 w-4 fill-accent text-accent" strokeWidth={0} />
              ))}
            </div>
            <span className="text-xs text-ink-soft">
              <span className="font-medium text-ink">5.0</span> · 158+ Google Reviews
            </span>
          </motion.div>
        </div>

        {/* RIGHT */}
        <div className="relative mx-auto w-full max-w-[420px] lg:max-w-[560px] lg:justify-self-end">
          {/* huge soft gradient circle */}
          <div className="absolute -inset-8 -z-10 rounded-full bg-conic blur-3xl opacity-60" />
          <div className="absolute inset-4 -z-10 rounded-full bg-lavender/70 blur-2xl" />

          {/* image — on mobile no floating cards so use simpler aspect ratio */}
          <motion.div
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full aspect-[4/5] overflow-hidden rounded-[2rem] shadow-glow ring-1 ring-white/60"
          >
            <img
              src={dentist}
              alt="Lead dentist at V.R. Dental Care"
              className="h-full w-full object-cover"
              width={1024}
              height={1280}
            />
            {/* subtle overlay tint */}
            <div className="absolute inset-0 bg-gradient-to-t from-primary/15 via-transparent to-transparent" />
          </motion.div>

          {/* floating review card top-left — hidden on mobile */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute hidden sm:block -left-10 top-10 w-56 rounded-2xl glass p-4 shadow-card"
          >
            <div className="flex items-center gap-2">
              <div className="grid h-8 w-8 place-items-center rounded-full bg-lavender text-[11px] font-medium">
                AR
              </div>
              <div>
                <p className="text-[11px] text-ink font-medium leading-tight">Aanya R.</p>
                <div className="flex">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="h-2.5 w-2.5 fill-accent text-accent" strokeWidth={0} />
                  ))}
                </div>
              </div>
            </div>
            <p className="mt-2 text-[11.5px] leading-relaxed text-ink-soft">
              "Painless implant, calm clinic — felt like a spa."
            </p>
          </motion.div>

          {/* floating satisfaction card bottom-left — hidden on mobile */}
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute hidden sm:block -left-12 bottom-16 w-52 rounded-2xl glass p-4 shadow-card"
          >
            <p className="text-[11px] uppercase tracking-[0.18em] text-ink-soft">Patient Satisfaction</p>
            <p className="mt-1 font-display text-3xl text-ink">99%</p>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-soft-gray/60">
              <div className="h-full w-[99%] rounded-full bg-gradient-to-r from-accent to-primary/70" />
            </div>
          </motion.div>

          {/* floating 15+ years badge right — hidden on mobile */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute hidden sm:block -right-8 top-24 w-44 rounded-2xl glass p-4 shadow-card"
          >
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-primary" strokeWidth={1.6} />
              <span className="text-[11px] uppercase tracking-[0.18em] text-ink-soft">Trusted</span>
            </div>
            <p className="mt-1 font-display text-3xl leading-none text-ink">15<span className="text-accent">+</span></p>
            <p className="text-[11.5px] text-ink-soft">Years of practice</p>
          </motion.div>

          {/* floating second review bottom-right — hidden on mobile */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
            className="absolute hidden sm:block -right-10 bottom-6 w-52 rounded-2xl glass p-4 shadow-card"
          >
            <p className="text-[11.5px] italic leading-relaxed text-ink-soft">
              "Best dental experience I've had. Thoughtful, gentle, modern."
            </p>
            <p className="mt-2 text-[11px] text-ink/80">— Rohit M.</p>
          </motion.div>
        </div>
      </div>

      {/* bottom edge fade */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-b from-transparent to-background" />
    </section>
  );
}
