import { motion } from "motion/react";

export function Hero() {
  // const scrollToSection = (id: string) => {
  //   const element = document.getElementById(id);
  //   if (element) {
  //     element.scrollIntoView({ behavior: "smooth" });
  //   }
  // };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-bone"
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
              <p className="text-black text-5xl md:text-7xl font-bold tracking-tigh underline decoration-sky-300">
               Faza Muttaqien
              </p>
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mb-6"
            >
              <p className="text-black text-3xl md:text-4xl font-bold">
                FullStack Developer
              </p>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mb-8 max-w-xl mx-auto lg:mx-0"
            >
              <p className="text-black text-base leading-none md:text-lg">
                Building modern, scalable web applications with cutting-edge
                technologies. Passionate about creating seamless user
                experiences and robust backend solutions.
              </p>
            </motion.p>

            {/* <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <button
                onClick={() => scrollToSection("projects")}
                className="px-6 py-4 rounded-md bg-mint text-midnight font-medium transition-all duration-300 hover:bg-mint/90 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint focus-visible:ring-offset-2 focus-visible:ring-offset-midnight"
              >
                View Projects
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="px-6 py-4 rounded-md bg-transparent border border-bone text-charcoal font-medium transition-all duration-300 hover:bg-bone/10 hover:border-bone hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bone focus-visible:ring-offset-2 focus-visible:ring-offset-midnight"
              >
                Contact Me
              </button>
            </motion.div> */}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
