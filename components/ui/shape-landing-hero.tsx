"use client";

import { motion } from "framer-motion";
import { Circle, Wrench } from "lucide-react";
import { cn } from "@/lib/utils";

function ElegantShape({
  className,
  delay = 0,
  size = 200,
  rotate = 0,
  color = "text-white/[0.15]",
}: {
  className?: string;
  delay?: number;
  size?: number;
  rotate?: number;
  color?: string;
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: -150,
        rotate: rotate - 15,
      }}
      animate={{
        opacity: 1,
        y: 0,
        rotate: rotate,
      }}
      transition={{
        duration: 2.4,
        delay,
        ease: [0.23, 0.86, 0.39, 0.96],
        opacity: { duration: 1.2 },
      }}
      className={cn("absolute", className)}
    >
      <motion.div
        animate={{
          y: [0, 15, 0],
          rotate: [0, 8, -8, 0],
        }}
        transition={{
          duration: 12,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
        className="relative"
      >
        <Wrench
          size={size}
          className={cn(color, "drop-shadow-[0_8px_32px_rgba(156,163,175,0.3)]")}
          strokeWidth={1.2}
          fill="currentColor"
        />
      </motion.div>
    </motion.div>
  );
}

function HeroGeometric({
  badge = "Design Collective",
  title1 = "Elevate Your Digital Vision",
  title2 = "Crafting Exceptional Websites",
  description = "",
}: {
  badge?: string;
  title1?: string;
  title2?: string;
  description?: string;
}) {
  const fadeUpVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 1,
        delay: 0.5 + i * 0.2,
        ease: [0.25, 0.4, 0.25, 1] as [number, number, number, number],
      },
    }),
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#030303]">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/car-background.jpg')" }}
      />
      <div className="absolute inset-0 bg-black/50" />

      <div className="absolute inset-0 overflow-hidden">
        <ElegantShape
          delay={0.3}
          size={260}
          rotate={12}
          color="text-gray-400/30"
          className="left-[-5%] md:left-[0%] top-[15%] md:top-[20%]"
        />

        <ElegantShape
          delay={0.5}
          size={220}
          rotate={-35}
          color="text-gray-300/25"
          className="right-[-2%] md:right-[5%] top-[65%] md:top-[70%]"
        />

        <ElegantShape
          delay={0.4}
          size={160}
          rotate={-8}
          color="text-gray-400/20"
          className="left-[5%] md:left-[10%] bottom-[5%] md:bottom-[10%]"
        />

        <ElegantShape
          delay={0.6}
          size={120}
          rotate={45}
          color="text-gray-300/25"
          className="right-[15%] md:right-[20%] top-[10%] md:top-[12%]"
        />

        <ElegantShape
          delay={0.7}
          size={90}
          rotate={-25}
          color="text-gray-400/20"
          className="left-[20%] md:left-[25%] top-[5%] md:top-[10%]"
        />
      </div>

      <div className="relative z-10 container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            custom={0}
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.08] mb-8 md:mb-12"
          >
            <Circle className="h-2 w-2 fill-green-500" />
            <span className="text-sm text-white/60 tracking-wide">
              {badge}
            </span>
          </motion.div>

          <motion.div
            custom={1}
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
          >
            <h1 className="text-4xl sm:text-6xl md:text-8xl font-bold mb-6 md:mb-8 tracking-tight">
              <span
                style={{
                  backgroundImage: "linear-gradient(135deg, #4B5563 0%, #9CA3AF 15%, #F3F4F6 30%, #FFFFFF 50%, #F3F4F6 70%, #9CA3AF 85%, #4B5563 100%)",
                }}
                className="bg-clip-text text-transparent"
              >
                {title1}
              </span>
              <br />
              <span
                style={{
                  backgroundImage: "linear-gradient(135deg, #4B5563 0%, #9CA3AF 15%, #F3F4F6 30%, #FFFFFF 50%, #F3F4F6 70%, #9CA3AF 85%, #4B5563 100%)",
                }}
                className="bg-clip-text text-transparent"
              >
                {title2}
              </span>
            </h1>
          </motion.div>

          <motion.div
            custom={2}
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
          >
            <p className="text-base sm:text-lg md:text-xl text-white/40 mb-8 leading-relaxed font-light tracking-wide max-w-xl mx-auto px-4">
              {description}
            </p>
          </motion.div>
        </div>
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-transparent to-[#030303]/80 pointer-events-none" />
    </div>
  );
}

export { HeroGeometric };
