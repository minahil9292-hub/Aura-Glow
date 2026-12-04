"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import VideoModal from "@/components/VideoModal";

export default function QuoteBannerPlay() {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  return (
    <>
      <motion.button
        onClick={() => setOpen(true)}
        aria-label="Play clinic video"
        whileHover={reduce ? undefined : { scale: 1.1 }}
        className="relative mt-8 w-16 h-16 md:w-20 md:h-20 rounded-full border-2 border-white/70 bg-white/15 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/25 transition-colors"
      >
        {!reduce && (
          <motion.span
            aria-hidden="true"
            className="absolute inset-0 rounded-full border-2 border-white/60"
            animate={{ scale: [1, 1.35], opacity: [0.6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
          />
        )}
        <Play size={28} fill="currentColor" className="ml-1" />
      </motion.button>
      <VideoModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}