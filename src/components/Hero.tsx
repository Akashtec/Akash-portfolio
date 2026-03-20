import { motion } from 'motion/react';
import { ArrowDown } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-bg-dark">
      
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.15, 0.3, 0.15],
            x: [0, 50, 0],
            y: [0, -30, 0]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/30 rounded-full blur-[120px]"
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.5, 1],
            opacity: [0.1, 0.25, 0.1],
            x: [0, -50, 0],
            y: [0, 50, 0]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-fuchsia-600/30 rounded-full blur-[120px]"
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.1, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] bg-cyan-500/20 rounded-full blur-[100px]"
        />
      </div>

      <div className="text-center w-full max-w-7xl mx-auto z-10 px-6 flex flex-col items-center">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-48 h-48 md:w-64 md:h-64 mb-8"
        >
          <motion.div
            animate={{ y: [-10, 10, -10] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="w-full h-full relative"
          >
            <img 
              src="https://picsum.photos/seed/cyberpunk/400/400" 
              alt="3D Avatar" 
              className="w-full h-full object-cover rounded-full border-4 border-zinc-800/50 shadow-[0_0_40px_rgba(226,255,49,0.15)] backdrop-blur-sm relative z-10"
              referrerPolicy="no-referrer"
            />
            <motion.div 
              whileHover={{ scale: 1.05, rotate: 15 }}
              className="absolute -bottom-4 -right-4 bg-accent text-black font-bold px-4 py-2 rounded-full transform rotate-12 text-sm md:text-base shadow-lg cursor-pointer z-20"
            >
              AVAILABLE FOR WORK
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-6xl md:text-[10vw] font-display font-normal tracking-tight leading-[0.85] uppercase text-white mb-12"
        >
          HI, I'M <span className="bg-gradient-to-r from-accent via-cyan-400 to-fuchsia-500 bg-clip-text text-transparent animate-gradient-x">AKASH</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="text-lg md:text-2xl text-zinc-400 max-w-3xl mx-auto mb-16 font-sans leading-relaxed tracking-wide"
        >
          An <span className="text-white font-medium">AI-powered graphic designer</span>, fusing creative thinking with AI tools to craft modern visuals, social media creatives, and bold brand identities.
        </motion.p>

        <motion.a
          href="#projects"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ y: 5, backgroundColor: "white", color: "black" }}
          className="flex items-center justify-center w-16 h-16 rounded-full border border-white/20 text-white transition-colors backdrop-blur-sm"
        >
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown className="w-6 h-6" />
          </motion.div>
        </motion.a>
      </div>
    </section>
  );
}
