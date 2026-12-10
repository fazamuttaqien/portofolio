import { motion } from "motion/react";
import HTML5Icon from "../assets/html5.svg";
import CSSIcon from "../assets/css3.svg";
import GITIcon from "../assets/git.svg";
import JavascriptIcon from "../assets/javascript.svg";
import MySQLIcon from "../assets/mysql.svg";
import NodeJSIcon from "../assets/nodejs.svg";
import ReactIcon from "../assets/react.svg";

export function About() {
  const skills = [
    { name: "HTML5", icon: HTML5Icon },
    { name: "CSS", icon: CSSIcon },
    { name: "JavaScript", icon: JavascriptIcon },
    { name: "React", icon: ReactIcon },
    { name: "NodeJS", icon: NodeJSIcon },
    { name: "MySQL", icon: MySQLIcon },
    { name: "Git", icon: GITIcon },
  ];

  const experience = [
    {
      year: "2024 - Present",
      title: "Senior Full Stack Developer",
      company: "Tech Innovations Inc.",
      description: [
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
        "Lorem Ipsum has been the industry's standard dummy text ever since 1966.",
        "Designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it to make dummy text for Letraset's Body Type sheets.",
      ],
    },
    {
      year: "2024 - Present",
      title: "Senior Full Stack Developer",
      company: "Tech Innovations Inc.",
      description: [
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
        "Lorem Ipsum has been the industry's standard dummy text ever since 1966.",
        "Designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it to make dummy text for Letraset's Body Type sheets.",
      ],
    },
  ];

  return (
    <section id="about" className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-5xl mb-4 underline decoration-sky-500 text-black font-bold">
            About Me
          </h2>
          <p className="text-black mx-auto">
            Passionate developer with expertise in building modern web
            applications that combine beautiful design with powerful
            functionality.
          </p>
        </motion.div>

        {/* ====== Skills Marquee ====== */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-20"
        >
          <div className="skills-marquee overflow-hidden">
            <div className="skills-marquee-track flex w-max">
              {[0, 1].map((copy) => (
                <div
                  key={copy}
                  className="skills-marquee-group flex gap-4 pr-4"
                  data-marquee-duplicate={copy === 1}
                  aria-hidden={copy === 1}
                >
                  {skills.map((skill) => (
                    <div className="shrink-0 w-40 sm:w-44 md:w-48 rounded-md p-6 group flex flex-col items-center justify-center">
                      <div className="w-18 h-18 rounded-md flex items-center justify-center mb-1">
                        <img
                          src={skill.icon}
                          alt={skill.name}
                          width={72}
                          height={72}
                        />
                      </div>
                      <p className="text-black font-bold text-xl">
                        {skill.name}
                      </p>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Experience Timeline */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3 className="text-4xl md:text-4xl font-bold underline decoration-5 decoration-sky-500 text-center mb-12 text-black">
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
                  <div className="absolute left-1.75 top-6 w-0.5 h-full bg-[#3EB489]"></div>
                )}

                {/* Timeline Dot */}
                <div className="absolute left-0 top-2 w-4 h-4 rounded-full bg-[#3EB489] shadow-[0_0_12px_rgba(62,180,137,0.4)]"></div>

                {/* Content */}
                <div className="backdrop-blur-xl bg-black/90 rounded-md p-6 transition-all duration-300 hover:shadow-lg">
                  <div className="text-sm text-white my-2">
                    {exp.year}
                  </div>
                  <h4 className="text-xl text-white font-semibold my-2">
                    {exp.title}
                  </h4>
                  <div className="my-2">
                    <p className="text-white/90">{exp.company}</p>
                  </div>
                  <ul className="text-white text-xs list-disc pl-4 space-y-1.5 marker:text-blue-500">
                    {exp.description.map((point, i) => (
                      <li key={i} className="text-start">
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
