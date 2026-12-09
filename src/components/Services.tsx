import { motion } from "motion/react";
import { Code, Server, Layers } from "lucide-react";

export function Services() {
  const services = [
    {
      icon: Code,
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
      icon: Server,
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
      icon: Layers,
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
    <section id="services" className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-4">
            <span className="text-black font-bold">Services</span>
          </h2>
          <p className="text-black max-w-2xl mx-auto">
            Comprehensive development services to bring your digital vision to
            life with cutting-edge technologies and best practices.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group relative backdrop-blur-xl bg-linear-to-br from-white/10 to-white/2 rounded-md p-8 transition-all duration-300 hover:shadow-md"
            >
              {/* Glassmorphism Background */}
              <div className="absolute inset-0 bg-linear-to-br from-white/5 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              <div className="relative z-10">
                {/* Icon */}
                <div
                  className={`w-16 h-16 rounded-md flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                >
                  <service.icon className="text-white" size={32} />
                </div>

                {/* Title */}
                <h3 className="text-2xl mb-4 text-black font-bold">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-black mb-6">{service.description}</p>

                {/* Features List */}
                <ul className="space-y-3">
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
                      className="flex items-center text-black"
                    >
                      {feature}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
