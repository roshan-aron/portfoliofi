import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-32 bg-zinc-950 text-white px-8 overflow-hidden">
      <div className="container mx-auto">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-12 md:gap-20">
          {/* Info Side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-5 space-y-16"
          >
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: 48 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.4 }}
                  className="h-[1px] bg-accent transition-colors"
                />
                <h2 className="text-sm font-bold tracking-[0.4em] text-accent uppercase transition-colors">Interaction</h2>
              </div>
              <h3 className="text-4xl md:text-6xl lg:text-7xl font-bold uppercase tracking-tighter leading-none font-display">
                Ready to <br />
                <span className="text-accent transition-colors italic font-light">Collaborate?</span>
              </h3>
            </div>

            <div className="space-y-10">
              {[
                { icon: Mail, label: 'Electronic Mail', value: 'roshanroshan20062006@gmail.com' },
                { icon: Phone, label: 'Digital Line', value: '+91 9150024225' },
                { icon: MapPin, label: 'Workspace', value: 'Chennai, Tamil Nadu, India' },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="flex items-center gap-6 group cursor-pointer"
                >
                  <div className="bg-zinc-900 w-12 h-12 md:w-16 md:h-16 flex-shrink-0 flex items-center justify-center rounded-2xl group-hover:bg-accent group-hover:text-white transition-all duration-500 scale-90 group-hover:scale-100 group-hover:rotate-6">
                    <item.icon size={26} className="text-accent group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <p className="text-[10px] text-zinc-600 uppercase tracking-[0.3em] font-bold mb-1">{item.label}</p>
                    <p className="text-sm md:text-lg font-bold uppercase tracking-tight break-all md:break-normal">{item.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Form Side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            <div className="bg-black/40 border border-white/5 p-6 md:p-10 lg:p-16 rounded-[2rem] md:rounded-[4rem] backdrop-blur-xl group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-[100px] -z-10 group-hover:bg-accent/10 transition-all duration-700" />

              <form className="space-y-10 relative z-10">
                <div className="grid md:grid-cols-2 gap-10">
                  <div className="space-y-3">
                    <label className="text-[10px] uppercase tracking-[0.4em] text-zinc-600 ml-4 font-black">Identity</label>
                    <input
                      type="text"
                      placeholder="NAME"
                      className="w-full bg-zinc-900/30 border border-white/5 rounded-2xl px-8 py-5 focus:border-accent/40 outline-none transition-all uppercase text-xs tracking-[0.2em] placeholder:text-zinc-800 focus:bg-zinc-900/60"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] uppercase tracking-[0.4em] text-zinc-600 ml-4 font-black">Digital Key</label>
                    <input
                      type="email"
                      placeholder="EMAIL"
                      className="w-full bg-zinc-900/30 border border-white/5 rounded-2xl px-8 py-5 focus:border-accent/40 outline-none transition-all uppercase text-xs tracking-[0.2em] placeholder:text-zinc-800 focus:bg-zinc-900/60"
                    />
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] uppercase tracking-[0.4em] text-zinc-600 ml-4 font-black">Purpose</label>
                  <input
                    type="text"
                    placeholder="SUBJECT OF DISCUSSION"
                    className="w-full bg-zinc-900/30 border border-white/5 rounded-2xl px-8 py-5 focus:border-accent/40 outline-none transition-all uppercase text-xs tracking-[0.2em] placeholder:text-zinc-800 focus:bg-zinc-900/60"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] uppercase tracking-[0.4em] text-zinc-600 ml-4 font-black">Transmission</label>
                  <textarea
                    rows={5}
                    placeholder="YOUR MESSAGE CONTENT"
                    className="w-full bg-zinc-900/30 border border-white/5 rounded-2xl px-8 py-5 focus:border-accent/40 outline-none transition-all uppercase text-xs tracking-[0.2em] placeholder:text-zinc-800 focus:bg-zinc-900/60 resize-none"
                  ></textarea>
                </div>
                <motion.button
                  whileHover={{ scale: 1.02, backgroundColor: 'white', color: 'black' }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-accent text-white font-black uppercase tracking-[0.3em] text-xs py-6 rounded-3xl flex items-center justify-center gap-4 transition-all shadow-2xl shadow-accent/20"
                  type="submit"
                >
                  Initiate Connection <Send size={18} />
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
