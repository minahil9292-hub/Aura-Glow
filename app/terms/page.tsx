import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Terms | Aura Glow",
  description: "Terms of use for Aura Glow clinic website.",
};

export default function TermsPage() {
  return (
    <section className="max-w-3xl mx-auto px-6 pt-28 lg:pt-32 pb-20">
      <Reveal>
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-sm text-body">
          <Link href="/" className="hover:text-primary-deep">Home</Link>
          <ChevronRight size={14} />
          <span className="text-heading">Terms</span>
        </nav>
        <h1 className="mt-4 text-3xl md:text-4xl font-serif font-bold text-heading">Terms of Use</h1>
        <p className="mt-6 inline-block rounded-full bg-[#E9DDFB] text-[#7952A3] px-4 py-1.5 text-sm font-medium">
          Effective Date: January 2026
        </p>
        <div className="mt-6 space-y-4 text-body leading-relaxed">
          <p>
            This is placeholder text for the Aura Glow terms of use. It is not a finalized legal
            document and should be replaced with your official terms before launch.
          </p>
          <p>
            Production terms should cover acceptable use of the website, intellectual property,
            disclaimers, and limitation of liability.
          </p>
          <p>
            Content on this site is for general information only and is not medical advice. Results
            vary by individual. A specialist will assess your skin during consultation.
          </p>
        </div>
      </Reveal>
    </section>
  );
}