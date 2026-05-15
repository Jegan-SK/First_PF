import { motion } from 'motion/react';
import { Award, BookOpen, Briefcase } from 'lucide-react';

const education = [
  {
    institution: 'Saveetha Engineering College',
    degree: 'B.Tech in Artificial Intelligence & Data Science',
    year: '2023 — Present',
    details: '1st Year Student | CGPA: 9.3',
    status: 'Current'
  }
];

const experience = [
  {
    role: 'Aspiring AI Engineer',
    company: 'Learning Phase',
    duration: '2023 — Present',
    details: 'Interested to learn and build real-world AI applications.',
  }
];

export default function Education() {
  return (
    <section id="education" className="py-32 px-6 md:px-12 bg-luxury-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          
          {/* Education Column */}
          <div className="space-y-16">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="flex items-center space-x-4"
            >
              <div className="p-3 bg-neutral-100 rounded-full">
                <BookOpen size={20} className="text-luxury-black" />
              </div>
              <h2 className="text-sm uppercase tracking-[0.4em] font-bold">Education</h2>
            </motion.div>

            <div className="space-y-12">
              {education.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="group relative pl-12 border-l border-luxury-line"
                >
                  <div className="absolute left-[-5px] top-2 w-2 h-2 bg-luxury-black rounded-full transition-transform duration-500 group-hover:scale-150"></div>
                  
                  <div className="space-y-4">
                    <span className="text-[10px] uppercase tracking-widest text-luxury-gray bg-neutral-100 px-3 py-1 rounded-full">
                      {item.year}
                    </span>
                    <h3 className="text-3xl font-serif leading-tight">{item.institution}</h3>
                    <p className="text-lg font-light text-luxury-gray italic">{item.degree}</p>
                    <p className="text-sm uppercase tracking-widest font-bold text-luxury-black">
                      {item.details}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Experience Column */}
          <div className="space-y-16">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="flex items-center space-x-4"
            >
              <div className="p-3 bg-neutral-100 rounded-full">
                <Briefcase size={20} className="text-luxury-black" />
              </div>
              <h2 className="text-sm uppercase tracking-[0.4em] font-bold">Experience</h2>
            </motion.div>

            <div className="space-y-12">
              {experience.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="group relative pl-12 border-l border-luxury-line"
                >
                  <div className="absolute left-[-5px] top-2 w-2 h-2 bg-luxury-black rounded-full transition-transform duration-500 group-hover:scale-150"></div>
                  
                  <div className="space-y-4">
                    <span className="text-[10px] uppercase tracking-widest text-luxury-gray bg-neutral-100 px-3 py-1 rounded-full">
                      {item.duration}
                    </span>
                    <h3 className="text-3xl font-serif leading-tight">{item.role}</h3>
                    <p className="text-lg font-light text-luxury-gray italic">{item.company}</p>
                    <p className="text-sm font-medium text-luxury-gray/80 max-w-sm">
                      {item.details}
                    </p>
                  </div>
                </motion.div>
              ))}
              
              {/* Future placeholder */}
              <motion.div 
                initial={{ opacity: 0.3 }}
                whileInView={{ opacity: 1 }}
                className="pl-12 py-12 border-l border-dashed border-luxury-line flex flex-col items-start justify-center"
              >
                <p className="text-sm uppercase tracking-[0.2em] italic text-luxury-gray">Interested in internships & collaborations</p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
