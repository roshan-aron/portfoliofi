import { motion } from 'motion/react';
import { Instagram, Linkedin, Github, Mail, Download, MoveDown } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';

const themes = [
  { color: '#a855f7', name: 'Purple' },
  { color: '#0ea5e9', name: 'Sky' },
  { color: '#10b981', name: 'Emerald' },
  { color: '#f97316', name: 'Orange' },
  { color: '#ef4444', name: 'Rose' },
  { color: '#87CEEB', name: 'Blue' },
  { color: '#facc15', name: 'Yellow' },
  { color: '#ec4899', name: 'Pink' },
  { color: '#06b6d4', name: 'Cyan' },
];

export default function Hero() {
  const [themeIndex, setThemeIndex] = useState(0);
  const themeIndexRef = useRef(0);

  // Auto-cycle accent color every 10 seconds
  useEffect(() => {
    document.documentElement.style.setProperty('--accent', themes[0].color);

    const interval = setInterval(() => {
      const nextIndex = (themeIndexRef.current + 1) % themes.length;
      themeIndexRef.current = nextIndex;
      setThemeIndex(nextIndex);
      document.documentElement.style.setProperty('--accent', themes[nextIndex].color);
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden bg-black text-white px-8 py-20 font-sans">

      <div className="container mx-auto flex flex-col lg:flex-row items-center justify-between gap-8 md:gap-16 z-10 mt-16 md:mt-32">
        {/* Profile Image with Depth */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative w-full lg:w-1/2 aspect-square max-w-[280px] md:max-w-md mx-auto lg:mx-0 overflow-hidden rounded-[2rem] bg-transparent group"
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
        <div className="w-full lg:w-1/2 space-y-6 md:space-y-10 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center justify-center lg:justify-start gap-4 mb-6">
              <div className="h-[1px] w-8 bg-accent transition-colors" />
              <span className="text-accent font-bold tracking-[0.3em] md:tracking-[0.6em] text-[10px] md:text-xs uppercase transition-colors">Digital Craftsman</span>
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-9xl font-bold leading-[0.85] tracking-tighter uppercase font-display">
              I AM <span className="text-accent block transition-colors duration-700">ROSHAN</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-zinc-500 max-w-xl mx-auto lg:mx-0 text-sm md:text-lg lg:text-xl leading-relaxed uppercase tracking-wide md:tracking-wider font-light"
          >
            Engineering <span className="text-white">high-performance</span> digital products.
            Student by day, <span className="text-accent font-medium">visionary creator</span> by night.
          </motion.p>

          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-6 md:gap-8 pt-4">
            <motion.a
              href="/Roshan A.pdf"
              download="Roshan_A_Resume.pdf"
              whileHover={{
                scale: 1.05,
                backgroundColor: 'white',
                color: 'black',
                boxShadow: '0 0 30px rgba(255,255,255,0.2)'
              }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-3 md:gap-4 bg-accent text-white px-8 md:px-12 py-4 md:py-5 rounded-full font-bold uppercase tracking-[0.15em] md:tracking-[0.2em] text-xs md:text-sm transition-all duration-500 shadow-2xl shadow-accent/20 cursor-pointer"
            >
              RESUME <Download size={20} />
            </motion.a>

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
