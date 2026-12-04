import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal, { RevealImage, Float } from "@/components/Reveal";

export default function FinalCTA() {
  return (
    <section
      id="cta"
      className="scroll-mt-28 bg-background py-16 lg:py-28 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 items-center gap-12">
        {/* LEFT: content (first on mobile) */}
        <Reveal className="text-center md:text-left mb-10 lg:mb-0 order-1 lg:order-none">
          <span className="inline-block text-xs uppercase tracking-widest font-semibold text-[#7952A3] bg-[#E9DDFB] rounded-full px-4 py-1.5">
            JOIN AURA GLOW
          </span>
          <h2 className="mt-5 text-3xl md:text-4xl lg:text-5xl font-serif font-bold leading-tight text-heading">
            Treat your skin with the care it deserves.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-body max-w-xl mx-auto md:mx-0">
            Discover personalized skincare treatments designed to bring out your natural glow. Our experienced
            specialists combine modern techniques with thoughtful care to help you feel confident in your skin.
          </p>
          <Link
            href="/services"
            className="group mt-8 w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-primary-deep text-white px-8 py-4 font-semibold shadow-lg shadow-[#A77BCE]/30 transition hover:-translate-y-0.5"
          >
            Explore Treatments
            <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>

        {/* RIGHT: image collage */}
        <RevealImage className="relative w-full max-w-[460px] mx-auto lg:max-w-[520px] lg:mx-0 lg:ml-auto mt-10 lg:mt-0 mb-10 order-2 lg:order-none">
          {/* decorative blob */}
          <div className="absolute -top-8 -right-8 w-64 h-64 rounded-full bg-[#E9DDFB] blur-3xl opacity-60 -z-10" />

          <div className="relative w-full">
            {/* Big image */}
            <div className="relative aspect-[5/4] sm:aspect-[4/3] lg:aspect-[4/5] lg:max-h-[560px] w-full rounded-3xl overflow-hidden shadow-[0_20px_60px_rgba(121,82,163,0.18)]">
              <Image
                src="/images/talking-with-patient-in-clinic.jpg"
                alt="Dermatologist consulting with a patient at Aura Glow clinic"
                fill
                sizes="(min-width:1024px) 520px, (min-width:640px) 460px, 90vw"
                className="object-cover"
                style={{ objectPosition: "50% 50%" }}
              />
            </div>

            {/* Small overlapping image */}
            <div className="absolute bottom-0 right-0 translate-y-6 translate-x-0 sm:translate-x-3 lg:translate-x-6 w-[40%] max-w-[190px] aspect-square rounded-2xl border-4 border-white shadow-xl overflow-hidden z-10">
              <Image
                src="/images/woman-during-the-hydration.jpg"
                alt="Woman receiving a facial treatment at Aura Glow"
                fill
                sizes="(min-width:1024px) 208px, (min-width:640px) 184px, 90vw"
                className="object-cover"
                style={{ objectPosition: "70% 40%" }}
              />
            </div>

            {/* Floating experience card - smaller on mobile, positioned to not overlap button */}
            <Float className="absolute -top-3 left-2 sm:-left-3 z-20">
              <div className="rounded-2xl shadow-lg bg-white px-3 py-2 border border-border">
                <div className="text-xl font-serif font-bold text-[#7952A3]">10+</div>
                <div className="text-xs text-body">Years of Experience</div>
              </div>
            </Float>
          </div>
        </RevealImage>
      </div>
    </section>
  );
}