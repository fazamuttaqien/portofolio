import { motion } from "motion/react";
import { CheckIcon } from "./icons";
import ServerIcon from "../assets/server.svg";
import LayersIcon from "../assets/layers.svg";
import DesktopIcon from "../assets/desktop.svg";

export function Services() {
  const services = [
    {
      icon: DesktopIcon,
      title: "Frontend Development",
      description:
        "Creating responsive, interactive, and performant user interfaces using modern frameworks like React, Vue, and Next.js.",
      features: [
        "Responsive Web Design",
        "Single Page Applications",
        "Progressive Web Apps",
        "Performance Optimization",
      ],
    },
    {
      icon: ServerIcon,
      title: "Backend Development",
      description:
        "Building robust server-side applications with RESTful APIs, database design, and secure authentication systems.",
      features: [
        "RESTful API Development",
        "Database Design & Optimization",
        "Authentication & Authorization",
        "Cloud Integration",
      ],
    },
    {
      icon: LayersIcon,
      title: "Full Stack Web Apps",
      description:
        "End-to-end development of scalable web applications with seamless frontend-backend integration.",
      features: [
        "Complete Solution Development",
        "Real-time Features",
        "Third-party Integrations",
        "DevOps & Deployment",
      ],
    },
  ];

  return (
    <section
      id="services"
      className="py-20 md:py-28 bg-white text-midnight relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 max-w-2xl mx-auto"
        >
          <h2 className="text-5xl text-black md:text-5xl font-bold mb-4 underline decoration-sky-500">
            Services
          </h2>
          <p className="text-black mx-auto text-sm">
            It has survived not only many decades, but also the leap into
            electronic typesetting, remaining essentially unchanged. It was
            popularised thanks to these sheets and more recently with desktop
            publishing software like Aldus PageMaker and Microsoft Word
            including versions of Lorem Ipsum.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-13">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white text-black border border-black/20 rounded-md p-8 shadow-card transition-all duration-300 hover:shadow-lift"
            >
              <img
                src={service.icon}
                alt={service.title}
                width={60}
                height={60}
              />
              <h3 className="text-2xl font-semibold py-[0.5em] px-[1em]">
                {service.title}
              </h3>
              <div className="mb-4 py-[0.3em] px-[0.5em]">
                <p className="text-black font-medium text-sm text-left">
                  {service.description}
                </p>
              </div>

              <ul className="space-y-1 py-[0.3em] px-[0.5em">
                {service.features.map((feature, featureIndex) => (
                  <motion.li
                    key={feature}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.3,
                      delay: index * 0.1 + featureIndex * 0.05,
                    }}
                    className="flex items-center gap-2 text-black font-medium text-sm text-left"
                  >
                    <CheckIcon
                      size={20}
                      className="text-mint shrink-0 font-bold"
                    />
                    {feature}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
