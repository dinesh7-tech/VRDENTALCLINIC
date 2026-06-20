import { createFileRoute, Link } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { motion } from "framer-motion";
import { Sofa, Microscope, Smile, Sparkles } from "lucide-react";

export const Route = createFileRoute("/tour")({
  head: () => ({
    meta: [
      { title: "Clinic Tour — V.R. Dental Care & Dental Implant Centre" },
      { name: "description", content: "Take a virtual tour of V.R. Dental Care — a clinic designed to feel calm, modern and welcoming." },
    ],
  }),
  component: TourPage,
});

const spaces = [
  {
    icon: Sofa,
    name: "The Waiting Lounge",
    desc: "No cold plastic chairs. Our lounge is designed for calm — soft lighting, curated reading and a space that doesn't feel like a clinic.",
    color: "bg-[#e0f2fe]",
  },
  {
    icon: Microscope,
    name: "Treatment Suites",
    desc: "Each suite is equipped with the latest dental technology — 3D imaging, intra-oral cameras and digital workflow tools — in an environment that feels serene.",
    color: "bg-[#d1fae5]",
  },
  {
    icon: Sparkles,
    name: "Sterilisation Room",
    desc: "Hospital-grade sterilisation protocols, open to view. We believe transparency builds trust, so we hide nothing.",
    color: "bg-[#fce7f3]",
  },
  {
    icon: Smile,
    name: "Smile Design Studio",
    desc: "Our dedicated digital smile design station lets you see your new smile before we even begin. Visualise, refine, approve.",
    color: "bg-[#ede9fe]",
  },
];

function TourPage() {
  return (
    <main className="bg-background text-ink">
      <Nav />

      {/* Hero */}
      <section className="relative overflow-hidden pt-40 pb-24">
        <div className="absolute inset-0 -z-10 bg-mesh opacity-60" />
        <div className="mx-auto max-w-7xl px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }}>
            <p className="text-xs uppercase tracking-[0.22em] text-ink-soft">— Clinic tour</p>
            <h1 className="mt-5 font-mosquich-italic text-[clamp(3rem,7vw,6.5rem)] leading-[0.96] tracking-tight max-w-4xl">
              A space designed<br />
              <span className="italic text-ink-soft">around calm.</span>
            </h1>
            <p className="mt-8 max-w-xl text-[16px] leading-relaxed text-ink-soft">
              We believe the environment is part of the treatment. Every corner of V.R. Dental Care is considered — from the light in the lounge to the view from the chair.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Spaces grid */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {spaces.map((space, i) => {
              const Icon = space.icon;
              return (
                <motion.div
                  key={space.name}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: i * 0.1 }}
                  className={`rounded-[2rem] ${space.color} p-10 flex flex-col gap-6`}
                >
                  <div className="grid h-14 w-14 place-items-center rounded-2xl bg-white/60 shadow-sm">
                    <Icon className="h-6 w-6 text-primary" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h2 className="font-display text-2xl text-ink">{space.name}</h2>
                    <p className="mt-3 text-[15px] text-ink-soft leading-relaxed">{space.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Virtual tour prompt */}
      <section className="py-24 border-t border-border">
        <div className="mx-auto max-w-7xl px-6 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="max-w-lg">
            <h2 className="font-display text-[clamp(2rem,4vw,3.4rem)] leading-tight tracking-tight text-ink">
              Nothing beats seeing it<br /><span className="italic text-ink-soft">in person.</span>
            </h2>
            <p className="mt-5 text-sm text-ink-soft leading-relaxed">
              Walk in for a free clinic tour — no appointment required during our open hours. Or book a consultation and experience it yourself.
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row">
            <a
              href={`https://wa.me/919121292306?text=${encodeURIComponent("Hi! I'd like to schedule a clinic tour.")}`}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-[#25D366] px-7 py-3.5 text-sm text-white font-medium hover:bg-[#1ebe5d] transition"
            >
              WhatsApp for a tour
            </a>
            <Link to="/" hash="book" className="rounded-full border border-border px-7 py-3.5 text-sm text-ink hover:bg-card transition">
              Book a visit
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
