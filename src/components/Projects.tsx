import { motion } from 'motion/react';

const projects = [
  {
    title: 'Social Media Marketing Creatives',
    category: 'Social Media Design',
    image: 'https://picsum.photos/seed/neonmarketing/800/800',
  },
  {
    title: 'Coffee Shop Brand Identity',
    category: 'Brand Identity',
    image: 'https://picsum.photos/seed/gradientbrand/800/800',
  },
  {
    title: 'Instagram Post Design Collection',
    category: 'Content Design',
    image: 'https://picsum.photos/seed/fluidinsta/800/800',
  },
  {
    title: 'Event Poster Design',
    category: 'Poster Design',
    image: 'https://picsum.photos/seed/cyberposter/800/800',
  },
  {
    title: 'App UI/UX Design',
    category: 'UI/UX',
    image: 'https://picsum.photos/seed/glassmorphism/800/800',
  },
  {
    title: 'Magazine Editorial Layout',
    category: 'Editorial Design',
    image: 'https://picsum.photos/seed/abstracteditorial/800/800',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-32 bg-bg-dark">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-5xl md:text-7xl font-display font-normal uppercase text-white mb-4">
            SELECTED <span className="text-outline">WORK</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group relative aspect-square rounded-2xl bg-zinc-900"
            >
              <motion.div
                animate={{ y: [-8, 8, -8] }}
                transition={{ 
                  duration: 5 + (idx % 3), 
                  repeat: Infinity, 
                  ease: "easeInOut",
                  delay: idx * 0.2
                }}
                className="w-full h-full relative overflow-hidden rounded-2xl shadow-[0_0_30px_rgba(226,255,49,0.05)] group-hover:shadow-[0_0_40px_rgba(226,255,49,0.2)] transition-shadow duration-500"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                  <p className="text-accent font-bold tracking-widest text-sm uppercase mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    {project.category}
                  </p>
                  <h3 className="text-2xl font-display text-white uppercase transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                    {project.title}
                  </h3>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}