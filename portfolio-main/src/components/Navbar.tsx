import { motion } from 'motion/react';

const navLinks = [
  { name: 'HOME', href: '#home' },
  { name: 'ABOUT', href: '#about' },
  { name: 'SKILLS', href: '#skills' },
  { name: 'PROJECTS', href: '#projects' },
  { name: 'CERTIFICATES', href: '#certificates' },
  { name: 'CONTACT ME', href: '#contact' },
];

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-8 py-6 flex justify-between items-center bg-black/50 backdrop-blur-sm border-b border-white/10">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="text-white font-bold text-xl tracking-wider"
      >
        WELCOME !
      </motion.div>
      <div className="flex gap-8">
        {navLinks.map((link, i) => (
          <motion.a
            key={link.name}
            href={link.href}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="text-white hover:text-accent transition-colors text-sm font-medium tracking-widest"
          >
            {link.name}
          </motion.a>
        ))}
      </div>
    </nav>
  );
}
