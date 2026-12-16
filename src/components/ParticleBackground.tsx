import { useEffect, useState } from 'react';
import { motion } from 'motion/react';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  backgroundColor: string;
  boxShadow: string;
  xKeyframes: number[];
}

const ParticleBackground = () => {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const isMobile = window.innerWidth < 768;
    const count = isMobile ? 10 : 22;

    const newParticles = Array.from({ length: count }).map((_, i) => {
      const size = Math.random() * 2.5 + 1;
      const isGold = Math.random() > 0.45;
      const color = isGold ? '#E9BA77' : '#7CA0CA';
      const shadowColor = isGold ? 'rgba(233, 186, 119, 0.35)' : 'rgba(124, 160, 202, 0.35)';
      const drift = Math.random() * 32 - 16;

      return {
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size,
        duration: Math.random() * 16 + 16,
        delay: Math.random() * -10,
        backgroundColor: color,
        boxShadow: `0 0 ${size * 1.5}px ${shadowColor}`,
        xKeyframes: [0, drift, 0],
      };
    });
    setParticles(newParticles);
  }, []);

  return (
    <div 
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-solne-light"
      style={{
        background: `radial-gradient(circle at 85% 12%, rgba(233, 186, 119, 0.14) 0%, transparent 55%),
                     radial-gradient(circle at 12% 85%, rgba(78, 110, 150, 0.14) 0%, transparent 60%),
                     radial-gradient(circle at 45% 40%, rgba(124, 160, 202, 0.08) 0%, transparent 60%),
                     #FAF8F4`,
      }}
    >
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.x}%`,
            top: `${p.y}%`,
            backgroundColor: p.backgroundColor,
            boxShadow: p.boxShadow,
          }}
          animate={{
            y: [0, -100, 0],
            x: p.xKeyframes,
            opacity: [0.1, 0.4, 0.1],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: "linear",
            delay: p.delay,
          }}
        />
      ))}
    </div>
  );
};

export default ParticleBackground;
