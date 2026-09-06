import { motion } from 'motion/react';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    name: 'AI Personal Assistant Chatbot',
    desc: 'An AI-powered chatbot built using Python, Streamlit, and Gemini API, designed to interact naturally with users and generate context-aware, intelligent AI responses.',
    tech: ['Python', 'Streamlit', 'Gemini API', 'Prompt Engineering'],
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop',
    live: 'https://lnkd.in/gS3qN_XE',
    github: 'https://lnkd.in/gAZ6QcGZ',
    githubLabel: 'Source Code'
  },
  {
    name: 'AI Content Creator Suite',
    desc: 'An AI-powered content generation application capable of creating LinkedIn posts, Instagram captions, Twitter/X posts, email drafts, blog outlines, and presentation content using Gemini AI.',
    tech: ['Python', 'Streamlit', 'Gemini AI', 'Prompt Engineering', 'API Integration'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop',
    live: 'https://lnkd.in/gehuFYfg',
    github: 'https://lnkd.in/gH5rP2B7',
    githubLabel: 'Source Code'
  },
  {
    name: 'FinWise — 24h Hackathon',
    desc: 'An AI-powered financial intelligence solution developed during an intensive 24-hour online hackathon, delivering smart financial insights and automated analysis.',
    tech: ['AI Engineering', 'FinTech', 'Rapid Prototyping', '24h Hackathon'],
    image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?q=80&w=1200&auto=format&fit=crop',
    live: 'https://www.linkedin.com/feed/update/urn:li:activity:7501929602227793920/',
    github: 'https://www.linkedin.com/feed/update/urn:li:activity:7501929602227793920/',
    githubLabel: 'Hackathon Post'
  },
  {
    name: 'Personal Diary',
    desc: 'An AI-powered digital journal designed for seamless emotional tracking and lifestyle reflection. Vibe-coded experience.',
    tech: ['React', 'Firebase', 'Gemini AI', 'Tailwind'],
    image: 'https://images.unsplash.com/photo-1517842645767-c639042777db?q=80&w=1000&auto=format&fit=crop',
    live: 'https://welcome-to-reality-diary.lovable.app',
    github: 'https://github.com/Jegan-SK',
    githubLabel: 'Source Code'
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-32 px-6 md:px-12 bg-neutral-50">
      <div className="max-w-7xl mx-auto space-y-24">
        <div className="flex flex-col items-center text-center space-y-4">
          <span className="text-[10px] uppercase tracking-[0.6em] text-luxury-gray font-bold">Showcase</span>
          <h2 className="text-6xl md:text-8xl font-serif">Selected Works</h2>
        </div>

        <div className="space-y-40">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: [0.65, 0, 0.35, 1] }}
              className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-16 items-center`}
            >
              {/* Image Side */}
              <div className="w-full lg:w-1/2 group">
                <a href={project.live} target="_blank" rel="noreferrer" className="block relative aspect-video overflow-hidden rounded-[2rem] border border-luxury-line shadow-2xl transition-transform duration-700 hover:scale-[1.02]">
                  <img 
                    src={project.image} 
                    alt={project.name} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-110 group-hover:scale-100"
                  />
                  <div className="absolute inset-0 bg-luxury-black/0 group-hover:bg-luxury-black/10 transition-colors duration-500"></div>
                  <div className="absolute top-8 right-8 mix-blend-difference">
                     <div className="bg-white/10 backdrop-blur-md p-4 rounded-full border border-white/20 transform rotate-12 group-hover:rotate-0 transition-transform duration-500">
                        <ExternalLink size={24} className="text-white" />
                     </div>
                  </div>
                </a>
              </div>

              {/* Text Side */}
              <div className="w-full lg:w-1/2 space-y-8 px-4">
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-luxury-gray">Project 0{index + 1}</span>
                    <div className="h-[1px] w-12 bg-luxury-line"></div>
                  </div>
                  <h3 className="text-4xl md:text-5xl font-serif">{project.name}</h3>
                </div>

                <p className="text-xl font-light text-luxury-gray leading-relaxed">
                  {project.desc}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map(t => (
                    <span key={t} className="px-4 py-1.5 bg-luxury-white border border-luxury-line rounded-full text-[10px] uppercase font-bold tracking-widest">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-6 pt-6">
                  <motion.a
                    href={project.live}
                    target="_blank" rel="noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center space-x-3 bg-luxury-black text-white px-8 py-4 rounded-full font-bold uppercase text-[10px] tracking-widest shadow-xl shadow-luxury-black/10"
                  >
                    <span>View Project</span>
                    <ExternalLink size={14} />
                  </motion.a>
                  
                  <motion.a
                    href={project.github}
                    target="_blank" rel="noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center space-x-3 bg-white border border-luxury-line px-8 py-4 rounded-full font-bold uppercase text-[10px] tracking-widest text-luxury-black"
                  >
                    <span>{project.githubLabel || 'Source Code'}</span>
                    <Github size={14} />
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
