import { MapPin, Navigation, Phone, MessageCircle, Clock } from "lucide-react";

export function Location() {
  return (
    <section className="relative h-[680px] w-full overflow-hidden">
      {/* map */}
      <iframe
        title="V.R. Dental Care location"
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        className="absolute inset-0 h-full w-full grayscale-[40%] contrast-[0.95]"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3636.8065554611!2d82.21168809999999!3d16.7325548!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a37f5629e08049d%3A0x57e44639afd7d3a6!2sV.R.%20Dental%20Care%20%26%20Dental%20implant%20centre!5e1!3m2!1sen!2sin!4v1781880834871!5m2!1sen!2sin"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-background/30" />

      <div className="relative mx-auto flex h-full max-w-7xl items-center px-6">
        <div className="w-full max-w-md rounded-[2rem] glass p-8 shadow-glow">
          <p className="text-xs uppercase tracking-[0.22em] text-ink-soft">— Find us</p>
          <h3 className="mt-4 font-display text-3xl tracking-tight text-ink">
            Walk in. Or roll up.
          </h3>
          <p className="mt-3 text-sm text-ink-soft leading-relaxed">
            V.R. Dental Care & Dental Implant Centre<br/>Main Road, Your City — 000 000
          </p>

          {/* Hours */}
          <div className="mt-6 rounded-2xl bg-card/70 ring-1 ring-border overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border">
              <Clock className="h-4 w-4 text-primary" strokeWidth={1.5} />
              <p className="text-[12px] font-medium text-ink uppercase tracking-widest">Clinic Hours</p>
            </div>
            <div className="divide-y divide-border/60">
              {[
                { day: "Monday",    hours: "9 AM – 8 PM" },
                { day: "Tuesday",   hours: "9 AM – 8 PM" },
                { day: "Wednesday", hours: "9 AM – 8 PM" },
                { day: "Thursday",  hours: "9 AM – 8 PM" },
                { day: "Friday",    hours: "9 AM – 8 PM" },
                { day: "Saturday",  hours: "9 AM – 8 PM" },
                { day: "Sunday",    hours: "Closed" },
              ].map(({ day, hours }) => {
                const today = new Date().toLocaleDateString("en-US", { weekday: "long" });
                const isToday = day === today;
                const isClosed = hours === "Closed";
                return (
                  <div
                    key={day}
                    className={`flex justify-between items-center px-4 py-2 text-[12px] transition ${
                      isToday ? "bg-primary/10" : ""
                    }`}
                  >
                    <span className={`font-medium ${isToday ? "text-primary" : "text-ink"}`}>
                      {day}{isToday && <span className="ml-1.5 text-[10px] bg-primary/20 text-primary px-1.5 py-0.5 rounded-full">Today</span>}
                    </span>
                    <span className={isClosed ? "text-red-400 font-medium" : "text-ink-soft"}>
                      {hours}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-3">
            <Action icon={Navigation} label="Directions" />
            <Action icon={Phone} label="Call" />
            <Action icon={MessageCircle} label="WhatsApp" />
          </div>

          <a href="#book" className="mt-6 inline-flex items-center gap-2 text-sm text-ink hover:gap-3 transition-all">
            <MapPin className="h-4 w-4" strokeWidth={1.5}/> Schedule a tour →
          </a>
        </div>
      </div>
    </section>
  );
}

function Action({ icon: Icon, label }: { icon: any; label: string }) {
  return (
    <button className="group flex flex-col items-center gap-2 rounded-xl border border-border bg-card/70 p-3 text-xs text-ink-soft transition hover:border-primary/40 hover:bg-card hover:text-ink">
      <Icon className="h-4 w-4" strokeWidth={1.5}/>
      {label}
    </button>
  );
}
