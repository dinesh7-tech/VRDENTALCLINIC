import { createFileRoute, Link } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { motion } from "framer-motion";

export const Route = createFileRoute("/our-team")({
  head: () => ({
    meta: [
      { title: "Our Team — V.R. Dental Care & Dental Implant Centre" },
      { name: "description", content: "Meet the skilled and caring dental professionals at V.R. Dental Care." },
    ],
  }),
  component: OurTeamPage,
});

const team = [
  {
    initials: "VR",
    name: "Dr. V.R. (Chief Dentist)",
    role: "Implantologist & Smile Designer",
    exp: "15+ years",
    specialties: ["Implants", "Smile Design", "Full Mouth Rehab"],
    bio: "With over 15 years of dedicated practice, our lead dentist brings a rare blend of clinical precision and genuine warmth. Trained in advanced implantology and digital smile design, every treatment plan is crafted around you.",
  },
  {
    initials: "SK",
    name: "Dr. S. Kumar",
    role: "Orthodontist",
    exp: "10+ years",
    specialties: ["Braces", "Aligners", "Pediatric Ortho"],
    bio: "Specialising in orthodontics for all ages, Dr. Kumar believes that a straight smile is about confidence as much as alignment. Known for a gentle approach and meticulous attention to detail.",
  },
  {
    initials: "PR",
    name: "Dr. P. Reddy",
    role: "Endodontist & Cosmetic Dentist",
    exp: "8+ years",
    specialties: ["Root Canal", "Veneers", "Whitening"],
    bio: "Combining expertise in endodontics with a passion for cosmetic outcomes, Dr. Reddy ensures that every tooth saved is also a tooth that looks its best.",
  },
];

function OurTeamPage() {
  return (
    <main className="bg-background text-ink">
      <Nav />

      {/* Hero */}
      <section className="relative overflow-hidden pt-40 pb-24">
        <div className="absolute inset-0 -z-10 bg-mesh opacity-60" />
        <div className="mx-auto max-w-7xl px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }}>
            <p className="text-xs uppercase tracking-[0.22em] text-ink-soft">— The people behind your smile</p>
            <h1 className="mt-5 font-mosquich-italic text-[clamp(3rem,7vw,6.5rem)] leading-[0.96] tracking-tight max-w-4xl">
              Skilled hands.<br />
              <span className="italic text-ink-soft">Warm hearts.</span>
            </h1>
            <p className="mt-8 max-w-xl text-[16px] leading-relaxed text-ink-soft">
              Our team is small by design. Every member is chosen not just for clinical excellence, but for how they make patients feel — seen, heard and cared for.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Team cards */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.12 }}
                className="rounded-[2rem] glass overflow-hidden shadow-card"
              >
                {/* Avatar area */}
                <div className="relative bg-primary/5 flex items-center justify-center py-14">
                  <div className="h-28 w-28 rounded-full bg-primary/15 ring-4 ring-primary/20 grid place-items-center">
                    <span className="font-mosquich text-4xl text-primary">{member.initials}</span>
                  </div>
                  <div className="absolute top-4 right-4 rounded-full bg-accent/20 px-3 py-1 text-[11px] font-medium text-ink">
                    {member.exp}
                  </div>
                </div>

                <div className="p-7">
                  <h2 className="font-display text-xl text-ink leading-tight">{member.name}</h2>
                  <p className="mt-1 text-sm text-primary font-medium">{member.role}</p>
                  <p className="mt-4 text-[13.5px] text-ink-soft leading-relaxed">{member.bio}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {member.specialties.map((s) => (
                      <span key={s} className="rounded-full bg-card border border-border px-3 py-1 text-[12px] text-ink-soft">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 border-t border-border">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h2 className="font-display text-3xl text-ink">Come say hello in person.</h2>
          <p className="mt-3 text-ink-soft text-sm">Book a consultation and meet the team face to face.</p>
          <Link to="/" hash="book" className="mt-8 inline-flex rounded-full bg-primary px-8 py-3.5 text-sm text-primary-foreground hover:shadow-glow transition">
            Book a visit →
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
