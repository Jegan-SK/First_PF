import { motion } from 'motion/react';
import { Terminal, Code, Cpu } from 'lucide-react';

const skills = [
  { name: 'Python Basics', level: 85, icon: Terminal, desc: 'Core logic & data structures' },
  { name: 'JavaScript', level: 75, icon: Code, desc: 'Interactive web experiences' },
  { name: 'C Language', level: 90, icon: Cpu, desc: 'System level programming' },
];

export default function Skills() {
  return (
    <section id="skills" className="py-32 px-6 md:px-12 bg-neutral-50">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col space-y-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-luxury-line pb-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <span className="text-[10px] uppercase tracking-[0.4em] text-luxury-gray font-bold">Expertise</span>
              <h2 className="text-5xl md:text-7xl font-serif">Core Skills</h2>
            </motion.div>
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="md:max-w-xs text-sm text-luxury-gray leading-relaxed"
            >
              Mastering the building blocks of intelligence through low-level 
              precision and high-level abstract logic.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                whileHover={{ y: -10 }}
                className="group relative bg-luxury-white p-10 rounded-3xl border border-luxury-line hover:border-luxury-black transition-all duration-500 overflow-hidden"
              >
                {/* Decorative Background Icon */}
                <skill.icon className="absolute -bottom-8 -right-8 w-32 h-32 text-luxury-black/[0.03] group-hover:text-luxury-black/[0.08] transition-colors" />

                <div className="relative z-10 space-y-12">
                  <div className="w-16 h-16 bg-luxury-white rounded-2xl border border-luxury-line flex items-center justify-center group-hover:bg-luxury-black group-hover:text-white transition-all duration-500">
                    <skill.icon size={28} />
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-between items-end">
                      <h3 className="text-2xl font-serif">{skill.name}</h3>
                      <span className="text-[10px] uppercase font-bold tracking-widest">{skill.level}%</span>
                    </div>
                    
                    <div className="h-1 w-full bg-luxury-line rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, ease: "circOut" }}
                        className="h-full bg-luxury-black"
                      />
                    </div>
                    <p className="text-xs text-luxury-gray uppercase tracking-widest leading-loose">
                      {skill.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
