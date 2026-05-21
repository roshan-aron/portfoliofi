import { motion } from 'motion/react';
import { Award, ExternalLink, ShieldCheck, GraduationCap } from 'lucide-react';

const certificates = [
  /* {
    title: 'AWS Certified Solutions Architect',
    issuer: 'Amazon Web Services',
    date: '2023',
    icon: GraduationCap,
    id: 'AWS-123456',
  },
  {
    title: 'Google Professional Cloud Developer',
    issuer: 'Google Cloud',
    date: '2023',
    icon: GraduationCap,
    id: 'GCP-789012',
  },
  {
    title: 'Meta Front-End Developer',
    issuer: 'Meta / Coursera',
    date: '2022',
    icon: Award,
    id: 'META-345678',
  }, */
  {
    title: 'Database Programming with SQL',
    issuer: 'Oracle Academy',
    date: '2025',
    icon: ShieldCheck,
    id: 'DBPW',
  },
];

export default function Certificates() {
  return (
    <section id="certificates" className="py-32 bg-black text-white px-8">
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
              <h2 className="text-sm font-bold tracking-[0.4em] text-accent uppercase transition-colors">Verifiable Credentials</h2>
            </div>
            <h3 className="text-4xl md:text-5xl lg:text-8xl font-bold uppercase tracking-tighter font-display leading-[0.85]">
              Honors & <br /> <span className="text-accent italic font-light transition-colors">Awards</span>
            </h3>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {certificates.map((cert, idx) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group flex flex-col sm:flex-row items-start sm:items-center gap-6 md:gap-8 p-6 md:p-8 rounded-3xl bg-zinc-900/40 border border-white/5 hover:bg-zinc-900 transition-all duration-500 hover:border-accent/30"
            >
              <div className="flex-shrink-0 w-20 h-20 rounded-2xl bg-black border border-white/10 flex items-center justify-center group-hover:scale-110 group-hover:bg-accent/10 transition-all duration-500 overflow-hidden relative">
                <cert.icon size={32} className="text-zinc-500 group-hover:text-accent transition-colors" />
                <div className="absolute inset-0 bg-accent/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              <div className="flex-grow space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold tracking-[0.2em] text-accent uppercase">{cert.issuer}</span>
                  <span className="text-[10px] font-bold tracking-[0.2em] text-zinc-600 uppercase">{cert.date}</span>
                </div>
                <h4 className="text-xl md:text-2xl font-bold uppercase tracking-tight group-hover:text-white transition-colors">{cert.title}</h4>
                <div className="flex items-center justify-between">
                  <p className="text-zinc-500 text-xs font-mono">ID: {cert.id}</p>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    className="text-zinc-500 hover:text-accent transition-colors"
                  >
                    <ExternalLink size={14} />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
