import React from "react";
import { motion } from "framer-motion";

const JellyfishBackground = () => {
  // Create multiple jellyfish-like elements
  const jellyfish = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 100 + 50, // 50-150px
    duration: Math.random() * 20 + 15, // 15-35 seconds
    delay: Math.random() * 5,
  }));

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {jellyfish.map((fish) => (
        <motion.div
          key={fish.id}
          className="absolute opacity-29"
          style={{
            left: `${fish.x}%`,
            top: `${fish.y}%`,
          }}
          animate={{
            x: [0, 100, -50, 0],
            y: [0, -80, 100, 0],
            rotate: [0, 180, 360],
            scale: [1, 1.2, 0.8, 1],
          }}
          transition={{
            duration: fish.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: fish.delay,
          }}
        >
          {/* Jellyfish body */}
          <div
            className="relative"
            style={{ width: fish.size, height: fish.size }}
          >
            {/* Main body */}
            <motion.div
              className="bg-gradient-to-br from-amber-700/30 to-yellow-500/30 rounded-full blur-sm"
              style={{ width: '100%', height: '80%' }}
              animate={{
                scaleY: [1, 1.1, 1],
                scaleX: [1, 0.9, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: fish.delay,
              }}
            />

            {/* Tentacles */}
            <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2">
              {Array.from({ length: 6 }, (_, i) => (
                <motion.div
                  key={i}
                  className="bg-gradient-to-b from-amber-600/40 to-transparent w-1 origin-top"
                  style={{
                    height: fish.size * 0.6,
                    marginLeft: `${(i - 2.5) * 8}px`,
                  }}
                  animate={{
                    rotate: [0, 10, -10, 0],
                    scaleY: [1, 1.2, 1],
                  }}
                  transition={{
                    duration: 3 + Math.random(),
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: fish.delay + i * 0.2,
                  }}
                />
              ))}
            </div>

            {/* Inner glow */}
            <motion.div
              className="absolute inset-4 bg-amber-600/20 rounded-full blur-md"
              animate={{
                opacity: [0.2, 0.5, 0.2],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: fish.delay,
              }}
            />
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default JellyfishBackground;