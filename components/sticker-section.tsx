"use client";

import { StickerFlood } from "@/components/ui/sticker-flood";
import { motion } from "framer-motion";

export function StickerSection() {
  return (
    <section className="relative h-svh w-full overflow-hidden bg-[#0A0A0B] text-white">
      <div className="pointer-events-none absolute inset-x-0 top-[20svh] z-0 flex justify-center px-[5vw] text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        >
          <h2 className="text-[clamp(2.5rem,8vw,8rem)] leading-[0.95] font-medium tracking-[-0.04em]">
            Finals are over,
            <br />
            <span className="text-white/40">Time to play.</span>
          </h2>
        </motion.div>
      </div>

      <StickerFlood look="stickers" fill={0.3} size={0.085} className="relative z-10" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: "easeOut", delay: 0.8 }}
        className="pointer-events-none absolute inset-x-0 bottom-8 z-20 flex flex-col items-center gap-2 text-center"
      >
        <p className="text-sm tracking-widest text-white/50 uppercase">Move or Hold Your Cursor</p>
        <p className="text-xs text-white/30">To pour out stickers</p>
      </motion.div>
    </section>
  );
}
