import { HeroSection } from "@/components/hero-section";
import { StickerSection } from "@/components/sticker-section";
import { QuizSection } from "@/components/quiz-section";
import { ComingSoonSection } from "@/components/coming-soon-section";

export default function Home() {
  return (
    <main className="bg-[#0A0A0B] text-white selection:bg-white/20">
      <div className="relative z-10">
        <HeroSection />
      </div>

      <StickerSection />
      <QuizSection />

      <ComingSoonSection />
    </main>
  );
}
