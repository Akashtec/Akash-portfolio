import { motion } from 'motion/react';

const experiences = [
  {
    role: 'Social Media Marketing Intern',
    company: 'Codematics',
    duration: 'Jan 2026 - Present',
    achievements: [
      'Designed social media posts and promotional graphics using Photoshop and CorelDRAW.',
      'Monitored and managed interactions between the brand and its followers across social platforms.',
      'Assisted in creating engaging visual content to improve brand visibility and audience engagement.',
    ],
  },
  {
    role: 'Freelance Graphic Designer',
    company: 'Self-Employed',
    duration: '2025 - Present',
    achievements: [
      'Created social media creatives, promotional banners, and simple branding visuals for small businesses.',
      'Applied design principles such as color theory and typography to produce visually appealing graphics.',
      'Collaborated with clients to understand their requirements and deliver customized design solutions.',
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-32 bg-bg-light text-text-dark">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-20"
        >
          <h2 className="text-6xl md:text-8xl font-display font-normal uppercase text-black mb-4">
            MY <span className="text-outline-dark">EXPERIENCE</span>
          </h2>
        </motion.div>

        <div className="space-y-0">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group border-t border-black/20 py-12 flex flex-col md:flex-row md:items-start gap-8 hover:bg-black hover:text-white transition-colors duration-500 px-8 -mx-8 rounded-3xl"
            >
              <div className="w-full md:w-1/3 shrink-0">
                <div className="text-xl font-mono text-zinc-500 group-hover:text-zinc-400 transition-colors duration-500 mb-2">
                  {exp.duration}
                </div>
                <h3 className="text-3xl md:text-4xl font-display uppercase text-black group-hover:text-white transition-colors duration-500">
                  {exp.company}
                </h3>
              </div>
              
              <div className="flex-grow">
                <h4 className="text-2xl font-sans font-bold mb-6 text-accent group-hover:text-accent transition-colors duration-500">
                  {exp.role}
                </h4>
                <ul className="space-y-4">
                  {exp.achievements.map((achievement, i) => (
                    <li key={i} className="text-lg font-sans text-zinc-600 group-hover:text-zinc-300 transition-colors duration-500 flex items-start gap-4">
                      <span className="text-accent mt-1.5">▹</span>
                      <span className="leading-relaxed">{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
          <div className="border-t border-black/20" />
        </div>
      </div>
    </section>
  );
}