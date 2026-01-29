"use client";

import React from "react";
import { motion, useScroll, useTransform } from "motion/react";

interface ParallaxSectionProps {
  children: React.ReactNode;
  imageSrc: string;
  imageAlt?: string;
  height?: string;
  width?: string;
  overlayOpacity?: number;
  speed?: number;
  className?: string;
}

export default function ParallaxSection({
  children,
  imageSrc,
  height = "h-screen",
  width = "w-full",
  overlayOpacity = 50,
  speed = 0.5,
  className = "",
}: ParallaxSectionProps) {
  const { scrollYProgress } = useScroll();

  // Transform scroll progress to parallax movement
  // Adjust the range based on speed prop
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", `${speed * 100}%`]
  );

  const scale = useTransform(scrollYProgress, [0, 1], [1, 1 + speed * 0.5]);

  return (
    <div className={`relative ${height} ${width} overflow-hidden ${className}`}>
      {/* Parallax Background */}
      <motion.div
        className="absolute inset-0 w-full h-full"
        style={{
          y,
          scale,
        }}
      >
        <div
          className="w-full h-full bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('${imageSrc}')`,
          }}
        />
      </motion.div>

      {/* Overlay */}
      <div
        className={`absolute inset-0 bg-black`}
        style={{ opacity: overlayOpacity / 100 }}
      />

      {/* Content */}
      <div className="relative h-full z-10">{children}</div>
    </div>
  );
}
