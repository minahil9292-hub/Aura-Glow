import Hero from "@/components/Hero";
import About from "@/components/About";
import QuoteBanner from "@/components/QuoteBanner";
import WhyChooseUs from "@/components/WhyChooseUs";
import Services from "@/components/Services";
import ConsultationCTA from "@/components/ConsultationCTA";
import Testimonials from "@/components/Testimonials";
import FinalCTA from "@/components/FinalCTA";
import AppointmentSection from "@/components/AppointmentSection";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <QuoteBanner />
      <WhyChooseUs />
      <Services />
      <ConsultationCTA />
      <Testimonials />
      <FinalCTA />
      <AppointmentSection />
    </>
  );
}
