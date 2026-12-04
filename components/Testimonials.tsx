"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { testimonials } from "@/data/testimonials";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const regionRef = useRef<HTMLDivElement>(null);
  const count = testimonials.length;

  const go = useCallback(
    (dir: number) => setIndex((i) => (i + dir + count) % count),
    [count]
  );

  useEffect(() => {
    if (reduce || paused) return;
    const id = setInterval(() => {
      if (document.hidden) return;
      setIndex((i) => (i + 1) % count);
    }, 6000);
    return () => clearInterval(id);
  }, [reduce, paused, count]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      go(1);
    }
  };

  const t = testimonials[index];

  return (
    <section
      id="testimonials"
      className="scroll-mt-28 bg-background py-20 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-block text-xs uppercase tracking-widest font-semibold text-[#7952A3] bg-[#E9DDFB] rounded-full px-4 py-1.5">
            TESTIMONIALS
          </span>
          <h2 className="mt-5 text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-heading">
            What Our Patients Say
          </h2>
          <p className="mt-4 text-body">
            Real stories from patients who trusted us with their skin.
          </p>
          <p className="mt-1 text-xs text-body/70">Demo content</p>
        </div>

        {/* Carousel */}
        <div
          ref={regionRef}
          role="region"
          aria-roledescription="carousel"
          tabIndex={0}
          onKeyDown={onKeyDown}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          className="relative max-w-3xl mx-auto mt-12 outline-none"
        >
          <div className="relative">
            {/* Card */}
            <div
              className="bg-white rounded-3xl border border-border shadow-[0_10px_40px_rgba(121,82,163,0.10)] p-6"
              aria-live="polite"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={t.id}
                  initial={reduce ? undefined : { opacity: 0, x: 30 }}
                  animate={reduce ? undefined : { opacity: 1, x: 0 }}
                  exit={reduce ? undefined : { opacity: 0, x: -30 }}
                  transition={{ duration: 0.35 }}
                  drag={reduce ? false : "x"}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.12}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -60) go(1);
                    else if (info.offset.x > 60) go(-1);
                  }}
                  role="group"
                  aria-label={`${index + 1} of ${count}`}
                >
                  <div className="flex gap-1 text-primary mb-4">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={18} fill="currentColor" />
                    ))}
                  </div>
                  <p className="text-base md:text-lg leading-relaxed text-body">
                    &ldquo;{t.text}&rdquo;
                  </p>
                  <div className="border-t border-border my-6" />
                  <div className="flex items-center gap-3">
                    <Image
                      src={t.image}
                      alt={t.name}
                      width={48}
                      height={48}
                      className="rounded-full object-cover"
                    />
                    <div>
                      <div className="font-semibold text-heading">{t.name}</div>
                      <div className="text-sm text-body">Verified Patient (demo)</div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Navigation - arrows below card next to dots (centered row) */}
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => go(-1)}
              aria-label="Previous testimonial"
              className="flex w-10 h-10 items-center justify-center rounded-full bg-white shadow-md border border-border text-[#7952A3] hover:bg-lavender-soft transition-colors"
            >
              <ChevronLeft size={20} />
            </button>

            <div className="flex items-center gap-2" role="tablist" aria-label="Testimonials">
              {testimonials.map((item, i) => (
                <button
                  key={item.id}
                  onClick={() => setIndex(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  aria-selected={i === index}
                  role="tab"
                  className={`h-2 rounded-full transition-all ${
                    i === index ? "w-6 bg-[#7952A3]" : "w-2 bg-[#E9DDFB]"
                  } p-[8px]`}
                />
              ))}
            </div>

            <button
              onClick={() => go(1)}
              aria-label="Next testimonial"
              className="flex w-10 h-10 items-center justify-center rounded-full bg-white shadow-md border border-border text-[#7952A3] hover:bg-lavender-soft transition-colors"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}