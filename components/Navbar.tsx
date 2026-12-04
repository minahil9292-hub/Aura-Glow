"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X, ChevronDown, ChevronRight, Calendar } from "lucide-react";
import { services } from "@/data/services";
import Logo from "@/components/Logo";

const socials = [
  { name: "Facebook", path: "M13.5 21v-7h2.4l.4-2.8h-2.8V9.4c0-.8.2-1.4 1.4-1.4h1.5V5.5c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.7v2.1H8v2.8h2.5v7h3z" },
  { name: "Instagram", path: "M12 8.6A3.4 3.4 0 1 0 12 15.4 3.4 3.4 0 0 0 12 8.6zm0 5.6a2.2 2.2 0 1 1 0-4.4 2.2 2.2 0 0 1 0 4.4zM16.2 8a.8.8 0 1 1-1.6 0 .8.8 0 0 1 1.6 0zM17.9 6.1a4.8 4.8 0 0 0-1.3-1.3c-.6-.2-1.5-.3-2-.3H9.4c-.5 0-1.4.1-2 .3a4.8 4.8 0 0 0-1.3 1.3c-.2.6-.3 1.5-.3 2v5.2c0 .5.1 1.4.3 2 .2.6.6 1.1 1.3 1.3.6.2 1.5.3 2 .3h5.2c.5 0 1.4-.1 2-.3a4.8 4.8 0 0 0 1.3-1.3c.2-.6.3-1.5.3-2V8.1c0-.5-.1-1.4-.3-2zM12 16.6a4.6 4.6 0 1 1 0-9.2 4.6 4.6 0 0 1 0 9.2z" },
  { name: "Twitter", path: "M17.5 7.5c.5-.3 1-.8 1.2-1.4-.5.3-1 .5-1.6.6-.5-.5-1.1-.8-1.9-.8-1.4 0-2.5 1.1-2.5 2.5 0 .2 0 .4.1.6-2.1-.1-3.9-1.1-5.1-2.6-.2.4-.4.8-.4 1.3 0 .9.4 1.6 1.1 2-.4 0-.8-.1-1.1-.3 0 1.2.9 2.2 2 2.4-.2.1-.4.1-.7.1-.2 0-.3 0-.5-.1.3 1 1.3 1.8 2.5 1.8a5 5 0 0 1-3.7 1c1 .6 2.2 1 3.4 1 4.1 0 6.4-3.4 6.4-6.4v-.3c.5-.3.9-.7 1.2-1.2z" },
  { name: "Youtube", path: "M18.4 8.1c-.2-.7-.8-1.2-1.5-1.4C15.6 6.4 12 6.4 12 6.4s-3.6 0-4.9.3c-.7.2-1.3.7-1.5 1.4-.3 1.1-.3 2.7-.3 3.9s0 2.8.3 3.9c.2.7.8 1.2 1.5 1.4 1.3.3 4.9.3 4.9.3s3.6 0 4.9-.3c.7-.2 1.3-.7 1.5-1.4.3-1.1.3-2.7.3-3.9s0-2.8-.3-3.9zM10.4 14.6V9.4l4.4 2.6-4.4 2.6z" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = usePathname();
  const servicesRef = useRef<HTMLLIElement>(null);
  const reduce = useReducedMotion();

  const links = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/services", label: "Services" },
    { href: "/contact", label: "Contact" },
  ];

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");

  // Close on Escape + click outside
  useEffect(() => {
    if (!servicesOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setServicesOpen(false);
    };
    const onClick = (e: MouseEvent) => {
      if (servicesRef.current && !servicesRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [servicesOpen]);

  return (
    <motion.header
      initial={reduce ? undefined : { y: -30, opacity: 0 }}
      animate={reduce ? undefined : { y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 inset-x-0 z-50 px-3 mt-3"
    >
      <nav className="max-w-7xl mx-auto flex items-center justify-between gap-4 rounded-2xl bg-white/90 backdrop-blur-md px-6 py-3 shadow-[0_8px_30px_-12px_rgba(167,123,206,0.45)] border border-border">
        <Logo />

        <ul className="hidden lg:flex items-center gap-7">
          {links.map((l) =>
            l.label === "Services" ? (
              <li
                key={l.href}
                ref={servicesRef}
                className="relative"
                onMouseLeave={() => setServicesOpen(false)}
              >
                <button
                  onClick={() => setServicesOpen(!servicesOpen)}
                  className={`relative flex items-center gap-1 rounded-full px-4 py-2 transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A77BCE] ${
                    isActive(l.href)
                      ? "bg-[#E9DDFB] text-[#7952A3] font-semibold"
                      : "text-[#756C80] hover:bg-[#E9DDFB] hover:text-[#7952A3]"
                  }`}
                >
                  {l.label}
                  <ChevronDown size={15} className={`transition-transform ${servicesOpen ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence>
                  {servicesOpen && (
                    <motion.ul
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.18 }}
                      className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-60 rounded-2xl bg-white border border-[#EAE2F2] shadow-[0_15px_40px_rgba(121,82,163,0.18)] p-2"
                    >
                      {services.map((s) => (
                        <li key={s.id}>
                          <Link
                            href={`/services/${s.slug}`}
                            onClick={() => setServicesOpen(false)}
                            className="group flex items-center justify-between rounded-xl px-4 py-2.5 text-[#756C80] transition-all duration-200 cursor-pointer hover:translate-x-1 hover:bg-gradient-to-r hover:from-[#A77BCE] hover:to-[#7952A3] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A77BCE]"
                          >
                            {s.title}
                            <ChevronRight
                              size={16}
                              className="opacity-0 transition-opacity group-hover:opacity-100"
                            />
                          </Link>
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </li>
            ) : (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setServicesOpen(false)}
                  className={`group relative rounded-full px-4 py-2 transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A77BCE] ${
                    isActive(l.href)
                      ? "bg-[#E9DDFB] text-[#7952A3] font-semibold"
                      : "text-[#756C80] hover:bg-[#E9DDFB] hover:text-[#7952A3]"
                  }`}
                >
                  {l.label}
                  <span className="absolute left-4 right-4 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full bg-gradient-to-r from-[#A77BCE] to-[#7952A3] transition-transform duration-300 group-hover:scale-x-100" />
                </Link>
              </li>
            )
          )}
        </ul>

        <Link
          href="/contact"
          className="hidden lg:inline-flex items-center gap-2 bg-gradient-to-r from-primary to-primary-deep text-white px-5 py-2.5 rounded-full font-medium transition-all duration-300 cursor-pointer hover:brightness-110 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#A77BCE]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A77BCE] shrink-0"
        >
          <Calendar size={16} />
          Book Appointment
        </Link>

        <button
          className="lg:hidden text-primary-deep shrink-0"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden mx-auto max-w-7xl mt-2 rounded-2xl bg-white border border-border shadow-lg px-6 py-5"
          >
            <ul className="flex flex-col gap-1">
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className={`block py-2.5 rounded-xl px-3 transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A77BCE] ${
                      isActive(l.href)
                        ? "text-[#7952A3] font-semibold bg-[#E9DDFB]"
                        : "text-[#756C80] hover:bg-[#E9DDFB] hover:text-[#7952A3]"
                    }`}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-3 pt-3 border-t border-border">
              <p className="px-3 text-xs uppercase tracking-wide text-body mb-1">Treatments</p>
              <ul className="grid grid-cols-2 gap-1">
                {services.map((s) => (
                  <li key={s.id}>
                    <Link
                      href={`/services/${s.slug}`}
                      onClick={() => setOpen(false)}
                      className="block px-3 py-2 rounded-xl text-sm text-[#756C80] transition-all duration-300 cursor-pointer hover:bg-[#F0EAF7] hover:text-[#7952A3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A77BCE]"
                    >
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-4 flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-primary-deep text-white px-5 py-3 rounded-full font-medium transition-all duration-300 cursor-pointer hover:brightness-110 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#A77BCE]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A77BCE]"
            >
              <Calendar size={16} />
              Book Appointment
            </Link>
            <div className="flex justify-center gap-3 mt-4">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href="#"
                  aria-label={s.name}
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-lavender-soft text-primary-deep"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}