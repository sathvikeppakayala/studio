"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const phases = [
  { duration: 4, text: "Breathe in..." },
  { duration: 7, text: "Hold" },
  { duration: 8, text: "Breathe out..." },
];

export function BreathingActivity() {
  const [phaseIndex, setPhaseIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPhaseIndex((prevIndex) => (prevIndex + 1) % phases.length);
    }, phases[phaseIndex].duration * 1000);

    return () => clearInterval(interval);
  }, [phaseIndex]);

  const currentPhase = phases[phaseIndex];
  const isBreathingIn = phaseIndex === 0;
  const isHolding = phaseIndex === 1;

  return (
    <div className="flex flex-col items-center justify-center gap-8 p-8">
      <div className="relative flex h-48 w-48 items-center justify-center">
        <motion.div
          animate={{
            scale: isBreathingIn ? 1.2 : 0.8,
            opacity: isHolding ? 0.8 : 1,
          }}
          transition={{
            duration: currentPhase.duration,
            ease: "easeInOut",
          }}
          className="h-full w-full rounded-full bg-accent"
        />
        <div className="absolute flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={currentPhase.text}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5 }}
              className="text-lg font-medium text-accent-foreground"
            >
              {currentPhase.text}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
      <p className="text-center text-sm text-muted-foreground">
        Follow the rhythm to calm your mind. This is a 4-7-8 breathing technique.
      </p>
    </div>
  );
}
