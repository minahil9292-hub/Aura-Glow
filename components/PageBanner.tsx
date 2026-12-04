import Link from "next/link";
import Image from "next/image";
import { ChevronRight, ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";

export interface PageBannerProps {
  title: string;
  description?: string;
  breadcrumbs: { label: string; href?: string }[];
  image?: string;
  eyebrow?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export default function PageBanner({
  title,
  description,
  breadcrumbs,
  image = "/images/banner-1.jpg",
  eyebrow,
  ctaLabel,
  ctaHref,
}: PageBannerProps) {
  const words = title.split(" ");
  const lastWord = words.pop();
  const firstPart = words.join(" ");

  return (
    <section className="relative overflow-hidden min-h-[280px] flex items-end pt-32 pb-12">
      {/* Background image */}
      <Image
        src={image}
        alt=""
        fill
        priority
        sizes="100vw"
        quality={90}
        className="object-cover object-[right_center]"
      />

      {/* Light wash overlay */}
      <div className="absolute inset-0 bg-[#F8F5FF]/60 md:bg-gradient-to-r md:from-[#F8F5FF]/90 md:via-[#F8F5FF]/55 md:to-transparent" />

      {/* Decorative blob */}
      <div className="absolute -left-10 top-10 w-72 h-72 rounded-full bg-[#E9DDFB] blur-3xl opacity-60 -z-0" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-6 w-full">
        <Reveal>
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-sm text-[#756C80]">
            {breadcrumbs.map((c, i) => (
              <span key={i} className="flex items-center gap-1 whitespace-nowrap">
                {i > 0 && <ChevronRight size={14} />}
                {c.href ? (
                  <Link href={c.href} className="hover:text-[#7952A3] transition-colors">
                    {c.label}
                  </Link>
                ) : (
                  <span className="text-[#7952A3] font-medium">{c.label}</span>
                )}
              </span>
            ))}
          </nav>

          {eyebrow && (
            <span className="mt-4 inline-block text-xs uppercase tracking-widest font-semibold text-[#7952A3] bg-[#E9DDFB] rounded-full px-4 py-1.5">
              {eyebrow}
            </span>
          )}

          <h1 className="mt-3 text-4xl md:text-5xl lg:text-6xl font-serif font-bold leading-tight text-[#30263D]">
            {firstPart} <span className="text-[#7952A3]">{lastWord}</span>
          </h1>

          {description && (
            <p className="mt-4 text-base md:text-lg text-[#756C80] max-w-2xl">{description}</p>
          )}

          {ctaLabel && ctaHref && (
            <Link
              href={ctaHref}
              className="group mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-primary-deep text-white px-7 py-3.5 font-medium transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#A77BCE]/40"
            >
              {ctaLabel}
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
          )}
        </Reveal>
      </div>

      {/* Curved bottom divider into #F8F5FF */}
      <svg
        className="absolute bottom-0 left-0 w-full h-12 md:h-16 z-10"
        viewBox="0 0 1440 64"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0,32 C360,64 1080,0 1440,32 L1440,64 L0,64 Z"
          fill="#F8F5FF"
        />
      </svg>
    </section>
  );
}