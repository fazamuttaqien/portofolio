// import { Navbar } from "./components/Navbar";
// import { Hero } from "./components/Hero";
// import { About } from "./components/About";
// import { Projects } from "./components/Projects";
// import { Services } from "./components/Services";
// import { Contact } from "./components/Contact";

import GradientWaves from "./components/GradientWaves";

function App() {
  return (
    <div style={{ width: '100%', height: '600px', position: 'relative' }}>
      <GradientWaves
        horizonColor="#8b5cf6"
        waveColor="#38bdf8"
        crestColor="#f5d0fe"
        speed={0.5}
        amplitude={1.8}
        relief={1}
        lightAngle={150}
        mouseInteraction
        swellOnClick
        swell={25}
        tilt={40}
        lightMode
      />
    </div>
  );
}

// function App() {
//   return (
//     <div className="min-h-screen bg-black text-white font-sans">
//       <Navbar />
//       <main>
//         <Hero />
//         <About />
//         <Projects />
//         <Services />
//         <Contact />
//       </main>
//       <footer className="border-t border-white/10 py-8">
//         <p className="text-center text-sm text-white">
//           © 2026 Faza Muttaqien. All rights reserved.
//         </p>
//       </footer>
//     </div>
//   );
// }

export default App;
