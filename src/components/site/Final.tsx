import { motion } from "framer-motion";

export function Final() {
  return (
    <section className="relative overflow-hidden bg-primary py-32 text-primary-foreground md:py-44">
      {/* animated gradient lights */}
      <div className="absolute -top-40 left-1/2 -z-0 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-accent/30 blur-3xl animate-pulse" />
      <div className="absolute bottom-[-200px] left-[10%] -z-0 h-[400px] w-[400px] rounded-full bg-lavender/25 blur-3xl" />
      <div className="absolute bottom-[-160px] right-[8%] -z-0 h-[420px] w-[420px] rounded-full bg-accent/25 blur-3xl" />

      <div className="relative mx-auto max-w-5xl px-6 text-center">
        <motion.p
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-xs uppercase tracking-[0.3em] text-primary-foreground/50"
        >
          — Your next chapter starts here
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 font-display text-[clamp(2.6rem,7vw,6.5rem)] leading-[0.98] tracking-[-0.03em] text-balance"
        >
          Experience dental care
          <br />
          <span className="italic text-accent">you can trust.</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mx-auto mt-8 max-w-xl text-[15px] leading-relaxed text-primary-foreground/65"
        >
          Book a private consultation today. We'll take it slowly,
          explain everything, and start only when you're ready.
        </motion.p>
        <motion.a
          href="#book"
          initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="magnetic-btn mt-12 inline-flex items-center gap-3 rounded-full bg-accent px-9 py-5 text-sm text-primary hover:shadow-glow"
        >
          Book your appointment
          <span aria-hidden>→</span>
        </motion.a>
      </div>
    </section>
  );
}
