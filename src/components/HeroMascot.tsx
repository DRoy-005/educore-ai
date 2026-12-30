'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';

interface HeroMascotProps {
  onInteract: () => void;
}

export const HeroMascot: React.FC<HeroMascotProps> = ({ onInteract }) => {
  return (
    <div className="relative flex items-center justify-center w-full">
      {/* True-transparent PNG campus community figures directly on the hero background */}
      <motion.button
        type="button"
        onClick={onInteract}
        aria-label="Open EduCore AI live console"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ y: -3, scale: 1.015 }}
        whileTap={{ scale: 0.99 }}
        className="group relative w-full max-w-[380px] sm:max-w-[440px] md:max-w-[500px] lg:max-w-[580px] aspect-[1072/771] bg-transparent cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B2A55] dark:focus-visible:ring-[#D8BC7A] rounded-2xl"
      >
        <Image
          src="/assets/educore-campus-figures.png"
          alt="Semi-realistic editorial figures of a school administrator, dean, parent, school student, and college student walking together"
          fill
          unoptimized
          priority
          sizes="(max-width: 640px) 380px, (max-width: 1024px) 500px, 580px"
          className="object-contain select-none transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02] drop-shadow-[0_14px_24px_rgba(28,23,32,0.12)] dark:drop-shadow-[0_16px_28px_rgba(0,0,0,0.45)]"
        />
      </motion.button>
    </div>
  );
};
