import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import PageBanner from "@/components/PageBanner";
import About from "@/components/About";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import FinalCTA from "@/components/FinalCTA";

export const metadata: Metadata = {
  title: "About Us | Aura Glow",
  description:
    "Learn about Aura Glow clinic — combining medical expertise with luxury care for healthy, confident skin.",
};

const stats = [
  { value: "10+", label: "Years Experience" },
  { value: "5,000+", label: "Happy Patients" },
  { value: "Expert", label: "Dermatologists" },
];

export default function AboutPage() {
  return (
    <>
      {/* Page banner */}
      <PageBanner
        title="About Aura Glow"
        eyebrow="WHO WE ARE"
        description="Because beauty is the reflection of an attitude. Discover our approach to advanced skincare."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      <About />
      <WhyChooseUs />

      {/* Stats row */}
      <section className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
        <Reveal>
          <div className="bg-white rounded-3xl border border-border shadow-[0_10px_40px_rgba(121,82,163,0.10)] p-8 lg:p-10 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="text-4xl font-serif font-bold text-primary-deep">{s.value}</div>
                <div className="mt-1 text-body">{s.label}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <Testimonials />
      <FinalCTA />
    </>
  );
}