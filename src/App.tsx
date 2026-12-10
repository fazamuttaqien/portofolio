import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Projects } from "./components/Projects";
import { Services } from "./components/Services";
import { Contact } from "./components/Contact";

function App() {
  return (
    <div className="min-h-screen bg-black text-white font-sans">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Services />
        <Contact />
      </main>
      <footer className="border-t border-white/10 py-8">
        <p className="text-center text-sm text-white">
          © 2026 Faza Muttaqien. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export default App;
