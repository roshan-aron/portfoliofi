import { motion } from 'motion/react';
import { Code2, Palette, Database, Shield, Layout, Cpu } from 'lucide-react';

const skillCategories = [
  {
    title: 'Frontend Development',
    icon: Layout,
    skills: ['Html', 'CSS', 'JavaScript', 'React', 'Next.js', 'Tailwind CSS'],
  },
  {
    title: 'Backend',
    icon: Database,
    skills: ['MySQL', 'MongoDB'],
  },
  /* {
     title: 'Design & UI/UX',
     icon: Palette,
     skills: ['Figma', 'Adobe XD', 'Prototyping', 'Design Systems', 'Typography'],
   },
   {
     title: 'Security & Optimization',
     icon: Shield,
     skills: ['Web Security', 'SEO', 'Performance', 'Testing', 'CI/CD'],
   },*/
];

export default function Skills() {
  return (
    <section id="skills" className="py-32 bg-black text-white px-8">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="flex items-center gap-4">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: 48 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.3 }}
                className="h-[1px] bg-accent transition-colors"
              />
              <h2 className="text-sm font-bold tracking-[0.4em] text-accent uppercase transition-colors">Technical Arsenal</h2>
            </div>
            <h3 className="text-4xl md:text-5xl lg:text-8xl font-bold uppercase tracking-tighter font-display leading-[0.85]">
              Core <br /> <span className="text-accent italic font-light transition-colors">Capabilities</span>
            </h3>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-8 rounded-[2rem] bg-zinc-900/50 border border-white/5 hover:border-accent/20 transition-all duration-500 group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 group-hover:scale-110 transition-all duration-700">
                <category.icon size={80} />
              </div>

              <category.icon className="text-accent mb-6 group-hover:scale-110 transition-transform duration-500" size={32} />
              <h4 className="text-xl font-bold uppercase tracking-tight mb-6">{category.title}</h4>

              <ul className="space-y-3">
                {category.skills.map((skill) => (
                  <li key={skill} className="flex items-center gap-3 text-zinc-500 text-sm font-medium tracking-wide">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent/30 group-hover:bg-accent transition-colors duration-500" />
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
