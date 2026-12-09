"use client";

import { FluidType } from "@/components/ui/fluid-type";

const markM = "M-30 -30 L-30 30 L-12 30 L-12 -8 L12 -8 L12 30 L30 30 L30 -30 Z";

export function HeroSection() {
  return (
    <section className="relative h-svh w-full overflow-hidden bg-black">
      <FluidType lines={["MathParams"]} colors={["#1e3a8a", "#22d3ee", "#7c2d12", "#f59e0b"]} aberration={60} spill={0.18} linger={1.2} swirl={1.1} outline="rgba(255,255,255,0.18)" mark={{ paths: [markM] }} className="font-bold tracking-[-0.045em]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-[7svh] text-center">
        <div style={{ animation: "fadeUp 1.2s cubic-bezier(0.22,1,0.36,1) 0.5s both" }}>
          <p className="text-sm tracking-widest text-white/40 uppercase">Made with all my heart for my twin.</p>
          <p className="mt-2 text-[15px] text-white/60">Move your cursor across the letters.</p>
        </div>
      </div>
      <style>{`@keyframes fadeUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } } @media (prefers-reduced-motion: reduce) { @keyframes fadeUp { from { opacity: 0; } } }`}</style>
    </section>
  );
}
