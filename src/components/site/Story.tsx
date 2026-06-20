import { motion } from "framer-motion";
import { Award, Microscope, HeartPulse } from "lucide-react";
import clinic from "@/assets/clinic-interior.jpg";

const timeline = [
  { year: "2009", text: "Founded as a single-chair practice with a quiet mission." },
  { year: "2014", text: "Introduced digital implantology, ahead of the region." },
  { year: "2019", text: "Expanded into the Dental Implant Centre we run today." },
  { year: "2024", text: "Crossed 1,000 smiles delivered. Same patients, same family." },
];

export function Story() {
  return (
    <section id="story" className="relative overflow-hidden py-28 md:py-36">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-6 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        {/* LEFT — image */}
        <div className="relative">
          <div className="relative overflow-hidden rounded-[2rem] shadow-glow">
            <motion.img
              initial={{ scale: 1.1 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              src={clinic}
              alt="V.R. Dental Care clinic interior"
              loading="lazy"
              width={1080}
              height={1440}
              className="h-[640px] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/25 via-transparent to-transparent" />
          </div>

          {/* floating labels */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-4 top-12 rounded-2xl glass p-3 pr-5 shadow-card"
          >
            <div className="flex items-center gap-2">
              <Award className="h-4 w-4 text-primary" strokeWidth={1.6} />
              <div>
                <p className="text-[10px] uppercase tracking-[0.18em] text-ink-soft">Award</p>
                <p className="text-xs text-ink">Best Implant Centre 2023</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
            className="absolute -right-4 bottom-20 rounded-2xl glass p-3 pr-5 shadow-card"
          >
            <div className="flex items-center gap-2">
              <Microscope className="h-4 w-4 text-primary" strokeWidth={1.6} />
              <div>
                <p className="text-[10px] uppercase tracking-[0.18em] text-ink-soft">Tech</p>
                <p className="text-xs text-ink">3D-guided implants</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
            className="absolute -left-2 bottom-8 rounded-2xl glass p-3 pr-5 shadow-card"
          >
            <div className="flex items-center gap-2">
              <HeartPulse className="h-4 w-4 text-primary" strokeWidth={1.6} />
              <div>
                <p className="text-[10px] uppercase tracking-[0.18em] text-ink-soft">Care</p>
                <p className="text-xs text-ink">Patient-first protocol</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* RIGHT — story */}
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-ink-soft">— Our Clinic</p>
          <h2 className="mt-5 font-display text-[clamp(2.2rem,4.4vw,4rem)] leading-[1.02] tracking-tight text-ink text-balance">
            A quieter way to do
            <br />
            <span className="italic text-ink-soft">modern dentistry.</span>
          </h2>
          <p className="mt-7 max-w-lg text-[15px] leading-relaxed text-ink-soft text-pretty">
            V.R. Dental Care started in a single room with a simple belief —
            that great dentistry should feel calm, considered, and quietly
            confident. Fifteen years on, that belief still shapes every appointment.
          </p>

          {/* timeline */}
          <div className="mt-12 space-y-0">
            {timeline.map((t, i) => (
              <motion.div
                key={t.year}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="grid grid-cols-[80px_1fr] gap-6 border-t border-border py-6"
              >
                <div className="font-display text-xl text-ink">{t.year}</div>
                <p className="text-sm leading-relaxed text-ink-soft">{t.text}</p>
              </motion.div>
            ))}
            <div className="border-t border-border" />
          </div>
        </div>
      </div>
    </section>
  );
}
