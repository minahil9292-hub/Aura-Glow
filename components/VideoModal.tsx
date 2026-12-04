"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

// Set to "/videos/clinic.mp4" once the clinic video is added to public/videos/.
const VIDEO_SRC = "";

export default function VideoModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-[#30263D]/70 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Clinic video"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="relative w-full max-w-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              aria-label="Close video"
              className="absolute -top-12 right-0 w-10 h-10 flex items-center justify-center rounded-full bg-white/15 border border-white/40 text-white hover:bg-white/25 transition"
            >
              <X size={20} />
            </button>
            {VIDEO_SRC ? (
              <video
                controls
                autoPlay
                playsInline
                className="w-full rounded-2xl bg-black aspect-video"
              >
                <source src={VIDEO_SRC} type="video/mp4" />
              </video>
            ) : (
              <div className="bg-white rounded-2xl p-10 text-center shadow-xl">
                <p className="text-heading font-serif text-2xl font-bold">Clinic video coming soon</p>
                <p className="text-body mt-2">We&apos;re preparing something beautiful. Stay tuned.</p>
                <button
                  onClick={onClose}
                  className="mt-6 inline-flex rounded-full bg-gradient-to-r from-primary to-primary-deep text-white px-6 py-2.5 font-medium"
                >
                  Close
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}