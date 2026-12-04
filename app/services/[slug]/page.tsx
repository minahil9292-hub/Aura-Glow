import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Check, Clock, ChevronRight } from "lucide-react";
import Reveal, { RevealImage } from "@/components/Reveal";
import PageBanner from "@/components/PageBanner";
import AppointmentSection from "@/components/AppointmentSection";
import { services, getServiceBySlug, RESULTS_NOTE } from "@/data/services";

interface Params {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Treatment not found | Aura Glow" };
  return {
    title: `${service.title} | Aura Glow`,
    description: service.shortDescription,
    openGraph: {
      title: `${service.title} | Aura Glow`,
      description: service.shortDescription,
    },
  };
}

export default async function ServiceDetailPage({ params }: Params) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const others = services.filter((s) => s.slug !== service.slug);

  return (
    <>
      {/* Page banner */}
      <PageBanner
        title={service.title}
        description={service.shortDescription}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.title },
        ]}
        ctaLabel="Book Appointment"
        ctaHref="/contact#appointment"
      />

      {/* Overview + Benefits */}
      <section className="max-w-7xl mx-auto px-6 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Text first on mobile */}
          <Reveal className="lg:order-2">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-heading">Overview</h2>
            <div className="mt-5 space-y-4 text-body leading-relaxed">
              {service.longDescription.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </Reveal>
          <RevealImage delay={0.1} className="lg:order-1">
            <div className="relative aspect-[4/3] w-full rounded-3xl overflow-hidden shadow-[0_20px_60px_rgba(121,82,163,0.18)]">
              <Image
                src={service.image}
                alt={service.title}
                fill
                sizes="(min-width:1024px) 60vw, 100vw"
                className="object-cover"
                priority
              />
            </div>
          </RevealImage>
        </div>

        {/* Benefits - 1 col mobile, 2 on sm */}
        <Reveal delay={0.2} className="mt-12">
          <div className="bg-white rounded-3xl border border-border shadow-[0_10px_40px_rgba(121,82,163,0.10)] p-6 lg:p-8">
            <h2 className="text-2xl font-serif font-bold text-heading">Benefits</h2>
            <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {service.benefits.map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#E9DDFB] flex items-center justify-center shrink-0 mt-0.5">
                    <Check size={16} className="text-[#7952A3]" />
                  </span>
                  <span className="text-body">{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      {/* How it works - 1 col mobile, 2 on sm, 4 on lg */}
      <section className="bg-lavender-soft py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-heading">How it works</h2>
            <p className="mt-3 text-body">A simple, professional process from start to finish.</p>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {service.process.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.08}>
                <div className="bg-white rounded-2xl border border-border p-6 h-full">
                  <div className="w-10 h-10 rounded-xl bg-[#E9DDFB] text-[#7952A3] font-serif font-bold flex items-center justify-center">
                    {i + 1}
                  </div>
                  <h3 className="mt-4 font-semibold text-heading">{step.title}</h3>
                  <p className="mt-2 text-sm text-body leading-relaxed">{step.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Ideal for + duration */}
      <section className="max-w-7xl mx-auto px-6 py-16 lg:py-24">
        <Reveal className="max-w-3xl">
          <h2 className="text-3xl lg:text-4xl font-serif font-bold text-heading">Ideal for</h2>
          <div className="mt-5 flex flex-wrap gap-3">
            {service.idealFor.map((item) => (
              <span
                key={item}
                className="rounded-full bg-[#E9DDFB] text-[#7952A3] px-4 py-2 text-sm font-medium"
              >
                {item}
              </span>
            ))}
          </div>
          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-border bg-white px-4 py-2 text-body">
            <Clock size={18} className="text-[#7952A3]" />
            <span className="font-medium text-heading">{service.duration}</span>
            <span>typical session</span>
          </div>
        </Reveal>
      </section>

      {/* FAQ - full width with 48px tap rows */}
      <section className="bg-lavender-soft py-16 lg:py-24">
        <div className="max-w-3xl mx-auto px-6">
          <Reveal className="text-center">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-heading">FAQs</h2>
          </Reveal>
          <div className="mt-10 space-y-4">
            {service.faqs.map((f) => (
              <details
                key={f.question}
                className="group bg-white rounded-2xl border border-border p-5 open:shadow-sm"
              >
                <summary className="cursor-pointer list-none flex items-center justify-between gap-4 font-semibold text-heading min-h-[48px] py-2">
                  {f.question}
                  <ChevronRight size={18} className="text-[#7952A3] transition-transform group-open:rotate-90 shrink-0" />
                </summary>
                <p className="mt-3 text-body leading-relaxed">{f.answer}</p>
              </details>
            ))}
          </div>
          <p className="mt-6 text-xs text-body/80">{RESULTS_NOTE}</p>
        </div>
      </section>

      {/* Other treatments - 1 col mobile, 2 on sm, 3 on lg */}
      <section className="max-w-7xl mx-auto px-6 py-16 lg:py-24">
        <Reveal className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl lg:text-4xl font-serif font-bold text-heading">Other treatments</h2>
          <p className="mt-3 text-body">Explore more ways we can help your skin.</p>
        </Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {others.map((o) => (
            <Link
              key={o.id}
              href={`/services/${o.slug}`}
              className="group bg-white rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-md transition"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={o.image}
                  alt={o.title}
                  fill
                  sizes="(min-width:1024px) 30vw, 100vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <h3 className="font-semibold text-heading group-hover:text-primary-deep transition-colors">
                  {o.title}
                </h3>
                <p className="mt-1 text-sm text-body line-clamp-2">{o.shortDescription}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Appointment */}
      <AppointmentSection defaultTreatment={service.title} />
    </>
  );
}