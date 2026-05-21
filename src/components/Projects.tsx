import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { ExternalLink, Github } from 'lucide-react';
import React, { useRef, MouseEvent } from 'react';

const projects = [
  {
    title: 'Krishi Connect',
    category: 'Agricultural Marketplace',
    image: 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?auto=format&fit=crop&q=80&w=800',
    tags: ['Spring Boot', 'Java', 'MySQL'],
    github: 'https://github.com/roshan-aron/Krishi-Connect',
  },
  {
    title: 'Zuno',
    category: 'Music App',
    image: '/logo.jpeg',
    tags: ['React', 'Node.js', 'Tailwind CSS'],
    github: 'https://github.com/roshan-aron/neoplay',
  },
  /*{
    title: 'Pulse Analytics',
    category: 'Dashboard System',
    image: 'https://images.unsplash.com/photo-1551288049-bbda4833effb?auto=format&fit=crop&q=80&w=800',
    tags: ['D3.js', 'Firebase', 'Tailwind'],
  },
  {
    title: 'Gravity Engine',
    category: 'Physics Playground',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800',
    tags: ['Three.js', 'Canvas', 'GLSL'],
  },
  {
    title: 'Zenit Social',
    category: 'Mobile Application',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800',
    tags: ['React Native', 'TypeScript', 'Redux'],
  },*/
];

function ProjectCard({ project, i }: { project: typeof projects[0]; i: number; key?: React.Key }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 150, damping: 18 });
  const sy = useSpring(y, { stiffness: 150, damping: 18 });
  const rotateX = useTransform(sy, [-0.5, 0.5], [8, -8]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-8, 8]);
  const shadowX = useTransform(sx, [-0.5, 0.5], [-20, 20]);
  const shadowY = useTransform(sy, [-0.5, 0.5], [-20, 20]);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width - 0.5);
    y.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 80, rotateX: -20 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.9, delay: (i % 2) * 0.2, ease: 'easeOut' }}
      onMouseMove={handleMove}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
        perspective: 1000,
      }}
      className="group"
    >
      {/* Image container with 3D lift */}
      <motion.div
        style={{
          transform: 'translateZ(0px)',
          boxShadow: `${shadowX.get()}px ${shadowY.get()}px 60px rgba(0,0,0,0.6)`,
        }}
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.4 }}
        className="relative aspect-[4/3] overflow-hidden mb-8 bg-zinc-900 rounded-[2.5rem] shadow-2xl group-hover:shadow-accent/10 transition-shadow duration-700"
      >
        <motion.img
          whileHover={{ scale: 1.12 }}
          transition={{ duration: 1.2, ease: 'circOut' }}
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 opacity-40 group-hover:opacity-100 scale-110"
          referrerPolicy="no-referrer"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-6 md:p-10 translate-y-6 group-hover:translate-y-0">
          <div className="flex gap-4 mb-6">
            {/* Only show ExternalLink if there's a link property */}
            {(project as any).link && (
              <motion.a
                href={(project as any).link}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.15, y: -4, backgroundColor: 'white', color: 'black' }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="bg-black/80 backdrop-blur-md text-white p-4 rounded-2xl border border-white/10 flex items-center justify-center"
              >
                <ExternalLink size={24} />
              </motion.a>
            )}

            {/* Show Github if there's a github property */}
            {(project as any).github && (
              <motion.a
                href={(project as any).github}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.15, y: -4, backgroundColor: 'white', color: 'black' }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="bg-black/80 backdrop-blur-md text-white p-4 rounded-2xl border border-white/10 flex items-center justify-center"
              >
                <Github size={24} />
              </motion.a>
            )}

            {/* Fallback for projects that don't have links yet to keep the UI looking consistent */}
            {!(project as any).link && !(project as any).github && [ExternalLink, Github].map((Icon, bi) => (
              <motion.button
                key={bi}
                whileHover={{ scale: 1.15, y: -4, backgroundColor: 'white', color: 'black' }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="bg-black/80 backdrop-blur-md text-white p-4 rounded-2xl border border-white/10 flex items-center justify-center"
              >
                <Icon size={24} />
              </motion.button>
            ))}
          </div>
        </div>

        {/* Shimmer on hover */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 animate-shimmer pointer-events-none" />
      </motion.div>

      {/* Text — lifts forward in Z */}
      <motion.div
        style={{ transform: 'translateZ(30px)' }}
        className="space-y-4 px-4"
      >
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-baseline gap-2">
          <h4 className="text-2xl md:text-3xl lg:text-4xl font-bold uppercase tracking-tight group-hover:text-accent transition-colors duration-500">
            {project.title}
          </h4>
          <p className="text-zinc-600 text-xs font-bold tracking-[0.3em] uppercase">{project.category}</p>
        </div>

        <div className="flex flex-wrap gap-3">
          {project.tags.map((tag, ti) => (
            <motion.span
              key={tag}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 + ti * 0.05 }}
              whileHover={{
                scale: 1.1,
                backgroundColor: 'var(--accent)',
                color: 'black',
                borderColor: 'transparent',
                boxShadow: '0 0 15px var(--accent)',
              }}
              className="text-[9px] font-bold border border-white/5 bg-white/[0.02] px-3 py-1.5 rounded-full text-zinc-500 uppercase tracking-widest cursor-default transition-all duration-300"
            >
              {tag}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-32 bg-black text-white px-8" style={{ perspective: '1400px' }}>
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30, rotateX: -12 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="space-y-6"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <div className="flex items-center gap-4">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: 48 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.3 }}
                className="h-[1px] bg-accent transition-colors"
              />
              <h2 className="text-sm font-bold tracking-[0.4em] text-accent uppercase transition-colors">Portfolio Showcase</h2>
            </div>
            <h3 className="text-4xl md:text-5xl lg:text-8xl font-bold uppercase tracking-tighter font-display leading-[0.85]">
              Impactful <br /> <span className="text-accent italic font-light transition-colors">Solutions</span>
            </h3>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="text-zinc-500 max-w-sm text-sm uppercase leading-relaxed tracking-[0.1em] mb-4 font-medium"
          >
            Meticulously built with modern stacks. Each project represents a unique challenge overcome through engineering.
          </motion.p>
        </div>

        <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-x-8 md:gap-x-12 gap-y-16 md:gap-y-24">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} i={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-32 text-center"
        >
          <motion.button
            whileHover={{ letterSpacing: '0.4em', y: -3 }}
            whileTap={{ scale: 0.97 }}
            className="text-accent border-b border-accent/30 pb-2 font-bold uppercase tracking-[0.2em] transition-all text-sm inline-flex items-center gap-4"
          >
            View All Documentation <ExternalLink size={14} />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
