import { motion } from "motion/react";
import { ExternalLinkIcon, GitBranchIcon } from "./icons";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Projects() {
  const projects = [
    {
      title: "E-Commerce Platform",
      description:
        "Full-stack e-commerce application with real-time inventory management, secure payment processing, and admin dashboard. Full-stack e-commerce application with real-time inventory management, secure payment processing, and admin dashboard.",
      technologies: ["React", "NodeJS", "MongoDB", "Stripe"],
      image:
        "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&q=80",
      github: "https://github.com",
      demo: "https://demo.com",
    },
  ];

  return (
    <section
      id="projects"
      className="py-20 md:py-28 bg-white relative overflow-hidden"
    >
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-mint/5 blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-bone/5 blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 max-w-2xl mx-auto"
        >
          <h2 className="text-5xl md:text-5xl font-bold mb-4 underline decoration-sky-500">
            Featured Projects
          </h2>
          <p className="text-black mx-auto text-sm">
            It has survived not only many decades, but also the leap into
            electronic typesetting, remaining essentially unchanged. It was
            popularised thanks to these sheets and more recently with desktop
            publishing software like Aldus PageMaker and Microsoft Word
            including versions of Lorem Ipsum.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative bg-white text-black border border-black/20 rounded-md overflow-hidden shadow-card transition-all duration-300 hover:shadow-lift"
            >
              <div className="relative h-48 overflow-hidden">
                <ImageWithFallback
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-midnight/60 opacity-60 group-hover:opacity-80 transition-opacity"></div>

                <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub repository"
                    className="p-3 bg-midnight text-black rounded-full hover:bg-white hover:text-midnight transition-colors"
                  >
                    <GitBranchIcon size={20} />
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Live demo"
                    className="p-3 bg-midnight text-black rounded-full hover:bg-white hover:text-midnight transition-colors"
                  >
                    <ExternalLinkIcon size={20} />
                  </a>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-semibold mb-3">
                  {project.title}
                </h3>
                <p className="text-black text-xs text-start line-clamp-3">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs font-medium bg-black/10 rounded-xs text-black"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
