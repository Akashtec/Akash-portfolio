import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-32 bg-accent text-black">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col justify-between"
          >
            <div>
              <h2 className="text-6xl md:text-8xl font-display font-normal uppercase text-black mb-8 leading-none">
                LET'S <br />
                <span className="text-outline-dark">WORK</span> <br />
                TOGETHER
              </h2>
              <p className="text-xl md:text-2xl font-sans text-black/80 max-w-md mb-12">
                Have a project in mind? I'm currently available for freelance work and exciting collaborations.
              </p>
            </div>
            
            <div className="space-y-4">
              <a href="https://mail.google.com/mail/?view=cm&fs=1&to=yadavakash34681@gmail.com" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 text-xl md:text-3xl lg:text-4xl font-display lowercase hover:text-white transition-colors duration-300 w-fit break-all">
                yadavakash34681@gmail.com
                <ArrowRight className="w-6 h-6 md:w-8 md:h-8 shrink-0 group-hover:translate-x-2 transition-transform duration-300" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-black text-white p-8 md:p-12 rounded-[2rem]"
          >
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-sans font-bold uppercase tracking-widest text-zinc-400">
                  What's your name?
                </label>
                <input
                  type="text"
                  id="name"
                  className="w-full bg-transparent border-b-2 border-white/20 px-0 py-4 text-xl text-white placeholder-white/20 focus:outline-none focus:border-accent transition-colors rounded-none"
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-sans font-bold uppercase tracking-widest text-zinc-400">
                  What's your email?
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full bg-transparent border-b-2 border-white/20 px-0 py-4 text-xl text-white placeholder-white/20 focus:outline-none focus:border-accent transition-colors rounded-none"
                  placeholder="john@example.com"
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-sans font-bold uppercase tracking-widest text-zinc-400">
                  Tell me about your project
                </label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full bg-transparent border-b-2 border-white/20 px-0 py-4 text-xl text-white placeholder-white/20 focus:outline-none focus:border-accent transition-colors resize-none rounded-none"
                  placeholder="Hello Akash, I would like to..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-6 rounded-full bg-accent text-black font-display text-2xl uppercase hover:bg-white transition-colors duration-300 mt-8"
              >
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
