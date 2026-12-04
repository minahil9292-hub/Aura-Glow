"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";

const BENEFITS = [
  { label: "Free Consultation" },
  { label: "Flexible Scheduling" },
  { label: "No Obligation" },
];

export default function ConsultationCTA() {
  const reduce = useReducedMotion();

  const fadeUp = (delay: number) => ({
    initial: reduce ? undefined : { opacity: 0, y: 24 },
    whileInView: reduce ? undefined : { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6, delay },
  });

  return (
    <section
      id="consultation"
      className="scroll-mt-28 relative w-full overflow-hidden py-24 lg:py-28 flex items-center justify-center text-center"
    >
      {/* Background image */}
      <Image
        src="/images/consultation-bg.jpg"
        alt="Smiling woman touching her glowing skin after a skincare consultation at Aura Glow"
        fill
        sizes="100vw"
        quality={90}
        loading="lazy"
        className="object-cover object-[30%_20%] lg:object-[50%_25%]"
      />

      {/* Neutral white wash only */}
      <div className="absolute inset-0 bg-white/70 lg:bg-white/55" />

      {/* Content */}
      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <motion.div {...fadeUp(0)}>
          <span className="inline-block text-xs uppercase tracking-widest font-semibold text-[#7952A3] bg-[#E9DDFB] rounded-full px-4 py-1.5">
            FREE CONSULTATION
          </span>
        </motion.div>

        <motion.h2
          {...fadeUp(0.12)}
          className="mt-5 text-3xl md:text-4xl lg:text-5xl font-serif font-bold leading-tight text-heading"
        >
          Get Free Consultation With Our Experts
        </motion.h2>

        <motion.p
          {...fadeUp(0.24)}
          className="mt-5 text-base md:text-lg leading-relaxed text-[#5F566B] max-w-2xl mx-auto"
        >
          Get personalized guidance from our experienced experts. We&apos;re here to understand your needs, answer
          your questions, and help you choose the right solution with confidence.
        </motion.p>

        <motion.div {...fadeUp(0.36)} className="mt-8">
          <Link
            href="/contact#appointment"
            className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-primary-deep text-white px-8 py-4 font-semibold shadow-lg shadow-[#A77BCE]/30 transition hover:-translate-y-0.5"
          >
            Consult Now!
            <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>

        <motion.ul
          {...fadeUp(0.48)}
          className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3"
        >
          {BENEFITS.map((b) => (
            <li key={b.label} className="flex items-center gap-2 text-body text-sm md:text-base">
              <span className="w-5 h-5 rounded-full bg-[#E9DDFB] flex items-center justify-center">
                <Check size={14} className="text-[#7952A3]" />
              </span>
              {b.label}
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}