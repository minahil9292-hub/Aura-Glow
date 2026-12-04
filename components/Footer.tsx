import Link from "next/link";
import Logo from "@/components/Logo";
import BackToTop from "@/components/BackToTop";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { site } from "@/lib/site";

const socials = [
  {
    name: "Facebook",
    href: site.social.facebook,
    path: "M13.5 21v-7h2.4l.4-2.8h-2.8V9.4c0-.8.2-1.4 1.4-1.4h1.5V5.5c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.7v2.1H8v2.8h2.5v7h3z",
  },
  {
    name: "Instagram",
    href: site.social.instagram,
    path: "M12 8.6A3.4 3.4 0 1 0 12 15.4 3.4 3.4 0 0 0 12 8.6zm0 5.6a2.2 2.2 0 1 1 0-4.4 2.2 2.2 0 0 1 0 4.4zM16.2 8a.8.8 0 1 1-1.6 0 .8.8 0 0 1 1.6 0zM17.9 6.1a4.8 4.8 0 0 0-1.3-1.3c-.6-.2-1.5-.3-2-.3H9.4c-.5 0-1.4.1-2 .3a4.8 4.8 0 0 0-1.3 1.3c-.2.6-.3 1.5-.3 2v5.2c0 .5.1 1.4.3 2 .2.6.6 1.1 1.3 1.3.6.2 1.5.3 2 .3h5.2c.5 0 1.4-.1 2-.3a4.8 4.8 0 0 0 1.3-1.3c.2-.6.3-1.5.3-2V8.1c0-.5-.1-1.4-.3-2zM12 16.6a4.6 4.6 0 1 1 0-9.2 4.6 4.6 0 0 1 0 9.2z",
  },
  {
    name: "X",
    href: site.social.x,
    path: "M17.5 7.5c.5-.3 1-.8 1.2-1.4-.5.3-1 .5-1.6.6-.5-.5-1.1-.8-1.9-.8-1.4 0-2.5 1.1-2.5 2.5 0 .2 0 .4.1.6-2.1-.1-3.9-1.1-5.1-2.6-.2.4-.4.8-.4 1.3 0 .9.4 1.6 1.1 2-.4 0-.8-.1-1.1-.3 0 1.2.9 2.2 2 2.4-.2.1-.4.1-.7.1-.2 0-.3 0-.5-.1.3 1 1.3 1.8 2.5 1.8a5 5 0 0 1-3.7 1c1 .6 2.2 1 3.4 1 4.1 0 6.4-3.4 6.4-6.4v-.3c.5-.3.9-.7 1.2-1.2z",
  },
  {
    name: "YouTube",
    href: site.social.youtube,
    path: "M18.4 8.1c-.2-.7-.8-1.2-1.5-1.4C15.6 6.4 12 6.4 12 6.4s-3.6 0-4.9.3c-.7.2-1.3.7-1.5 1.4-.3 1.1-.3 2.7-.3 3.9s0 2.8.3 3.9c.2.7.8 1.2 1.5 1.4 1.3.3 4.9.3 4.9.3s3.6 0 4.9-.3c.7-.2 1.3-.7 1.5-1.4.3-1.1.3-2.7.3-3.9s0-2.8-.3-3.9zM10.4 14.6V9.4l4.4 2.6-4.4 2.6z",
  },
  {
    name: "LinkedIn",
    href: site.social.linkedin,
    path: "M6.5 8.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM5.3 9.8h2.4V19H5.3V9.8zM10 9.8h2.3v1.3h.1c.3-.6 1.1-1.3 2.3-1.3 2.4 0 2.9 1.6 2.9 3.7V19h-2.4v-4.4c0-1-.1-2-1.3-2-1.3 0-1.5 1-1.5 2V19H10V9.8z",
  },
];

const columns = [
  {
    title: "Services",
    links: [
      { label: "Skin Treatments", href: "/services" },
      { label: "Facial Treatments", href: "/services/hydrafacial" },
      { label: "Acne Treatment", href: "/services/acne-treatment" },
      { label: "Anti-Aging", href: "/services/anti-aging-treatment" },
      { label: "Laser Treatments", href: "/services/laser-skin-treatment" },
      { label: "Body Care", href: "/services/hair-removal" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Help Center", href: "/contact" },
      { label: "Book Appointment", href: "/contact#appointment" },
      { label: "FAQs", href: "/contact" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Our Experts", href: "/about" },
      { label: "Testimonials", href: "/about#testimonials" },
      { label: "Careers", href: "/contact" },
      { label: "Privacy Policy", href: "/privacy-policy" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="mt-20 bg-[#F0EAF7] border-t border-[#EAE2F2]">
      <Stagger className="max-w-7xl mx-auto px-6 pt-16 pb-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
        {/* Brand - first on mobile */}
        <StaggerItem className="lg:col-span-1">
          <div className="mb-4">
            <Logo />
          </div>
          <p className="text-[#756C80] text-sm leading-relaxed max-w-xs">
            Your trusted destination for professional skincare, personalized treatments, and healthy, radiant skin.
          </p>
          <div className="flex flex-wrap gap-3 mt-5">
            {socials.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Aura Glow on ${s.name}`}
                className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-gradient-to-br from-primary to-primary-deep flex items-center justify-center text-white hover:-translate-y-1 hover:shadow-lg transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
              >
                <svg
                  viewBox="0 0 24 24"
                  width={20}
                  height={20}
                  fill="currentColor"
                  className="w-5 h-5 flex-shrink-0 text-white"
                  aria-hidden="true"
                >
                  <path d={s.path} />
                </svg>
              </a>
            ))}
          </div>
        </StaggerItem>

        {/* Link columns - 1 col on mobile, 2 on sm, 3 on lg (brand takes 1 col on lg) */}
        {columns.map((col) => (
          <StaggerItem key={col.title}>
            <h4 className="font-serif text-lg font-semibold text-[#30263D]">{col.title}</h4>
            <span className="block w-8 h-0.5 bg-primary mt-2 mb-4" />
            <ul className="space-y-2">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="inline-block text-sm text-[#756C80] hover:text-[#7952A3] hover:translate-x-1 transition"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </StaggerItem>
        ))}
      </Stagger>

      {/* Deep purple bottom bar */}
      <div className="bg-[#7952A3] text-white">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col items-center sm:flex-row sm:items-center gap-3 sm:gap-6">
          <p className="text-sm text-white/90 text-center sm:text-left sm:mr-auto">© 2026 Aura Glow. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <Link href="/privacy-policy" className="text-sm text-white/90 hover:text-white transition whitespace-nowrap">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-sm text-white/90 hover:text-white transition whitespace-nowrap">
              Terms
            </Link>
            <Link href="/contact" className="text-sm text-white/90 hover:text-white transition whitespace-nowrap">
              Contact
            </Link>
          </div>
          <div className="flex items-center">
            <BackToTop />
          </div>
        </div>
      </div>
    </footer>
  );
}