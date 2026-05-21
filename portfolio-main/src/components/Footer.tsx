import { motion } from 'motion/react';
import { Instagram, Linkedin, Twitter, Github } from 'lucide-react';

const socials = [
  { icon: Instagram, label: 'Instagram', href: 'https://www.instagram.com/roshan_aron?igsh=MTc4NXB1Z2N1d2lyMw==' },
  { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/roshanaron' },

  { icon: Github, label: 'GitHub', href: 'https://github.com/roshan-aron' },
];

export default function Footer() {
  return (
    <footer className="py-16 bg-black text-white px-8 border-t border-white/5 overflow-hidden">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-2xl font-bold tracking-[0.2em] uppercase font-display"
        >
          <span className="text-accent transition-colors"></span>
        </motion.div>

        <div className="text-zinc-600 text-[10px] uppercase tracking-[0.5em] font-black text-center md:text-left">
          &copy; {new Date().getFullYear()} ALL RIGHTS RESERVED BY ROSHAN ARON
        </div>

        <div className="flex gap-6">
          {socials.map((social) => (
            <motion.a
              key={social.label}
              href={social.href}
              whileHover={{
                scale: 1.2,
                color: 'var(--accent)',
                filter: 'drop-shadow(0 0 8px var(--accent))'
              }}
              className="text-zinc-600 transition-all duration-300"
              aria-label={social.label}
            >
              <social.icon size={22} strokeWidth={1.5} />
            </motion.a>
          ))}
        </div>
      </div>
    </footer>
  );
}
