import { motion } from 'motion/react';
import { Mail, Github, Linkedin, Instagram } from 'lucide-react';

export default function Navbar() {
  const navItems = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Works', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
      className="fixed top-0 left-0 w-full z-50 px-6 py-8 md:px-12 flex justify-between items-center mix-blend-difference"
    >
      <div className="flex items-center space-x-2">
        <a href="#" className="font-serif text-2xl font-bold tracking-tighter text-luxury-white">
          Jegan S K<span className="text-luxury-gray">.</span>
        </a>
      </div>

      <div className="hidden md:flex items-center space-x-12">
        {navItems.map((item) => (
          <a
            key={item.name}
            href={item.href}
            className="text-xs uppercase tracking-widest text-luxury-white hover:text-luxury-gray transition-colors duration-300"
          >
            {item.name}
          </a>
        ))}
      </div>

      <div className="flex items-center space-x-6">
        <a href="https://github.com/Jegan-SK" target="_blank" rel="noreferrer" className="text-luxury-white hover:scale-110 transition-transform">
          <Github size={18} />
        </a>
        <a href="https://www.linkedin.com/in/jegan-s-k-3b4184339/" target="_blank" rel="noreferrer" className="text-luxury-white hover:scale-110 transition-transform">
          <Linkedin size={18} />
        </a>
      </div>
    </motion.nav>
  );
}
