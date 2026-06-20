import { motion } from "framer-motion";
import { useState, useRef } from "react";
import { Mail, Phone, MapPin, Check, MessageCircle } from "lucide-react";

// ✅ Replace with your WhatsApp number (with country code, no + or spaces)
const WHATSAPP_NUMBER = "919121292306";

const services = ["Consultation", "Implants", "Smile Design", "Whitening", "Braces", "Kids"];

export function Booking() {
  const [sent, setSent] = useState(false);
  const [selectedService, setSelectedService] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  return (
    <section id="book" className="relative overflow-hidden py-28 md:py-36">
      <div className="absolute inset-0 -z-10 bg-mesh opacity-70" />
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.9 }}
          className="grid grid-cols-1 overflow-hidden rounded-[2rem] glass shadow-glow lg:grid-cols-[1fr_1.1fr]"
        >
          {/* LEFT */}
          <div className="relative bg-primary p-10 text-primary-foreground md:p-14">
            <div className="absolute -bottom-32 -right-20 h-80 w-80 rounded-full bg-accent/30 blur-3xl" />
            <p className="text-xs uppercase tracking-[0.22em] text-primary-foreground/60">— Book a visit</p>
            <h2 className="mt-5 font-display text-[clamp(2rem,3.6vw,3.4rem)] leading-[1.02] tracking-tight text-balance">
              Begin with a calm,<br/>private consultation.
            </h2>
            <p className="mt-6 max-w-md text-[14.5px] leading-relaxed text-primary-foreground/70">
              No pressure, no upsell. Just an honest conversation about your
              teeth, your goals, and what your options actually look like.
            </p>

            <div className="mt-12 space-y-5 text-sm">
              <div className="flex items-start gap-3"><Phone className="mt-0.5 h-4 w-4 text-accent" strokeWidth={1.5}/><div><p className="text-primary-foreground/60 text-xs uppercase tracking-wider">Call</p><p>+91 00000 00000</p></div></div>
              <div className="flex items-start gap-3"><Mail className="mt-0.5 h-4 w-4 text-accent" strokeWidth={1.5}/><div><p className="text-primary-foreground/60 text-xs uppercase tracking-wider">Write</p><p>hello@vrdental.care</p></div></div>
              <div className="flex items-start gap-3"><MapPin className="mt-0.5 h-4 w-4 text-accent" strokeWidth={1.5}/><div><p className="text-primary-foreground/60 text-xs uppercase tracking-wider">Visit</p><p>V.R. Dental Care & Dental Implant Centre</p></div></div>
            </div>
          </div>

          {/* RIGHT - FORM */}
          <form
            ref={formRef}
            onSubmit={(e) => {
              e.preventDefault();
              const data = new FormData(formRef.current!);
              const name    = data.get("name") as string;
              const phone   = data.get("phone") as string;
              const notes   = data.get("notes") as string;
              const service = selectedService;
              const msg = [
                `👋 *New Appointment Request*`,
                `👤 Name: ${name}`,
                `📞 Phone: ${phone}`,
                service ? `🦷 Treatment: ${service}` : "",
                notes   ? `📝 Notes: ${notes}` : "",
              ].filter(Boolean).join("\n");
              window.open(
                `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,
                "_blank"
              );
              setSent(true);
            }}
            className="bg-background p-8 md:p-14"
          >
            {sent ? (
              <div className="grid h-full place-items-center text-center">
                <div>
                  <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-accent/30">
                    <Check className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mt-6 font-display text-3xl text-ink">We'll be in touch.</h3>
                  <p className="mt-2 text-sm text-ink-soft">Your request landed safely — expect a call within the hour.</p>
                </div>
              </div>
            ) : (
              <>
                <Field label="Full name" name="name" required />
                <Field label="Phone number" name="phone" type="tel" required />
                <Field label="Email" name="email" type="email" />
                <div className="mt-6">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-ink-soft">Treatment interest</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {services.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSelectedService(s)}
                      className={`cursor-pointer rounded-full border px-4 py-2 text-[13px] transition ${
                        selectedService === s
                          ? "bg-primary text-primary-foreground border-primary"
                          : "border-border bg-card text-ink-soft hover:border-primary/40 hover:text-ink"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                  </div>
                </div>
                <Field label="Anything we should know?" name="notes" textarea />
                <button
                  type="submit"
                  className="magnetic-btn mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-4 text-sm text-white hover:shadow-glow hover:bg-[#1ebe5d] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  Book via WhatsApp
                </button>
                <p className="mt-3 text-center text-[11px] text-ink-soft">We respect your privacy. No spam. Ever.</p>
              </>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
}

function Field({ label, name, type = "text", required, textarea }: { label: string; name: string; type?: string; required?: boolean; textarea?: boolean }) {
  return (
    <label className="group relative mt-5 block">
      <span className="pointer-events-none absolute left-0 top-3 text-[13px] text-ink-soft transition-all group-focus-within:-translate-y-3 group-focus-within:text-[11px] group-focus-within:text-ink group-has-[:not(:placeholder-shown)]:-translate-y-3 group-has-[:not(:placeholder-shown)]:text-[11px] group-has-[:not(:placeholder-shown)]:text-ink">
        {label}{required && " *"}
      </span>
      {textarea ? (
        <textarea name={name} placeholder=" " rows={3} className="w-full resize-none border-b border-border bg-transparent pt-5 pb-2 text-[14.5px] text-ink outline-none transition focus:border-primary" />
      ) : (
        <input name={name} type={type} placeholder=" " required={required} className="w-full border-b border-border bg-transparent pt-5 pb-2 text-[14.5px] text-ink outline-none transition focus:border-primary" />
      )}
    </label>
  );
}
