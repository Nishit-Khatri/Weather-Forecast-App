"use client"

import { useEffect, useState } from "react"
import { Cloud, CloudRain, CloudSnow, Sun, Loader2 } from "lucide-react"
import { motion } from "framer-motion"

export function Preloader() {
  const [isLoading, setIsLoading] = useState(true)
  const [particles, setParticles] = useState<{ x: number; y: number }[]>([])

  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

useEffect(() => {
  const timer = setTimeout(() => {
    setIsLoading(false);
  }, 2000);

  const width = window.innerWidth;
  const height = window.innerHeight;

  setDimensions({ width, height }); // ✅ Save window dimensions

  const newParticles = Array.from({ length: 15 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
  }));
  setParticles(newParticles);

  return () => clearTimeout(timer);
}, []);


  if (!isLoading) return null

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-amber-50 via-white to-blue-50 z-50 overflow-hidden"
    >
      {/* Background Animation */}
      <div className="absolute inset-0">
        {/* Floating particles */}
        {particles.map((particle, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-amber-200/30 rounded-full"
            initial={{ x: particle.x, y: particle.y }}
            animate={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
            }}
            transition={{
              duration: 8 + Math.random() * 4,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            }}
          />
        ))}

        {/* Animated gradient orbs */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-40 h-40 bg-gradient-to-br from-blue-200/20 to-amber-200/20 rounded-full blur-2xl"
          animate={{
            scale: [1, 1.3, 1],
            x: [0, 60, 0],
            y: [0, -40, 0],
          }}
          transition={{
            duration: 6,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />

        <motion.div
          className="absolute bottom-1/4 right-1/4 w-32 h-32 bg-gradient-to-br from-yellow-200/20 to-blue-200/20 rounded-full blur-2xl"
          animate={{
            scale: [1, 0.7, 1],
            x: [0, -50, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 8,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 1,
          }}
        />
      </div>

      {/* Main loading content */}
      <div className="relative z-10">
        <div className="relative">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 360, 720],
            }}
            transition={{
              duration: 4,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
            className="text-yellow-400"
          >
            <Sun size={80} />
          </motion.div>

          <motion.div
            className="absolute top-0 left-0"
            animate={{
              x: [0, 40, 0],
              y: [0, -20, 0],
              opacity: [0.7, 1, 0.7],
            }}
            transition={{
              duration: 3,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          >
            <Cloud size={40} className="text-blue-300" />
          </motion.div>

          <motion.div
            className="absolute bottom-0 right-0"
            animate={{
              x: [0, -30, 0],
              y: [0, 20, 0],
              opacity: [0.7, 1, 0.7],
            }}
            transition={{
              duration: 2.5,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
              delay: 0.5,
            }}
          >
            <CloudRain size={40} className="text-blue-400" />
          </motion.div>

          <motion.div
            className="absolute top-10 right-0"
            animate={{
              y: [0, 20, 0],
              x: [0, -10, 0],
              opacity: [0.7, 1, 0.7],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 3.5,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
              delay: 1,
            }}
          >
            <CloudSnow size={30} className="text-blue-300" />
          </motion.div>
        </div>

        <motion.div
          className="mt-8 text-gray-800 text-xl font-medium"
          animate={{
            opacity: [0.5, 1, 0.5],
            y: [0, -5, 0],
          }}
          transition={{
            duration: 1.5,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        >
          Weather App Loading...
        </motion.div>

        <motion.div
          className="mt-4 flex items-center gap-2"
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY }}
        >
          <Loader2 className="h-5 w-5 animate-spin text-amber-500" />
          <span className="text-gray-700 text-sm">Fetching weather data</span>
        </motion.div>

        {/* Progress bar */}
        <motion.div className="mt-6 w-64 h-2 bg-gray-200 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-amber-400 to-blue-400"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 2, ease: "easeInOut" }}
          />
        </motion.div>
      </div>
    </motion.div>
  )
}
