"use client"

import { motion } from "framer-motion"
import { useEffect, useState } from "react"

interface WeatherBackgroundProps {
  weatherCondition?: string
}

export function WeatherBackground({ weatherCondition = "sunny" }: WeatherBackgroundProps) {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; delay: number }>>([])

  useEffect(() => {
    // Generate particles based on weather condition
    const particleCount = weatherCondition.includes("rain") ? 50 : weatherCondition.includes("snow") ? 30 : 15
    const newParticles = Array.from({ length: particleCount }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 5,
    }))
    setParticles(newParticles)
  }, [weatherCondition])

  const getParticleStyle = () => {
    if (weatherCondition.toLowerCase().includes("rain")) {
      return "bg-blue-400/60 w-0.5 h-4 rounded-full"
    } else if (weatherCondition.toLowerCase().includes("snow")) {
      return "bg-white/80 w-2 h-2 rounded-full"
    } else if (weatherCondition.toLowerCase().includes("cloud")) {
      return "bg-gray-300/40 w-3 h-3 rounded-full"
    } else {
      return "bg-yellow-300/40 w-1 h-1 rounded-full"
    }
  }

  const getAnimationProps = () => {
    if (weatherCondition.toLowerCase().includes("rain")) {
      return {
        y: ["0vh", "100vh"],
        x: [0, -20],
        duration: 1 + Math.random() * 2,
      }
    } else if (weatherCondition.toLowerCase().includes("snow")) {
      return {
        y: ["0vh", "100vh"],
        x: [0, Math.random() * 40 - 20],
        duration: 3 + Math.random() * 4,
      }
    } else {
      return {
        y: [0, Math.random() * 20 - 10],
        x: [0, Math.random() * 20 - 10],
        duration: 4 + Math.random() * 6,
      }
    }
  }

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Weather-specific particles */}
      {particles.map((particle) => {
        const animationProps = getAnimationProps()
        return (
          <motion.div
            key={particle.id}
            className={`absolute ${getParticleStyle()}`}
            style={{
              left: `${particle.x}%`,
              top: "-10px",
            }}
            initial={{ opacity: 0 }}
            animate={{
              ...animationProps,
              opacity: [0, 1, 1, 0],
            }}
            transition={{
              duration: animationProps.duration,
              delay: particle.delay,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            }}
          />
        )
      })}

      {/* Weather-specific background effects */}
      {weatherCondition.toLowerCase().includes("thunder") && (
        <motion.div
          className="absolute inset-0 bg-gray-900/10"
          animate={{
            opacity: [0, 0, 0, 0.3, 0, 0, 0],
          }}
          transition={{
            duration: 0.5,
            repeat: Number.POSITIVE_INFINITY,
            repeatDelay: 3 + Math.random() * 5,
          }}
        />
      )}

      {weatherCondition.toLowerCase().includes("sunny") && (
        <motion.div
          className="absolute top-10 right-10 w-20 h-20 bg-yellow-300/20 rounded-full blur-xl"
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
      )}
    </div>
  )
}
