import { createFileRoute, Link } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { motion } from "framer-motion";
import { FileText, Image, Newspaper, Download } from "lucide-react";

export const Route = createFileRoute("/press")({
  head: () => ({
    meta: [
      { title: "Press — V.R. Dental Care & Dental Implant Centre" },
      { name: "description", content: "Media resources, news coverage, and press releases from V.R. Dental Care." },
    ],
  }),
  component: PressPage,
});

const articles = [
  {
    source: "The Dental Tribune",
    date: "June 2026",
    title: "V.R. Dental Care Introduces AI-Driven Smile Design Workflows",
    desc: "A closer look at how modern technological integrations are improving treatment predictability and reducing dental anxiety in clinical setups.",
    link: "#"
  },
  {
    source: "Healthcare Excellence India",
    date: "April 2026",
    title: "15 Years of Patient-First Ethics: Dr. V.R. Honoured",
    desc: "An interview highlighting the history, growth, and hospital-grade sterilization protocols driving patient trust at the clinic.",
    link: "#"
  },
  {
    source: "Modern Clinician Journal",
    date: "January 2026",
    title: "Redefining the Dental Atmosphere: Ambient Calm as a Treatment Metric",
    desc: "How architecture and ambient room design are lowering cortisol levels in patients undergoing complex dental implant restorations.",
    link: "#"
  }
];

function PressPage() {
  return (
    <main className="bg-background text-ink">
      <Nav />

      {/* Hero */}
      <section className="relative overflow-hidden pt-40 pb-24">
        <div className="absolute inset-0 -z-10 bg-mesh opacity-60" />
        <div className="mx-auto max-w-7xl px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }}>
            <p className="text-xs uppercase tracking-[0.22em] text-ink-soft">— Newsroom & Resources</p>
            <h1 className="mt-5 font-mosquich-italic text-[clamp(3rem,7vw,6.5rem)] leading-[0.96] tracking-tight max-w-4xl">
              V.R. Dental Care<br />
              <span className="italic text-ink-soft">in the press.</span>
            </h1>
            <p className="mt-8 max-w-xl text-[16px] leading-relaxed text-ink-soft">
              Stay up to date with our latest achievements, news articles, and press resources. Here you can find our stories, interviews, and media kits.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured News */}
      <section className="py-20 border-t border-border">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="font-display text-2xl text-ink mb-12 flex items-center gap-2">
            <Newspaper className="h-5 w-5 text-primary" /> Recent Press Coverage
          </h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {articles.map((art, i) => (
              <motion.div
                key={art.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="rounded-[1.6rem] border border-border bg-card p-7 hover:shadow-soft transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-center text-[12px] text-ink-soft mb-4">
                    <span className="font-medium text-primary">{art.source}</span>
                    <span>{art.date}</span>
                  </div>
                  <h3 className="font-display text-lg text-ink leading-tight mb-3">{art.title}</h3>
                  <p className="text-sm text-ink-soft leading-relaxed">{art.desc}</p>
                </div>
                <a href={art.link} className="mt-6 inline-flex items-center gap-1.5 text-xs text-primary font-medium hover:gap-2.5 transition-all">
                  Read article →
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Media Kit */}
      <section className="py-24 border-t border-border bg-primary/5">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.2fr] items-center">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-ink-soft">— Brand Assets</p>
              <h2 className="mt-4 font-display text-3xl tracking-tight text-ink">
                Media Kit & Press Resources
              </h2>
              <p className="mt-4 text-sm text-ink-soft leading-relaxed">
                Need high-resolution clinic photos, logos, or team bios for a publication? You can download our full press assets package below. For individual media requests, please get in touch.
              </p>
              <button className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm text-primary-foreground hover:shadow-glow transition">
                <Download className="h-4 w-4" /> Download Assets (.ZIP)
              </button>
            </div>
            
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-2xl glass p-6 flex items-start gap-4">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10">
                  <Image className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-display text-base text-ink">Clinic Photography</h4>
                  <p className="mt-1 text-xs text-ink-soft">Interior, lounge & labs (15 MB)</p>
                </div>
              </div>
              
              <div className="rounded-2xl glass p-6 flex items-start gap-4">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10">
                  <FileText className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-display text-base text-ink">Brand Guidelines</h4>
                  <p className="mt-1 text-xs text-ink-soft">Logos, colors & fonts PDF (3 MB)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
