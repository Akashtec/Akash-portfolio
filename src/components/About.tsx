import { motion } from 'motion/react';
import { Palette, Layers, Sparkles } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-32 bg-bg-dark relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <h2 className="text-6xl md:text-8xl font-display font-normal uppercase text-white mb-8">
            ABOUT <span className="text-outline">ME</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <p className="text-2xl md:text-3xl font-sans text-white leading-relaxed font-light">
              As a passionate and emerging designer, I translate brand visions into striking visual realities. My approach blends <span className="text-accent font-bold">strategic thinking</span> with <span className="text-accent font-bold">bold aesthetics</span>.
            </p>
            <p className="text-lg text-text-muted-light leading-relaxed">
              I specialize in creating cohesive brand identities, engaging social media campaigns, and user-centric digital products that leave a lasting impression.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 pt-8 border-t border-white/10">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-zinc-900 flex items-center justify-center text-accent">
                  <Palette className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase tracking-wider">Art Direction</h4>
                  <p className="text-sm text-text-muted-light">Visual Strategy</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-zinc-900 flex items-center justify-center text-accent">
                  <Layers className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase tracking-wider">Brand Identity</h4>
                  <p className="text-sm text-text-muted-light">Logo & Systems</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <motion.div 
              animate={{ y: [-15, 15, -15], rotate: [-1, 1, -1] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="aspect-[4/5] rounded-3xl overflow-hidden border border-white/10 relative shadow-[0_0_50px_rgba(226,255,49,0.1)]"
            >
              <img
                src="https://picsum.photos/seed/vibrantdesign/800/1000"
                alt="Akash Profile"
                className="w-full h-full object-cover transition-all duration-700 hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8">
                <div className="flex items-center gap-3 mb-2">
                  <Sparkles className="w-5 h-5 text-accent" />
                  <span className="text-accent font-bold tracking-widest uppercase text-sm">Based in Thane</span>
                </div>
                <h3 className="text-3xl font-display text-white uppercase">Akash</h3>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
