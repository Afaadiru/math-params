"use client";

import { motion } from "framer-motion";

export function ComingSoonSection() {
  return (
    <section className="relative min-h-svh w-full overflow-hidden bg-[#0A0A0B] flex flex-col items-center justify-center text-white">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="z-10 text-center"
      >
        <h2 className="font-serif text-[clamp(3rem,10vw,10rem)] leading-[0.95] tracking-[-0.02em]">
          Coming soon.
        </h2>
      </motion.div>

      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, delay: 0.5 }}
        className="absolute bottom-8 flex w-full flex-col gap-2 text-center"
      >
        <p className="font-sans text-sm uppercase tracking-widest text-white/30">
          Math Params &copy; 2026
        </p>
        <p className="font-sans text-xs text-white/20">
          Built for fun after finals.
        </p>
      </motion.footer>
    </section>
  );
}
