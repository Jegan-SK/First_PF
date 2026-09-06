import { motion } from 'motion/react';
import { Award, BookOpen, Briefcase, ArrowUpRight } from 'lucide-react';

const education = [
  {
    institution: 'Saveetha Engineering College',
    degree: 'B.Tech in Artificial Intelligence & Data Science',
    year: '2023 — Present',
    details: '2nd Year Student | 1st Year CGPA: 9.3',
    status: 'Current'
  }
];

const experience = [
  {
    role: 'FinWise — AI FinTech Project',
    company: 'Online 24-Hour Hackathon',
    duration: '24hr Hackathon',
    details: 'Built FinWise in an intensive 24-hour sprint, developing AI-driven financial insights and smart decision-making tools.',
    link: 'https://www.linkedin.com/feed/update/urn:li:activity:7501929602227793920/'
  },
  {
    role: 'AI & Modern Web Developer',
    company: 'Independent & Project Work',
    duration: '2023 — Present',
    details: 'Building production-grade LLM applications, personal chatbots, and automated content generation suites with Python, Streamlit, and Gemini AI.',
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
                    {item.link && (
                      <div className="pt-2">
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center space-x-2 text-[10px] uppercase font-bold tracking-widest text-luxury-black border border-luxury-line hover:border-luxury-black bg-white px-4 py-2 rounded-full transition-colors"
                        >
                          <span>View Hackathon Post</span>
                          <ArrowUpRight size={12} />
                        </a>
                      </div>
                    )}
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
