"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Star } from "lucide-react";
import CountUp from "@/components/motion/CountUp";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function Hero() {
  const reduce = useReducedMotion();

  return (
    <section id="home" className="relative min-h-screen overflow-hidden">
      {/* Decorative lavender banner background */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/banner-1.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          quality={90}
          className="object-cover object-right"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/85 via-background/45 to-transparent md:from-background/80 md:via-background/25" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-28 pb-20 lg:pt-32 lg:pb-28 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center min-h-screen">
        {/* Left: text */}
        <motion.div
          variants={reduce ? undefined : container}
          initial={reduce ? undefined : "hidden"}
          animate={reduce ? undefined : "show"}
          className="max-w-2xl lg:max-w-[640px]"
        >
          <motion.div variants={reduce ? undefined : item}>
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-primary-deep font-medium">
              <span className="w-2 h-2 rounded-full bg-primary" />
              Premium Skin Care Clinic
            </span>
          </motion.div>
          <motion.h1
            variants={reduce ? undefined : item}
            className="mt-4 text-4xl sm:text-5xl lg:text-6xl xl:text-[4rem] font-serif font-bold leading-[1.1]"
          >
            <span className="text-heading lg:whitespace-nowrap">Reveal Your Natural</span>
            <br />
            <span className="text-primary-deep">Radiance</span>
          </motion.h1>
          <motion.p variants={reduce ? undefined : item} className="mt-6 text-lg text-body max-w-lg">
            Advanced skin and aesthetic treatments designed to help you achieve healthy, glowing and confident skin.
          </motion.p>
          <motion.div variants={reduce ? undefined : item} className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-primary to-primary-deep text-white px-7 py-3.5 rounded-full font-medium hover:opacity-90 transition"
            >
              Book an Appointment
              <span aria-hidden="true">→</span>
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center bg-white text-primary-deep px-7 py-3.5 rounded-full font-medium border border-border hover:bg-lavender-soft transition"
            >
              Explore Treatments
            </Link>
          </motion.div>

          <motion.div variants={reduce ? undefined : item} className="mt-12 flex gap-10">
            <div>
              <div className="text-3xl font-serif font-bold text-primary-deep">
                <CountUp value={10} suffix="+" />
              </div>
              <div className="text-sm text-body">Years Experience</div>
            </div>
            <div>
              <div className="text-3xl font-serif font-bold text-primary-deep">
                <CountUp value={5000} suffix="+" />
              </div>
              <div className="text-sm text-body">Happy Patients</div>
            </div>
            <div>
              <div className="text-3xl font-serif font-bold text-primary-deep">Expert</div>
              <div className="text-sm text-body">Dermatologists</div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Cut-out model PNG sitting directly on the banner (no frame) */}
      <motion.div
        initial={reduce ? undefined : { opacity: 0, y: 20 }}
        animate={reduce ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="absolute z-10 bottom-0 left-1/2 -translate-x-1/2 w-[75vw] max-w-[420px] lg:left-auto lg:translate-x-0 lg:right-[4%] lg:w-[42vw] lg:max-w-[620px]"
      >
        <motion.div
          animate={reduce ? undefined : { y: [0, -8, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          style={{ filter: "drop-shadow(0 20px 30px rgba(121,82,163,0.18))" }}
        >
          <Image
            src="/images/model-1.png"
            alt="Woman enjoying a professional skin care treatment at Aura Glow"
            width={672}
            height={664}
            priority
            sizes="(min-width:1024px) 45vw, 80vw"
            className="object-contain h-auto w-full"
          />
        </motion.div>
      </motion.div>

      {/* Floating rating card near the model's shoulder / flowers */}
      <motion.div
        initial={reduce ? undefined : { opacity: 0, scale: 0.8 }}
        animate={reduce ? undefined : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, delay: 0.8 }}
        className="absolute z-20 top-28 right-[6%] lg:top-[38%] lg:right-[30%] bg-white rounded-2xl shadow-lg px-4 py-3 border border-border"
      >
        <motion.div
          animate={reduce ? undefined : { y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="flex gap-0.5 text-primary mb-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={14} fill="currentColor" />
            ))}
          </div>
          <div className="text-sm font-semibold text-heading">5.0 Rating</div>
        </motion.div>
      </motion.div>
    </section>
  );
}
