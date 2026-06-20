import { Star } from "lucide-react";

const reviews = [
  { name: "Priya S.", text: "The most calm, premium dental visit I've ever had. Painless and beautifully designed." },
  { name: "Rohit M.", text: "Implant felt effortless. The team explains every step before they do it." },
  { name: "Aanya R.", text: "Got my full smile design here. Genuinely life-changing." },
  { name: "Vikram T.", text: "Spotless clinic, modern equipment and a doctor who actually listens." },
  { name: "Nisha B.", text: "My kids actually look forward to dental visits now." },
  { name: "Karan D.", text: "Booked for whitening, left with a smile design plan. No pressure, just guidance." },
  { name: "Meera A.", text: "Best clinic in the area. Hands down." },
  { name: "Suresh P.", text: "Exceptional service from start to finish. Truly world-class." },
  { name: "Divya K.", text: "Friendly, professional and incredibly gentle. Love this place!" },
];

const row1 = reviews.slice(0, 5);
const row2 = reviews.slice(4);

export function Reviews() {
  return (
    <section className="relative overflow-hidden py-28 md:py-36">
      <div className="absolute inset-0 -z-10 bg-mesh opacity-60" />

      <div className="mx-auto max-w-7xl px-6 mb-14">
        <p className="text-xs uppercase tracking-[0.22em] text-ink-soft">— On Google</p>
        <h2 className="mt-4 font-mosquich-italic text-[clamp(2.2rem,4.6vw,4.2rem)] leading-[1.02] tracking-tight text-balance">
          158+ five-star reviews,
          <br />
          <span className="italic text-ink-soft">from happy smiles.</span>
        </h2>
      </div>

      {/* Marquee rows */}
      <div className="flex flex-col gap-4 select-none">
        {/* Row 1 — scrolls left */}
        <MarqueeRow reviews={[...row1, ...row1, ...row1]} direction="left" speed={35} />
        {/* Row 2 — scrolls right */}
        <MarqueeRow reviews={[...row2, ...row2, ...row2]} direction="right" speed={28} />
      </div>

      {/* fade edges */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-surface to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-surface to-transparent z-10" />

      <style>{`
        @keyframes marquee-left {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marquee-right {
          0%   { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        .marquee-left  { animation: marquee-left  var(--dur) linear infinite; }
        .marquee-right { animation: marquee-right var(--dur) linear infinite; }
        .marquee-track:hover .marquee-left,
        .marquee-track:hover .marquee-right { animation-play-state: paused; }
      `}</style>
    </section>
  );
}

function MarqueeRow({ reviews, direction, speed }: { reviews: Review[]; direction: "left" | "right"; speed: number }) {
  return (
    <div className="marquee-track overflow-hidden">
      <div
        className={direction === "left" ? "marquee-left" : "marquee-right"}
        style={{ "--dur": `${speed}s`, display: "flex", gap: "1rem", width: "max-content" } as React.CSSProperties}
      >
        {reviews.map((r, i) => (
          <Card key={`${r.name}-${i}`} r={r} />
        ))}
      </div>
    </div>
  );
}

type Review = { name: string; text: string };

function Card({ r }: { r: Review }) {
  return (
    <div className="w-72 flex-shrink-0 rounded-2xl glass p-5 shadow-card transition hover:-translate-y-1 hover:shadow-soft cursor-default">
      <div className="flex items-center gap-2">
        <div className="grid h-8 w-8 flex-shrink-0 place-items-center rounded-full bg-lavender text-[11px] font-medium text-ink">
          {r.name.split(" ").map(n => n[0]).join("")}
        </div>
        <div>
          <p className="text-[12px] font-medium text-ink leading-tight">{r.name}</p>
          <div className="flex">
            {[0, 1, 2, 3, 4].map((i) => (
              <Star key={i} className="h-2.5 w-2.5 fill-accent text-accent" strokeWidth={0} />
            ))}
          </div>
        </div>
      </div>
      <p className="mt-3 text-[13px] leading-relaxed text-ink-soft">"{r.text}"</p>
    </div>
  );
}
