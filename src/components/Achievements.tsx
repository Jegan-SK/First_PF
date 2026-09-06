import { motion } from 'motion/react';

const stats = [
  { label: 'Projects Completed', value: '04', sub: 'AI & Web Solutions' },
  { label: 'Academic CGPA', value: '9.3', sub: '1st Year Score' },
  { label: 'Hackathons', value: '01', sub: '24hr Online Sprint' },
  { label: 'Current Standing', value: '2nd', sub: 'Year B.Tech AI/DS' },
];

export default function Achievements() {
  return (
    <section className="py-32 px-6 md:px-12 bg-luxury-black text-luxury-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group border-l border-white/10 pl-8 space-y-4"
            >
              <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-white/40">
                {stat.label}
              </h4>
              <div className="flex items-baseline space-x-2">
                <span className="text-6xl md:text-7xl font-serif leading-none transition-transform duration-500 group-hover:scale-110 block origin-left">
                  {stat.value}
                </span>
              </div>
              <p className="text-[10px] uppercase tracking-widest text-white/60 font-medium">
                {stat.sub}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
