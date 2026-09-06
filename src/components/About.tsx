import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-32 px-6 md:px-12 bg-luxury-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Section Indicator */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <span className="vertical-rl text-[10px] uppercase tracking-[0.5em] text-luxury-gray font-bold">
              About
            </span>
          </motion.div>

          {/* Main Content */}
          <div className="lg:col-span-7 space-y-12">
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-6xl font-serif text-luxury-black leading-[1.1]"
            >
              Curious mind, <br />
              <span className="italic text-luxury-gray">AI explorer</span>, & <br />
              technical storyteller.
            </motion.h2>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6"
            >
              <p className="text-xl font-light text-luxury-gray leading-relaxed">
                I am a 2nd year B.Tech student studying in <span className="text-luxury-black font-normal">Saveetha Engineering College</span> with a 1st year CGPA of <span className="text-luxury-black font-medium">9.3</span>. 
                My journey into technology began with a deep curiosity about how artificial intelligence 
                can reshape our digital and physical worlds.
              </p>
              <p className="text-lg text-luxury-gray/80 leading-relaxed max-w-2xl">
                Currently, I'm focusing on building AI-powered applications, chatbots, and vibe-coded digital experiences. 
                My vision is to become an <span className="text-luxury-black">AI Engineer</span> who crafts systems that feel 
                intuitive, human, and purposeful.
              </p>
            </motion.div>
          </div>

          {/* Details Column */}
          <div className="lg:col-span-4 space-y-12 pt-4">
            <motion.div 
               initial={{ opacity: 0, scale: 0.95 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               className="p-8 border border-luxury-line rounded-2xl space-y-8"
            >
              <div className="space-y-4">
                <h4 className="text-[10px] uppercase tracking-widest text-luxury-gray font-bold border-b border-luxury-line pb-2">Career Goal</h4>
                <p className="font-serif text-2xl italic">AI Engineer</p>
              </div>

              <div className="space-y-4">
                <h4 className="text-[10px] uppercase tracking-widest text-luxury-gray font-bold border-b border-luxury-line pb-2">Interests</h4>
                <ul className="space-y-2 text-sm text-luxury-gray">
                  <li className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-luxury-black/40"></span>
                    <span>Development using AI</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-luxury-black/40"></span>
                    <span>Competitive Games</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-luxury-black/40"></span>
                    <span>Listening to Music</span>
                  </li>
                </ul>
              </div>

              <div className="space-y-4">
                <h4 className="text-[10px] uppercase tracking-widest text-luxury-gray font-bold border-b border-luxury-line pb-2">Current Focus</h4>
                <p className="text-sm font-medium">Building AI tools & vibe-coded web apps</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
