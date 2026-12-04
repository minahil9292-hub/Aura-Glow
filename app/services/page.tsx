import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Cpu, Headphones } from "lucide-react";
import Reveal from "@/components/Reveal";
import PageBanner from "@/components/PageBanner";
import Services from "@/components/Services";
import AppointmentSection from "@/components/AppointmentSection";

export const metadata: Metadata = {
  title: "Services | Aura Glow",
  description:
    "Personalized skin treatments for healthier, brighter and more confident skin. Explore our full range at Aura Glow.",
};

const why = [
  { icon: ShieldCheck, title: "Safe Treatments", desc: "Carefully selected treatments and professional techniques." },
  { icon: Cpu, title: "Advanced Equipment", desc: "Modern skincare technology for precise, effective care." },
  { icon: Headphones, title: "Premium Support", desc: "Guidance from consultation through aftercare." },
];

export default function ServicesPage() {
  return (
    <>
      {/* Page banner */}
      <PageBanner
        title="Our Skin Treatments"
        eyebrow="OUR TREATMENTS"
        description="Personalized treatments for healthier, brighter and more confident skin."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />

      {/* Grid (header hidden — banner provides it) */}
      <div className="pt-4">
        <Services showHeader={false} />
      </div>

      {/* Why choose strip */}
      <section className="bg-lavender-soft py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-heading">
              Why choose Aura Glow
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
            {why.map((w, i) => (
              <Reveal key={w.title} delay={i * 0.08}>
                <div className="bg-white rounded-2xl border border-border p-6 h-full">
                  <div className="w-12 h-12 rounded-xl bg-[#F0EAF7] border border-border flex items-center justify-center text-[#7952A3]">
                    <w.icon size={22} />
                  </div>
                  <h3 className="mt-4 font-semibold text-heading">{w.title}</h3>
                  <p className="mt-1 text-sm text-body">{w.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2} className="text-center mt-10">
            <Link
              href="/contact#appointment"
              className="inline-flex items-center rounded-full bg-gradient-to-r from-primary to-primary-deep text-white px-8 py-4 font-semibold shadow-lg shadow-[#A77BCE]/30 transition hover:-translate-y-0.5"
            >
              Book a Free Consultation
            </Link>
          </Reveal>
        </div>
      </section>

      <AppointmentSection />
    </>
  );
}