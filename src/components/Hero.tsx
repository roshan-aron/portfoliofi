import { motion, useAnimate, useMotionValue, useTransform } from 'motion/react';
import { Instagram, Linkedin, Github, Mail, Download, MoveDown, Lightbulb } from 'lucide-react';
import { useState, useEffect } from 'react';

const themes = [
  { color: '#a855f7', name: 'Purple' },
  { color: '#0ea5e9', name: 'Sky' },
  { color: '#10b981', name: 'Emerald' },
  { color: '#f97316', name: 'Orange' },
  { color: '#ef4444', name: 'Rose' },
  { color: '#87CEEB', name: 'Blue' },
  { color: 'yellow', name: 'Yellow' },
  { color: 'pink', name: 'Pink' },
  { color: 'cyan', name: 'Cyan' },

];

export default function Hero() {
  const [themeIndex, setThemeIndex] = useState(0);
  const [isPulling, setIsPulling] = useState(false);
  const [scope, animate] = useAnimate();

  // Dynamic rope stretching
  const dragY = useMotionValue(0);
  const initialRopeHeight = 80;
  const ropeHeight = useTransform(dragY, (y) => initialRopeHeight + y);

  const switchTheme = () => {
    const nextIndex = (themeIndex + 1) % themes.length;
    setThemeIndex(nextIndex);
    const nextTheme = themes[nextIndex];

    // Update the CSS variable for the whole app
    document.documentElement.style.setProperty('--accent', nextTheme.color);

    // Visual feedback when switched
    animate(scope.current, {
      scale: [1, 1.25, 1],
      filter: ['brightness(1)', 'brightness(2)', 'brightness(1)']
    }, { duration: 0.4, ease: "easeOut" });
  };

  useEffect(() => {
    document.documentElement.style.setProperty('--accent', themes[0].color);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden bg-black text-white px-8 py-20 font-sans">
      {/* Absolute Container for Energy Core Switch */}
      <div className="absolute top-0 left-0 right-0 h-[400px] pointer-events-none flex justify-center z-50">
        {/* The Tether (Laser/Cable) */}
        <motion.div
          style={{ height: ropeHeight }}
          className="absolute top-0 w-[1px] bg-gradient-to-b from-transparent via-white/40 to-white shadow-[0_0_8px_rgba(255,255,255,0.4)] origin-top"
        />

        {/* The Core assembly */}
        <motion.div
          ref={scope}
          drag="y"
          style={{ y: dragY }}
          dragConstraints={{ top: 0, bottom: 100 }}
          dragElastic={0.15}
          dragSnapToOrigin
          onDragStart={() => setIsPulling(true)}
          onDragEnd={(_, info) => {
            setIsPulling(false);
            if (info.offset.y > 60) {
              switchTheme();
            }
          }}
          className="absolute top-[80px] cursor-grab active:cursor-grabbing group pointer-events-auto flex flex-col items-center"
        >
          {/* Circular Text Guidance - Perfectly Centered */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 flex items-center justify-center pointer-events-none opacity-0 group-hover:opacity-40 transition-opacity duration-700"
          >
            <svg className="w-full h-full text-[7px] tracking-[0.4em] fill-white uppercase font-black">
              <path id="heroCirclePath" d="M 20,50 A 30,30 0 1,1 80,50 A 30,30 0 1,1 20,50" fill="transparent" />
              <text>
                <textPath href="#heroCirclePath">PULL DOWN TO REWIRE REALITY • </textPath>
              </text>
            </svg>
          </motion.div>

          {/* Refraction Rings */}
          <motion.div
            animate={{
              rotate: [0, 180, 360],
              scale: isPulling ? 1.2 : 1
            }}
            transition={{
              rotate: { duration: 10, repeat: Infinity, ease: "linear" },
              scale: { duration: 0.3 }
            }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 border border-white/5 rounded-full"
          />
          <motion.div
            animate={{
              rotate: [360, 180, 0],
              scale: isPulling ? 1.4 : 1
            }}
            transition={{
              rotate: { duration: 15, repeat: Infinity, ease: "linear" },
              scale: { duration: 0.3 }
            }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 border border-white/10 rounded-full border-dashed"
          />

          {/* Main Energy Glow */}
          <motion.div
            animate={{
              scale: isPulling ? 2.8 : 1.2,
              opacity: isPulling ? 0.9 : 0.3,
              backgroundColor: themes[themeIndex].color,
              boxShadow: `0 0 100px ${themes[themeIndex].color}, 0 0 200px ${themes[themeIndex].color}33`,
            }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full blur-3xl -z-10 transition-all duration-500"
          />

          {/* The Prismatic Core Body */}
          <div className="relative flex flex-col items-center select-none pt-4">
            {/* Upper Connector */}
            <div className="w-1.5 h-12 bg-gradient-to-b from-white/20 to-zinc-800 rounded-full z-20 mb-[-8px]" />

            {/* The Core */}
            <motion.div
              animate={{
                scale: isPulling ? [1, 1.3, 1] : 1,
                rotate: 180,
                color: themes[themeIndex].color,
                filter: isPulling
                  ? `drop-shadow(0 0 40px ${themes[themeIndex].color}) drop-shadow(0 0 60px ${themes[themeIndex].color})`
                  : `drop-shadow(0 0 20px ${themes[themeIndex].color}) drop-shadow(0 0 30px ${themes[themeIndex].color})`
              }}
              transition={{
                scale: { repeat: isPulling ? Infinity : 0, duration: 0.8 },
                color: { duration: 0.5 },
                filter: { duration: 0.3 }
              }}
              className="relative flex items-center justify-center z-10 mt-2"
            >
              <Lightbulb size={56} strokeWidth={1.5} />
            </motion.div>
          </div>
        </motion.div>
      </div>

      <div className="container mx-auto flex flex-col lg:flex-row items-center justify-between gap-16 z-10 mt-32">
        {/* Profile Image with Depth */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative w-full lg:w-1/2 aspect-square max-w-md overflow-hidden rounded-[2rem] bg-transparent group"
        >
          <img
            src="/hero.jpeg"
            alt="Roshan"
            className="w-full h-full object-cover grayscale brightness-50 contrast-125 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-1000 ease-in-out scale-105 group-hover:scale-100"
            style={{
              maskImage: 'radial-gradient(circle at center, black 30%, transparent 90%)',
              WebkitMaskImage: 'radial-gradient(circle at center, black 30%, transparent 90%)'
            }}
            referrerPolicy="no-referrer"
          />
        </motion.div>

        {/* Text Content */}
        <div className="w-full lg:w-1/2 space-y-10 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center justify-center lg:justify-start gap-4 mb-6">
              <div className="h-[1px] w-8 bg-accent transition-colors" />
              <span className="text-accent font-bold tracking-[0.6em] text-[10px] md:text-xs uppercase transition-colors">Digital Craftsman</span>
            </div>
            <h1 className="text-6xl md:text-9xl font-bold leading-[0.85] tracking-tighter uppercase font-display">
              I AM <span className="text-accent block transition-colors duration-700">ROSHAN</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-zinc-500 max-w-xl mx-auto lg:mx-0 text-lg md:text-xl leading-relaxed uppercase tracking-wider font-light"
          >
            Engineering <span className="text-white">high-performance</span> digital products.
            Student by day, <span className="text-accent font-medium">visionary creator</span> by night.
          </motion.p>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-8 pt-4">
            <motion.button
              whileHover={{
                scale: 1.05,
                backgroundColor: 'white',
                color: 'black',
                boxShadow: '0 0 30px rgba(255,255,255,0.2)'
              }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-4 bg-accent text-white px-12 py-5 rounded-full font-bold uppercase tracking-[0.2em] text-sm transition-all duration-500 shadow-2xl shadow-accent/20"
            >
              RESUME <Download size={20} />
            </motion.button>

            <div className="flex gap-6">
              {[
                { Icon: Instagram, href: "https://www.instagram.com/roshan_aron?igsh=MTc4NXB1Z2N1d2lyMw==" },
                { Icon: Linkedin, href: "https://www.linkedin.com/in/roshanaron" },
                { Icon: Github, href: "https://github.com/roshan-aron" },
                { Icon: Mail, href: "#contact" }
              ].map(({ Icon, href }, i) => (
                <motion.a
                  key={i}
                  href={href}
                  target={href.startsWith('http') ? "_blank" : undefined}
                  rel={href.startsWith('http') ? "noopener noreferrer" : undefined}
                  whileHover={{ y: -6, color: 'var(--accent)', filter: 'drop-shadow(0 0 8px var(--accent))' }}
                  className="text-zinc-700 hover:text-white transition-all duration-300"
                >
                  <Icon size={26} strokeWidth={1} />
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Downward indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-12 flex flex-col items-center gap-4 opacity-50"
      >
        <div className="w-[1px] h-16 bg-gradient-to-b from-accent to-transparent transition-colors" />
        <MoveDown size={20} className="text-accent transition-colors" />
      </motion.div>
    </section>
  );
}
