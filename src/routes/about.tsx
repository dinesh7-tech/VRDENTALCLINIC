import { createFileRoute, Link } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { motion } from "framer-motion";
import { Award, Heart, Shield, Clock } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — V.R. Dental Care & Dental Implant Centre" },
      { name: "description", content: "Learn about V.R. Dental Care — our story, philosophy and 15+ years of trusted dental excellence." },
    ],
  }),
  component: AboutPage,
});

const values = [
  { icon: Heart, title: "Patient-First", desc: "Every decision is made with your comfort and goals in mind, not a checklist." },
  { icon: Shield, title: "Transparency", desc: "We explain everything before we do it. No surprises, no hidden costs." },
  { icon: Award, title: "Excellence", desc: "15+ years of refining our craft across implants, aesthetics and orthodontics." },
  { icon: Clock, title: "Respect for Time", desc: "We value yours. Appointments run on time, every time." },
];

function AboutPage() {
  return (
    <main className="bg-background text-ink">
      <Nav />

      {/* Hero */}
      <section className="relative overflow-hidden pt-40 pb-28">
        <div className="absolute inset-0 -z-10 bg-mesh opacity-60" />
        <div className="mx-auto max-w-7xl px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }}>
            <p className="text-xs uppercase tracking-[0.22em] text-ink-soft">— Our story</p>
            <h1 className="mt-5 font-mosquich-italic text-[clamp(3rem,7vw,6.5rem)] leading-[0.96] tracking-tight text-balance max-w-4xl">
              Built on trust.<br />
              <span className="italic text-ink-soft">Shaped by smiles.</span>
            </h1>
            <p className="mt-8 max-w-xl text-[16px] leading-relaxed text-ink-soft">
              V.R. Dental Care & Dental Implant Centre was founded with a simple belief — that dentistry should feel calm, honest and beautifully done. Over 15 years, we've built a practice that thousands of patients call their own.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 border-y border-border">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-xs uppercase tracking-[0.22em] text-ink-soft mb-12">— What we stand for</p>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="rounded-[1.6rem] glass p-7 shadow-card"
                >
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 mb-5">
                    <Icon className="h-5 w-5 text-primary" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-display text-xl text-ink">{v.title}</h3>
                  <p className="mt-2 text-sm text-ink-soft leading-relaxed">{v.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Story prose */}
      <section className="py-28">
        <div className="mx-auto max-w-3xl px-6">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <h2 className="font-display text-[clamp(2rem,4vw,3.4rem)] leading-tight tracking-tight text-ink mb-8">
              A clinic that feels like <span className="italic text-ink-soft">home.</span>
            </h2>
            <div className="space-y-5 text-[15.5px] leading-[1.75] text-ink-soft">
              <p>We started small — a single chair, one doctor and an obsession with getting every detail right. Today, V.R. Dental Care spans a full suite of modern treatments, delivered from a clinic designed to feel nothing like a clinic.</p>
              <p>Every element of your visit — from the ambient light to the way we explain your X-ray — is considered. We believe the environment shapes the experience as much as the treatment itself.</p>
              <p>Our team continues to train in the latest techniques in implantology, digital smile design and minimally invasive care. We don't just keep up with dentistry. We lead it, quietly.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="mx-auto max-w-7xl px-6 flex flex-col md:flex-row items-center justify-between gap-8">
          <h2 className="font-display text-3xl md:text-4xl tracking-tight">Ready to meet the team?</h2>
          <div className="flex gap-4">
            <Link to="/our-team" className="rounded-full border border-primary-foreground/30 px-6 py-3 text-sm hover:bg-primary-foreground/10 transition">Meet the team →</Link>
            <Link to="/" hash="book" className="rounded-full bg-primary-foreground text-primary px-6 py-3 text-sm font-medium hover:opacity-90 transition">Book a visit</Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
