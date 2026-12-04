import { MapPin, Phone, Mail, ExternalLink } from "lucide-react";
import Reveal from "@/components/Reveal";
import AppointmentForm from "@/components/AppointmentForm";
import { site } from "@/lib/site";

export default function AppointmentSection({ defaultTreatment = "" }: { defaultTreatment?: string }) {
  const { contact, openingHours } = site;

  return (
    <section
      id="appointment"
      className="scroll-mt-28 bg-background py-20 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <Reveal className="text-center max-w-2xl mx-auto">
          <span className="inline-block text-xs uppercase tracking-widest font-semibold text-[#7952A3] bg-[#E9DDFB] rounded-full px-4 py-1.5">
            GET IN TOUCH
          </span>
          <h2 className="mt-5 text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-heading">
            Book Your Appointment
          </h2>
          <p className="mt-4 text-body">Ready to start your skin journey? Contact us today.</p>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 mt-14">
          {/* LEFT: Contact Information (first on mobile) */}
          <Reveal className="lg:order-1">
            <h3 className="text-2xl font-serif font-bold text-heading">Contact Information</h3>

            <div className="mt-6 space-y-5">
              <div className="flex gap-4">
                <div className="w-11 h-11 shrink-0 rounded-xl bg-[#F0EAF7] border border-border flex items-center justify-center text-[#7952A3]">
                  <MapPin size={20} />
                </div>
                <div>
                  <div className="font-semibold text-heading">Address</div>
                  <a
                    href={contact.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-body hover:text-[#7952A3] transition-colors underline underline-offset-2"
                  >
                    {contact.address}
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-11 h-11 shrink-0 rounded-xl bg-[#F0EAF7] border border-border flex items-center justify-center text-[#7952A3]">
                  <Phone size={20} />
                </div>
                <div>
                  <div className="font-semibold text-heading">Phone</div>
                  <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="text-body hover:text-primary-deep">
                    {contact.phone}
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-11 h-11 shrink-0 rounded-xl bg-[#F0EAF7] border border-border flex items-center justify-center text-[#7952A3]">
                  <Mail size={20} />
                </div>
                <div>
                  <div className="font-semibold text-heading">Email</div>
                  <a href={`mailto:${contact.email}`} className="text-body hover:text-primary-deep">
                    {contact.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Opening Hours */}
            <div className="mt-8">
              <div className="font-semibold text-heading">Opening Hours</div>
              <div className="mt-2 flex flex-col gap-1">
                {openingHours.map((h) => (
                  <div
                    key={h.day}
                    className="flex items-center justify-between py-2.5 border-b border-border"
                  >
                    <span className="text-body">{h.day}</span>
                    <span className="font-medium text-heading whitespace-nowrap">{h.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Map card - real embedded Google Maps */}
            <div className="relative mt-8 h-56 sm:h-64 lg:h-72 rounded-2xl border border-[#EAE2F2] shadow-[0_10px_30px_rgba(121,82,163,0.10)] overflow-hidden">
              <iframe
                src={contact.mapsEmbedUrl}
                title="Aura Glow clinic location on Google Maps"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="absolute inset-0 h-full w-full border-0"
              />
              {/* Open in Maps pill on top of map */}
              <div className="absolute top-3 left-3 z-10">
                <a
                  href={contact.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white rounded-full px-5 py-2.5 min-h-[44px] font-medium text-[#7952A3] shadow-md border border-border hover:bg-lavender-soft transition-colors"
                >
                  Open in Maps
                  <ExternalLink size={16} />
                </a>
              </div>
              {/* Fallback link */}
              <div className="absolute bottom-0 left-0 right-0 bg-white/95 backdrop-blur-sm px-4 py-2 text-center">
                <a
                  href={contact.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[#7952A3] hover:underline"
                >
                  Map not loading? Open in Google Maps
                </a>
              </div>
            </div>
          </Reveal>

          {/* RIGHT: Form card (second on mobile) */}
          <Reveal delay={0.1} className="lg:order-2">
            <div className="bg-white rounded-3xl border border-border shadow-[0_10px_40px_rgba(121,82,163,0.10)] p-5 md:p-8">
              <AppointmentForm defaultTreatment={defaultTreatment} />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}