"use client";

import { useEffect, useState, useRef } from "react";
import {
  motion,
  useSpring,
  useTransform,
  useInView,
} from "framer-motion";

interface AnimatedCounterProps {
  value: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

export default function AnimatedCounter({
  value,
  prefix = "",
  suffix = "",
  className = "",
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);

  // Animate only once when visible
  const isInView = useInView(ref, {
    once: true,
    margin: "-100px",
  });

  const spring = useSpring(0, {
    stiffness: 60,
    damping: 20,
  });

  const display = useTransform(spring, (val) =>
    Math.round(val).toLocaleString()
  );

  const [text, setText] = useState("0");

  useEffect(() => {
    const unsubscribe = display.on("change", (latest) => {
        console.log(latest)
      setText(latest);
    });

    return unsubscribe;
  }, [display]);

  useEffect(() => {
    if (isInView) {
      spring.set(value);
    }
  }, [isInView, value, spring]);

  return (
    <motion.span ref={ref} className={className}>
      {prefix}
      {text}
      {suffix}
    </motion.span>
  );
}