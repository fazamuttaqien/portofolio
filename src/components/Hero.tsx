import { motion } from "motion/react";

export function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mb-4"
            >
              <span className="block text-5xl md:text-7xl text-black mb-2">
                {/* bg-clip-text bg-linear-to-r from-purple-400 via-purple-300 to-cyan-400 */}
                Faza Muttaqien
              </span>
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mb-6"
            >
              <span className="block text-3xl md:text-4xl text-black">
                Full Stack Developer
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-black text-md mb-8 max-w-xl mx-auto lg:mx-0"
            >
              Building modern, scalable web applications with cutting-edge
              technologies. Passionate about creating seamless user experiences
              and robust backend solutions.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <button
                onClick={() => scrollToSection("projects")}
                className="px-6 py-4 bg-black rounded-md hover:shadow-lg transition-all duration-300 hover:scale-105"
              >
                View Projects
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="px-6 py-4 bg-black rounded-md backdrop-blur-sm transition-all duration-300 hover:scale-105"
              >
                Contact Me
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
