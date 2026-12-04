import Image from "next/image";
import Link from "next/link";
import { ClipboardCheck, ShieldCheck, ArrowRight } from "lucide-react";
import Reveal, { RevealImage } from "@/components/Reveal";

export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-28 bg-background max-w-7xl mx-auto px-6 py-20 lg:py-28 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center"
    >
      {/* LEFT: image collage (order first on mobile) */}
      <RevealImage className="relative order-1 lg:order-none">
        {/* decorative lavender blob */}
        <div className="absolute -top-10 -left-10 w-64 h-64 rounded-full bg-lavender-light/70 blur-2xl -z-10" />

        <div className="relative mx-auto max-w-md lg:max-w-none overflow-visible mb-10">
          {/* Big image */}
          <div className="relative aspect-[5/6] w-full rounded-3xl overflow-hidden shadow-[0_20px_45px_-20px_rgba(167,123,206,0.5)]">
            <Image
              src="/images/talking-with-patient-in-clinic.jpg"
              alt="Dermatologist consulting with a patient at Aura Glow clinic"
              fill
              sizes="(min-width:1024px) 45vw, 100vw"
              className="object-cover"
              style={{ objectPosition: "50% 50%" }}
              priority
            />
          </div>

          {/* Small overlapping image */}
          <div className="absolute -bottom-8 -right-2 lg:-right-8 w-[45%] aspect-square rounded-3xl overflow-hidden border-4 border-white shadow-xl z-10">
            <Image
              src="/images/woman-during-the-hydration.jpg"
              alt="Woman receiving a hydrating facial treatment"
              fill
              sizes="(min-width:1024px) 20vw, 45vw"
              className="object-cover"
              style={{ objectPosition: "70% 40%" }}
            />
          </div>

          {/* Floating experience card */}
          <Reveal delay={0.2} className="absolute -top-6 -left-2 lg:-left-6">
            <div className="bg-white rounded-2xl shadow-lg px-5 py-4 border border-border">
              <div className="text-3xl font-serif font-bold text-primary-deep">10+</div>
              <div className="text-sm text-body">Years of Experience</div>
            </div>
          </Reveal>
        </div>
      </RevealImage>

      {/* RIGHT: content */}
      <Reveal delay={0.1} className="order-2 lg:order-none">
        <span className="inline-block text-xs tracking-widest font-semibold text-primary-deep bg-lavender-light rounded-full px-4 py-1.5">
          WHO WE ARE
        </span>
        <h2 className="mt-5 text-4xl lg:text-5xl font-serif font-bold leading-tight text-heading">
          Because beauty is the reflection of an attitude.
        </h2>
        <p className="mt-6 text-lg leading-relaxed text-body">
          At Aura Glow, we believe everyone deserves to feel confident in their own skin. Our clinic combines
          medical expertise with luxury care to deliver transformative results in a warm, welcoming environment.
        </p>

        <div className="mt-8 space-y-6">
          <div className="flex gap-4">
            <div className="w-12 h-12 shrink-0 rounded-xl bg-lavender-soft border border-border flex items-center justify-center text-primary-deep">
              <ClipboardCheck size={24} />
            </div>
            <div>
              <h3 className="font-sans font-semibold text-lg text-heading">Professional Service</h3>
              <p className="mt-1 text-sm leading-relaxed text-body">
                Experience thoughtful, personalized care from consultation to treatment. Our team focuses on your
                comfort, safety, and individual skincare goals.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="w-12 h-12 shrink-0 rounded-xl bg-lavender-soft border border-border flex items-center justify-center text-primary-deep">
              <ShieldCheck size={24} />
            </div>
            <div>
              <h3 className="font-sans font-semibold text-lg text-heading">Certified Experts</h3>
              <p className="mt-1 text-sm leading-relaxed text-body">
                Our experienced skincare professionals use trusted techniques and modern treatments to provide safe,
                effective, and results-focused care.
              </p>
            </div>
          </div>
        </div>

        <p className="mt-6 text-base text-body">
          We are committed to creating a welcoming environment where healthy, confident skin comes first.
        </p>

        <Link
          href="/about"
          className="group mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-primary-deep text-white px-7 py-3.5 font-medium transition hover:-translate-y-0.5 hover:shadow-lg"
        >
          Discover Our Clinic
          <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
        </Link>
      </Reveal>
    </section>
  );
}