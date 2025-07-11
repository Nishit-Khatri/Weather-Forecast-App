"use client";

import { motion } from "framer-motion";
import { useState,useEffect } from "react";
import { Cloud, CloudRain, Sun } from "lucide-react";

export function BackgroundAnimations() {
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [clouds, setClouds] = useState<any[]>([]);
  const [suns, setSuns] = useState<any[]>([]);
  const [raindrops, setRaindrops] = useState<any[]>([]);
  const [particles, setParticles] = useState<any[]>([]);
  
  useEffect(() => {
    const width = window.innerWidth;
    const height = window.innerHeight;
    setDimensions({ width, height });
  
    const generateFloatingElements = (
      count: number,
      Element: React.ElementType,
      className: string
    ) => {
      return Array.from({ length: count }, (_, i) => ({
        id: i,
        Element,
        className,
        initialX: Math.random() * width,
        initialY: Math.random() * height,
        duration: 15 + Math.random() * 10,
        delay: Math.random() * 5,
        size: 20 + Math.random() * 20,
      }));
    };
  
    setClouds(generateFloatingElements(6, Cloud, "text-white/20"));
    setSuns(generateFloatingElements(3, Sun, "text-yellow-300/30"));
    setRaindrops(generateFloatingElements(8, CloudRain, "text-blue-300/25"));
  
    const particles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * width,
      y: Math.random() * height,
    }));
    setParticles(particles);
  }, []);
  

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Animated Gradient Background */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-amber-50 via-white to-blue-50"
        animate={{
          background: [
            "linear-gradient(135deg, #fef7cd 0%, #ffffff 50%, #dbeafe 100%)",
            "linear-gradient(135deg, #fef3c7 0%, #f8fafc 50%, #e0f2fe 100%)",
            "linear-gradient(135deg, #fef7cd 0%, #ffffff 50%, #dbeafe 100%)",
          ],
        }}
        transition={{
          duration: 8,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      />

      {/* Floating Clouds */}
      {clouds.map((cloud) => (
        <motion.div
          key={`cloud-${cloud.id}`}
          className="absolute"
          initial={{
            x: -100,
            y: cloud.initialY,
            opacity: 0,
          }}
          animate={{
            x: window.innerWidth + 100,
            y: cloud.initialY + Math.sin(cloud.id) * 50,
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: cloud.duration,
            delay: cloud.delay,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        >
          <cloud.Element size={cloud.size} className={cloud.className} />
        </motion.div>
      ))}

      {/* Floating Suns */}
      {suns.map((sun) => (
        <motion.div
          key={`sun-${sun.id}`}
          className="absolute"
          initial={{
            x: sun.initialX,
            y: window.innerHeight + 100,
            opacity: 0,
            rotate: 0,
          }}
          animate={{
            x: sun.initialX + Math.sin(sun.id) * 100,
            y: -100,
            opacity: [0, 0.8, 0.8, 0],
            rotate: 360,
          }}
          transition={{
            duration: sun.duration,
            delay: sun.delay,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        >
          <sun.Element size={sun.size} className={sun.className} />
        </motion.div>
      ))}

      {/* Floating Rain Elements */}
      {raindrops.map((rain) => (
        <motion.div
          key={`rain-${rain.id}`}
          className="absolute"
          initial={{
            x: rain.initialX,
            y: -100,
            opacity: 0,
          }}
          animate={{
            x: rain.initialX - 50,
            y: window.innerHeight + 100,
            opacity: [0, 0.6, 0.6, 0],
          }}
          transition={{
            duration: rain.duration * 0.5,
            delay: rain.delay,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        >
          <rain.Element size={rain.size} className={rain.className} />
        </motion.div>
      ))}

      {/* Floating Particles */}
      <div className="absolute inset-0">
      {particles.map((p, i) => (
        <motion.div
          key={`particle-${i}`}
          className="absolute w-1 h-1 bg-amber-200/40 rounded-full"
          initial={{ x: p.x, y: p.y }}
          animate={{
            x: Math.random() * screen.width,
            y: Math.random() * screen.height,
          }}
          transition={{
            duration: 10 + Math.random() * 10,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        />
      ))}
    </div>

      {/* Animated Shapes */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-32 h-32 bg-gradient-to-br from-blue-100/30 to-amber-100/30 rounded-full blur-xl"
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 50, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 12,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute top-3/4 right-1/4 w-24 h-24 bg-gradient-to-br from-amber-100/30 to-blue-100/30 rounded-full blur-xl"
        animate={{
          scale: [1, 0.8, 1],
          x: [0, -40, 0],
          y: [0, 40, 0],
        }}
        transition={{
          duration: 15,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
          delay: 2,
        }}
      />

      <motion.div
        className="absolute top-1/2 right-1/3 w-20 h-20 bg-gradient-to-br from-yellow-100/30 to-blue-100/30 rounded-full blur-xl"
        animate={{
          scale: [1, 1.3, 1],
          x: [0, 30, 0],
          y: [0, -50, 0],
        }}
        transition={{
          duration: 18,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
          delay: 4,
        }}
      />
    </div>
  );
}
