import { motion } from 'motion/react';
import { Mail, Phone, MapPin, ArrowUpRight, Github, Linkedin, Instagram } from 'lucide-react';

export default function Contact() {
  const socialLinks = [
    { name: 'Instagram', href: 'https://www.instagram.com/topp.jn/', icon: Instagram },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/in/jegan-s-k-3b4184339/', icon: Linkedin },
    { name: 'GitHub', href: 'https://github.com/Jegan-SK', icon: Github },
  ];

  return (
    <section id="contact" className="relative py-32 px-6 md:px-12 bg-luxury-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          
          <div className="space-y-16">
            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-center space-x-3"
              >
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-luxury-black">Available for Internships</span>
              </motion.div>
              
              <motion.h2 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-6xl md:text-8xl font-serif tracking-tighter"
              >
                Let's start <br />
                something <br />
                <span className="italic text-luxury-gray">extraordinary</span>.
              </motion.h2>
            </div>

            <div className="space-y-8">
              <a href="mailto:jegan.sk2007@gmail.com" className="group flex items-center space-x-6 text-2xl md:text-3xl font-serif hover:text-luxury-gray transition-colors">
                <div className="p-4 rounded-full border border-luxury-line group-hover:bg-luxury-black group-hover:text-white transition-all duration-500">
                  <Mail size={24} />
                </div>
                <span>jegan.sk2007@gmail.com</span>
              </a>

              <a href="tel:9342292164" className="group flex items-center space-x-6 text-2xl md:text-3xl font-serif hover:text-luxury-gray transition-colors">
                <div className="p-4 rounded-full border border-luxury-line group-hover:bg-luxury-black group-hover:text-white transition-all duration-500">
                  <Phone size={24} />
                </div>
                <span>+91 93422 92164</span>
              </a>

              <div className="group flex items-center space-x-6 text-2xl md:text-3xl font-serif">
                <div className="p-4 rounded-full border border-luxury-line">
                  <MapPin size={24} />
                </div>
                <span>Chennai, India</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-end space-y-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank" rel="noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="group flex flex-col space-y-4 p-8 border border-luxury-line rounded-3xl hover:border-luxury-black transition-all duration-500"
                >
                  <div className="flex justify-between items-start">
                    <social.icon size={24} className="text-luxury-gray group-hover:text-luxury-black transition-colors" />
                    <ArrowUpRight size={20} className="text-luxury-line group-hover:text-luxury-black transition-all group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </div>
                  <span className="text-[10px] uppercase tracking-widest font-bold">{social.name}</span>
                </motion.a>
              ))}
            </div>

            <footer className="border-t border-luxury-line pt-12 flex flex-col md:flex-row justify-between items-center gap-8">
              <div className="flex flex-col items-center md:items-start space-y-2">
                <span className="font-serif text-2xl font-bold tracking-tighter">Jegan S K.</span>
                <p className="text-[10px] uppercase tracking-widest text-luxury-gray">© 2026 AI/DS Engineering student</p>
              </div>

              <div className="flex flex-col items-center md:items-end space-y-2">
                <p className="text-[10px] uppercase tracking-widest text-luxury-gray">Designed with intention</p>
                <div className="flex items-center space-x-1">
                  <span className="w-1 h-1 bg-luxury-black rounded-full"></span>
                  <span className="w-8 h-[1px] bg-luxury-black"></span>
                </div>
              </div>
            </footer>
          </div>
        </div>
      </div>

      {/* Elegant background ornament */}
      <div className="absolute right-[-10%] bottom-[-10%] w-[60%] aspect-square rounded-full border-[0.5px] border-luxury-line pointer-events-none opacity-50"></div>
    </section>
  );
}
