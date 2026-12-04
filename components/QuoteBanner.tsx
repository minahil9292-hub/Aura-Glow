import Image from "next/image";
import Reveal from "@/components/Reveal";
import QuoteBannerPlay from "@/components/QuoteBannerPlay";

export default function QuoteBanner() {
  return (
    <section className="relative w-full min-h-[420px] md:min-h-[520px] lg:min-h-[600px] overflow-hidden flex items-center justify-center text-center">
      {/* Background image — fully sharp, no blur/zoom/opacity */}
      <Image
        src="/images/quote-banner.jpg"
        alt="Woman relaxing during a professional head and facial massage at Aura Glow"
        fill
        sizes="100vw"
        quality={90}
        loading="lazy"
        className="object-cover object-[35%_40%] md:object-[50%_40%]"
      />

      {/* Light, even lavender tint — photo stays natural and bright */}
      <div className="absolute inset-0 z-0 bg-[#30263D]/35" />
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#7952A3]/10 to-[#30263D]/20" />

      {/* Content */}
      <div className="relative z-20 max-w-3xl px-5 md:px-6 py-16">
        <Reveal>
          <h2 className="text-white text-3xl md:text-4xl lg:text-5xl font-serif font-bold leading-tight [text-shadow:0_2px_12px_rgba(0,0,0,0.35)]">
            Beauty is like being comfortable in your skin.
          </h2>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="mt-5 text-white/90 text-base md:text-lg leading-relaxed max-w-2xl mx-auto [text-shadow:0_2px_12px_rgba(0,0,0,0.35)]">
            At Aura Glow, we believe beautiful skin begins with personalized care. Discover our approach to
            advanced skincare and treatments designed to help you feel confident in your skin.
          </p>
        </Reveal>
        <Reveal delay={0.3} className="flex justify-center">
          <QuoteBannerPlay />
        </Reveal>
      </div>
    </section>
  );
}