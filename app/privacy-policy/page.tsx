import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Privacy Policy | Aura Glow",
  description: "Privacy policy for Aura Glow clinic - how we protect your personal information.",
};

export default function PrivacyPolicyPage() {
  return (
    <section className="max-w-3xl mx-auto px-6 pt-28 lg:pt-32 pb-20">
      <Reveal>
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-sm text-body">
          <Link href="/" className="hover:text-primary-deep">Home</Link>
          <ChevronRight size={14} />
          <span className="text-heading">Privacy Policy</span>
        </nav>
        <h1 className="mt-4 text-3xl md:text-4xl font-serif font-bold text-heading">Privacy Policy</h1>
        <p className="mt-6 inline-block rounded-full bg-[#E9DDFB] text-[#7952A3] px-4 py-1.5 text-sm font-medium">
          Effective Date: January 2026
        </p>
        <div className="mt-6 space-y-4 text-body leading-relaxed">
          <p>
            This is placeholder text for the Aura Glow privacy policy. It does not represent a
            finalized legal document and should be replaced with your official policy before launch.
          </p>
          <p>
            A production privacy policy should describe what personal information you collect, how it
            is used and stored, who it is shared with, and the rights available to visitors.
          </p>
          <p>
            The appointment form on this site is a demo only. No data is transmitted or stored, and no
            appointment is actually booked.
          </p>
        </div>
      </Reveal>
    </section>
  );
}