import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Reveal from "@/components/Reveal";

export default function NotFound() {
  return (
    <section className="min-h-[70vh] flex items-center justify-center px-6 pt-28">
      <Reveal>
        <div className="text-center max-w-md mx-auto">
          <p className="text-6xl font-serif font-bold text-primary">404</p>
          <h1 className="mt-4 text-3xl md:text-4xl font-serif font-bold text-heading">
            Page not found
          </h1>
          <p className="mt-3 text-body">
            Sorry, the page you are looking for does not exist or has moved.
          </p>
          <Link
            href="/"
            className="mt-8 w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-primary-deep text-white px-7 py-3.5 font-medium hover:-translate-y-0.5 transition"
          >
            <ArrowLeft size={18} />
            Back to Home
          </Link>
        </div>
      </Reveal>
    </section>
  );
}