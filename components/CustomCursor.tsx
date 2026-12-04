"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

const HOVER_SELECTOR =
  'a, button, [role="button"], summary, select, label, input, textarea, [cursor-pointer], [data-cursor="hover"]';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [overText, setOverText] = useState(false);
  const reduce = useReducedMotion();

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 150, damping: 15, mass: 0.5 });
  const ringY = useSpring(y, { stiffness: 150, damping: 15, mass: 0.5 });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setEnabled(fine.matches && !reduce);
    update();
    fine.addEventListener("change", update);
    return () => fine.removeEventListener("change", update);
  }, [reduce]);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
    };
    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const isText =
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        (target as HTMLElement).isContentEditable;
      setOverText(!!isText);
      setHovering(!!target.closest(HOVER_SELECTOR));
    };
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    window.addEventListener("mousedown", onDown, { passive: true });
    window.addEventListener("mouseup", onUp, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const ringSize = hovering ? 56 : 36;

  return (
    <>
      {/* Dot */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9999] rounded-full bg-[#7952A3]"
        style={{
          x,
          y,
          width: 10,
          height: 10,
          translateX: "-50%",
          translateY: "-50%",
          opacity: visible && !overText && !hovering ? 1 : 0,
        }}
        transition={{ opacity: { duration: 0.15 } }}
      />
      {/* Ring */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9999] rounded-full"
        style={{
          x: reduce ? x : ringX,
          y: reduce ? y : ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: ringSize,
          height: ringSize,
          opacity: visible && !overText ? 1 : 0,
          scale: pressed ? 0.8 : 1,
          backgroundColor: pressed
            ? "rgba(121,82,163,0.40)"
            : hovering
              ? "rgba(167,123,206,0.25)"
              : "rgba(167,123,206,0)",
          border: hovering ? "2px solid #7952A3" : "2px solid rgba(167,123,206,0.6)",
          boxShadow: hovering
            ? "0 0 24px rgba(167,123,206,0.5)"
            : "0 0 0px rgba(167,123,206,0)",
        }}
        transition={{ duration: reduce ? 0 : 0.2 }}
      />
    </>
  );
}