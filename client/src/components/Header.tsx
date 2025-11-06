
import { Link, useLocation } from "wouter";

export default function Header() {
  const [location] = useLocation();

  const navItems = [
    { label: "About", path: "/#about" },
    { label: "Projects", path: "/#projects" },
    { label: "Contact", path: "/#contact" }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-bg/95 backdrop-blur-sm border-b border-gray-800">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="font-display text-lg text-white tracking-wide">
          <span className="text-neon font-bold">JM</span>_ <span className="text-grayText">THE HUMAN SYSTEM</span>
        </div>
        
        <nav className="flex gap-8 text-sm">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.path}
              className={`hover:text-neon transition-colors ${
                location === item.path ? "text-neon" : "text-grayText"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex gap-4">
          <a
            href="#contact"
            className="px-5 py-2 border border-lime text-lime font-medium rounded-md hover:bg-lime hover:text-black transition-all text-sm"
          >
            Download CV
          </a>
        </div>
      </div>
    </header>
  );
}
