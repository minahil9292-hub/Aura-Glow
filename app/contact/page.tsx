import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import AppointmentSection from "@/components/AppointmentSection";

export const metadata: Metadata = {
  title: "Contact | Aura Glow",
  description: "Book your appointment at Aura Glow. Contact us to start your skin journey.",
};

export default function ContactPage() {
  return (
    <>
      <PageBanner
        title="Contact Us"
        eyebrow="GET IN TOUCH"
        description="Ready to start your skin journey? Reach out and book your appointment today."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        ctaLabel="Book Appointment"
        ctaHref="#appointment"
      />

      <AppointmentSection />
    </>
  );
}