import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { MapPin, Sparkles } from 'lucide-react';
import React, { useRef, MouseEvent } from 'react';

/* ── Floating particle backdrop ── */
const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  size: Math.random() * 3 + 1,
  x: Math.random() * 100,
  y: Math.random() * 100,
  delay: Math.random() * 4,
  duration: Math.random() * 4 + 5,
}));

/* ── 3D tilt card wrapper ── */
function TiltCard({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 150, damping: 20 });
  const springY = useSpring(y, { stiffness: 150, damping: 20 });
  const rotateX = useTransform(springY, [-0.5, 0.5], [12, -12]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-12, 12]);
  const glowX = useTransform(springX, [-0.5, 0.5], [0, 100]);
  const glowY = useTransform(springY, [-0.5, 0.5], [0, 100]);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d', perspective: 800 }}
      className={`relative overflow-hidden ${className}`}
    >
      {/* Dynamic inner glow that follows cursor */}
      <motion.div
        style={{
          background: `radial-gradient(circle at ${glowX}% ${glowY}%, rgba(var(--accent-rgb,147,51,234),0.15) 0%, transparent 70%)`,
          position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none'
        }}
      />
      <div style={{ transform: 'translateZ(20px)', position: 'relative', zIndex: 1 }}>
        {children}
      </div>
    </motion.div>
  );
}

export default function About() {
  const stats = [
    { icon: MapPin,    label: 'Location',     value: 'Chennai, Tamil Nadu', delay: 0.1 },
    { icon: Sparkles,  label: 'Availability',  value: 'Open to Internships', delay: 0.2 },
  ];

  /* Heading character split for staggered reveal */
  const heading = 'About Me';

  return (
    <section
      id="about"
      className="relative py-20 md:py-32 bg-zinc-950 text-white px-6 md:px-8 overflow-hidden"
      style={{ perspective: '1200px' }}
    >
      {/* ── Floating particle layer ── */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {PARTICLES.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full bg-accent/20"
            style={{
              width: p.size,
              height: p.size,
              left: `${p.x}%`,
              top: `${p.y}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.7, 0.2],
              scale: [1, 1.4, 1],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* ── Ambient orb ── */}
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.08, 0.18, 0.08] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-accent blur-[120px] pointer-events-none z-0"
      />
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.05, 0.12, 0.05] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-accent blur-[100px] pointer-events-none z-0"
      />

      <div className="container mx-auto max-w-5xl relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 md:gap-16 items-center">

          {/* ── Text Content ── */}
          <motion.div
            initial={{ opacity: 0, x: -60, rotateY: -15 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="lg:col-span-7 space-y-10"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* Staggered character heading */}
            <div className="overflow-hidden">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={{ visible: { transition: { staggerChildren: 0.06 } } }}
                className="flex gap-[2px]"
              >
                {heading.split('').map((char, i) => (
                  <motion.span
                    key={i}
                    variants={{
                      hidden: { opacity: 0, y: 40, rotateX: -90 },
                      visible: { opacity: 1, y: 0, rotateX: 0 },
                    }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                    className="text-2xl md:text-3xl font-bold tracking-[0.35em] text-accent uppercase inline-block"
                    style={{ transformOrigin: 'bottom center', display: char === ' ' ? 'inline-block' : undefined, minWidth: char === ' ' ? '0.5em' : undefined }}
                  >
                    {char}
                  </motion.span>
                ))}
              </motion.div>
            </div>

            {/* Bio paragraphs — larger font, slide-up stagger */}
            <div className="space-y-7">
              {[
                "I'm Roshan, a 2nd-year B.E. Computer Science student with a sharp interest in Full Stack Development and AI. I build with Python, Java, React, and modern web technologies — and I've already put that to use in hands-on projects, including a personal portfolio and a data visualization tool.",
                "I'm drawn to problems that don't have obvious answers, which is probably why I enjoy both backend logic and UI design equally. My strengths lie in quick learning, clean thinking, and not giving up when something breaks — and it always does. I'm working toward a career at the intersection of intelligent systems and great user experiences.",
              ].map((text, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 0.2 + i * 0.2, ease: 'easeOut' }}
                  className="text-zinc-400 text-base md:text-xl lg:text-2xl leading-relaxed font-light tracking-wide"
                >
                  {text}
                </motion.p>
              ))}
            </div>
          </motion.div>

          {/* ── 3D Stat Cards ── */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-6">
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 40, rotateX: -30, scale: 0.85 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: stat.delay, ease: 'easeOut' }}
              >
                <TiltCard className="bg-zinc-900/50 border border-white/5 p-8 rounded-3xl backdrop-blur-sm group transition-all duration-300 hover:border-accent/30 animate-glow-pulse">
                  <div className="flex items-center gap-4 mb-3">
                    <motion.div
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                      className="p-2 rounded-lg bg-accent/10 text-accent group-hover:bg-accent group-hover:text-black transition-all"
                    >
                      <stat.icon size={18} strokeWidth={2.5} />
                    </motion.div>
                    <p className="text-[10px] uppercase tracking-[0.4em] text-zinc-600 group-hover:text-accent transition-colors font-black">
                      {stat.label}
                    </p>
                  </div>
                  <p className="text-2xl font-bold uppercase tracking-tight ml-1">{stat.value}</p>

                  {/* Shimmer sweep on hover */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-shimmer pointer-events-none rounded-3xl" />
                </TiltCard>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
