"use client";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { services } from "@/data/services";

export default function Services({ showHeader = true }: { showHeader?: boolean }) {
  return (
    <section id="treatments" className="max-w-7xl mx-auto px-6 py-20">
      {showHeader && (
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-primary font-medium">Our Services</span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-heading mt-2">Our Skin Treatments</h2>
          <p className="text-body mt-4">Personalized treatments for healthier, brighter and more confident skin.</p>
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
        {services.map((s) => (
          <motion.div key={s.id} whileHover={{ y: -6 }} transition={{ duration: 0.3 }} className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-border hover:shadow-lg">
            <Link href={`/services/${s.slug}`}>
              <Image src={s.image} alt={s.title} width={400} height={300} className="w-full aspect-[4/3] object-cover transition-transform duration-300 group-hover:scale-[1.08]" />
            </Link>
            <div className="p-6">
              <h3 className="font-semibold text-heading text-xl">
                <Link href={`/services/${s.slug}`} className="hover:text-primary-deep transition-colors">
                  {s.title}
                </Link>
              </h3>
              <p className="text-body text-sm mt-2">{s.description}</p>
              <Link href={`/services/${s.slug}`} className="block w-full sm:inline-block mt-4 text-center sm:text-left text-primary-deep font-medium hover:underline">
                Learn More
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}