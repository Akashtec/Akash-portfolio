import { motion } from 'motion/react';

const services = [
  {
    num: '01',
    title: 'Brand Identity',
    description: 'Crafting memorable logos, color palettes, and typography systems that tell your unique story and resonate with your target audience.',
  },
  {
    num: '02',
    title: 'Social Media Design',
    description: 'Designing scroll-stopping Instagram posts, promotional graphics, and cohesive marketing creatives that drive engagement.',
  },
  {
    num: '03',
    title: 'UI/UX Design',
    description: 'Creating intuitive, user-friendly digital interfaces that balance aesthetic appeal with seamless functionality.',
  },
  {
    num: '04',
    title: 'Print & Editorial',
    description: 'Developing striking layouts for magazines, posters, and marketing collateral that command attention in the physical world.',
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-32 bg-bg-light text-text-dark">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-20"
        >
          <h2 className="text-6xl md:text-8xl font-display font-normal uppercase text-black mb-4">
            MY <span className="text-outline-dark">SERVICES</span>
          </h2>
        </motion.div>

        <div className="space-y-0">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group border-t border-black/20 py-12 flex flex-col md:flex-row md:items-start gap-8 hover:bg-black hover:text-white transition-colors duration-500 px-8 -mx-8 rounded-3xl"
            >
              <div className="text-5xl md:text-7xl font-display font-normal text-black group-hover:text-accent transition-colors duration-500 w-32 shrink-0">
                {service.num}
              </div>
              <div className="flex-grow">
                <h3 className="text-3xl md:text-4xl font-display uppercase mb-4">
                  {service.title}
                </h3>
                <p className="text-lg md:text-xl font-sans text-text-muted-dark group-hover:text-zinc-400 transition-colors duration-500 max-w-2xl">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
          <div className="border-t border-black/20" />
        </div>
      </div>
    </section>
  );
}