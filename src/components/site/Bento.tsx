import { motion } from "framer-motion";
import { Cpu, UserRound, Heart, Sparkles, Clock, Users } from "lucide-react";

const cards = [
  { icon: Cpu, title: "Advanced Technology", desc: "3D imaging, intra-oral scanning, digital smile design.", className: "md:col-span-2 md:row-span-2", featured: true, bg: "bg-gradient-to-br from-white/80 via-[#f8fafc]/90 to-[#f1f5f9]/80" },
  { icon: UserRound, title: "Experienced Dentist", desc: "15+ years across implants, orthodontics, aesthetics.", className: "md:col-span-2", bg: "bg-gradient-to-br from-[#e0f2fe] to-[#bae6fd]" },
  { icon: Heart, title: "Patient-First Care", desc: "Plans built around your comfort, schedule and goals.", bg: "bg-gradient-to-br from-[#fce7f3] to-[#fbcfe8]" },
  { icon: Sparkles, title: "Sterilized Environment", desc: "Hospital-grade protocols, transparently followed.", bg: "bg-gradient-to-br from-[#d1fae5] to-[#a7f3d0]" },
  { icon: Clock, title: "Minimal Waiting", desc: "Appointments respected to the minute.", bg: "bg-gradient-to-br from-[#fef9c3] to-[#fef08a]" },
  { icon: Users, title: "Friendly Staff", desc: "A team that remembers your name and your story.", className: "md:col-span-2", bg: "bg-gradient-to-br from-[#ede9fe] to-[#ddd6fe]" },
];

export function Bento() {
  return (
    <section id="why" className="relative py-28 md:py-36">
      <div className="absolute inset-0 -z-10 bg-mesh opacity-50" />
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-14 max-w-3xl">
          <p className="text-xs uppercase tracking-[0.22em] text-ink-soft">— Why patients choose us</p>
          <h2 className="mt-4 font-mosquich-italic text-[clamp(2.2rem,4.4vw,4rem)] leading-[1.02] tracking-tight text-balance">
            Six small reasons.
            <br />
            <span className="italic text-ink-soft">One bigger feeling.</span>
          </h2>
        </div>

        <div className="grid auto-rows-[180px] grid-cols-1 gap-4 md:grid-cols-4 md:auto-rows-[200px]">
          {cards.map((c, i) => {
            const Icon = c.icon;
            return (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.6, delay: i * 0.07 }}
                className={`group relative overflow-hidden rounded-[1.6rem] p-7 ${c.className ?? ""} ${c.bg ?? "bg-card"} border border-border hover:shadow-soft transition-all duration-500`}
              >
                {c.featured && (
                  <>
                    <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-accent/40 blur-3xl" />
                    <div className="absolute -bottom-24 -left-10 h-64 w-64 rounded-full bg-lavender/60 blur-3xl" />
                  </>
                )}
                <div className="relative flex h-full flex-col justify-between">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-primary/5 ring-1 ring-primary/10">
                    <Icon className="h-5 w-5 text-primary" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className={`font-display ${c.featured ? "text-3xl md:text-4xl" : "text-xl"} text-ink leading-tight tracking-tight`}>
                      {c.title}
                    </h3>
                    <p className={`mt-2 ${c.featured ? "text-[15px] max-w-sm" : "text-sm"} text-ink-soft leading-relaxed`}>
                      {c.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
