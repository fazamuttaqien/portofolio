import { motion } from "motion/react";
import {
  Code2,
  Database,
  Globe,
  Palette,
  GitBranch,
  Sigma,
} from "lucide-react";

export function About() {
  const skills = [
    { name: "HTML", icon: Code2, color: "from-orange-500 to-red-500" },
    { name: "CSS", icon: Palette, color: "from-blue-500 to-cyan-500" },
    { name: "JavaScript", icon: Code2, color: "from-yellow-500 to-orange-500" },
    { name: "React", icon: Code2, color: "from-cyan-400 to-blue-500" },
    { name: "Node.js", icon: Globe, color: "from-green-500 to-emerald-600" },
    { name: "Express", icon: Globe, color: "from-gray-600 to-gray-800" },
    { name: "MongoDB", icon: Database, color: "from-green-600 to-green-800" },
    { name: "MySQL", icon: Database, color: "from-blue-600 to-cyan-600" },
    { name: "Git", icon: GitBranch, color: "from-orange-600 to-red-600" },
    { name: "Figma", icon: Sigma, color: "from-purple-500 to-pink-500" },
  ];

  const experience = [
    {
      year: "2024 - Present",
      title: "Senior Full Stack Developer",
      company: "Tech Innovations Inc.",
      description:
        "Leading development of scalable web applications using React, Node.js, and cloud technologies.",
    },
  ];

  return (
    <section id="about" className="py-20 bg-white relative overflow-hidden">
      {/* Background Elements */}
      {/* <div className="absolute inset-0">
        <div className="absolute top-40 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"></div>
      </div> */}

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
            <span className="text-black">
              About Me
            </span>
          </h2>
          <p className="text-black max-w-2xl mx-auto">
            Passionate developer with expertise in building modern web
            applications that combine beautiful design with powerful
            functionality.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-20"
        >
          <h3 className="text-2xl text-center mb-8 text-black">
            Skills & Technologies
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-black rounded-md p-6 transition-all duration-300 hover:shadow-lg group"
              >
                <div
                  className={`w-12 h-12 rounded-lg bg-linear-to-br ${skill.color} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}
                >
                  <skill.icon className="text-white" size={24} />
                </div>
                <p className="text-gray-300 text-center">{skill.name}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Experience Timeline */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3 className="text-2xl text-center mb-12 text-black">
            Experience
          </h3>
          <div className="max-w-4xl mx-auto">
            {experience.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative pl-8 pb-12 last:pb-0"
              >
                {/* Timeline Line */}
                {index !== experience.length - 1 && (
                  <div className="absolute left-1.75 top-6 w-0.5 h-full bg-linear-to-b from-purple-500 to-cyan-500"></div>
                )}

                {/* Timeline Dot */}
                <div className="absolute left-0 top-2 w-4 h-4 rounded-full bg-linear-to-r from-purple-500 to-cyan-500 shadow-lg shadow-purple-500/50"></div>

                {/* Content */}
                <div className="backdrop-blur-xl bg-black rounded-md p-6 transition-all duration-300 hover:shadow-lg">
                  <div className="text-sm text-white mb-2">{exp.year}</div>
                  <h4 className="text-xl text-white mb-1">{exp.title}</h4>
                  <div className="text-cyan-400 mb-3">{exp.company}</div>
                  <p className="text-white">{exp.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
