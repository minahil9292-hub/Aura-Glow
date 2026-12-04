"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ShieldCheck, Cpu, Headphones } from "lucide-react";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

const cards = [
  { icon: ShieldCheck, title: "Safe Treatments", desc: "Your safety and comfort come first. We use carefully selected treatments and professional techniques." },
  { icon: Cpu, title: "Advanced Equipment & Facilities", desc: "We use modern skincare technology and advanced equipment to provide precise, effective treatments." },
  { icon: Headphones, title: "24/7 Premium Support", desc: "From your first consultation to aftercare, our team is here to answer your questions." },
];

export default function WhyChooseUs() {
  const reduce = useReducedMotion();
  return (
    <section className="bg-lavender-soft py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-primary font-medium">Why Choose Us</span>
          <h2 className="text-4xl font-serif font-bold text-heading mt-2">Because It Feels Great to Have Glowing Skin.</h2>
          <p className="text-body mt-4">At Aura Glow, we combine advanced skincare technology with expert care to create treatments that are safe, effective, and tailored to your unique needs.</p>
        </div>
        <Stagger className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          {cards.map((c) => (
            <StaggerItem key={c.title}>
              <motion.div
                whileHover={reduce ? undefined : { y: -6 }}
                transition={{ duration: 0.3 }}
                className="group bg-white rounded-2xl p-8 shadow-sm border border-border h-full hover:shadow-lg"
              >
                <div className="w-12 h-12 rounded-xl bg-lavender-light flex items-center justify-center text-primary-deep transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                  <c.icon />
                </div>
                <h3 className="font-semibold text-heading mt-5">{c.title}</h3>
                <p className="text-body text-sm mt-2">{c.desc}</p>
              </motion.div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}