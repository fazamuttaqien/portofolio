import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  const navItems = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Projects", id: "projects" },
    { name: "Services", id: "services" },
    { name: "Contact", id: "contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
          ? "bg-midnight/95 backdrop-blur-xl border-b border-mint/20"
          : "bg-transparent"
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center items-center max-w-2xl mx-auto h-16 md:h-20 relative">
          {/* Desktop Menu — Centered */}
          <div className="hidden md:flex justify-center items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="relative py-2 text-black hover:font-semibold transition-colors duration-300 group lg:rounded-full lg:px-4 lg:hover:bg-black/3"
              >
                {item.name}
                {/* Animated Mint Underline */}
                <span className="pointer-events-none absolute bottom-0 left-0 h-0.5 w-0 bg-mint transition-all duration-300 ease-out group-hover:w-full lg:hidden" />
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden absolute right-0 text-gray-300 hover:text-mint transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-midnight/95 backdrop-blur-xl border-b border-mint/20">
          <div className="px-4 py-4 space-y-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="relative block w-full text-left text-gray-300 hover:text-mint transition-colors py-2 group"
              >
                {item.name}
                <span className="pointer-events-none absolute bottom-0 left-0 h-0.5 w-0 bg-mint transition-all duration-300 ease-out group-hover:w-full" />
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}