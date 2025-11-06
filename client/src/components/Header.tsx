import React from "react";
import { Link, useLocation } from "wouter";

export default React.memo(function Header() {
  const [location] = useLocation();

  const navItems = [
    { label: "About", path: "/#about" },
    { label: "Projects", path: "/#projects" },
    { label: "Contact", path: "/#contact" }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black-violet/80 backdrop-blur-xl border-b border-violet/10 shadow-panel">
      <div className="container mx-auto px-6 py-5 flex justify-between items-center">
        <div className="font-display text-xl text-white tracking-tight">
          <span className="text-lime font-bold text-2xl">JM</span>
          <span className="text-lime/60 mx-2">|</span>
          <span className="text-grayish-blue font-light text-sm uppercase tracking-wider">Portfolio 2025</span>
        </div>

        <nav className="hidden md:flex gap-8 text-sm font-medium">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.path}
              className={`hover:text-lime transition-all relative group ${
                location === item.path ? "text-lime" : "text-grayish-blue"
              }`}
            >
              {item.label}
              <span className={`absolute -bottom-1 left-0 h-0.5 bg-lime transition-all ${
                location === item.path ? "w-full" : "w-0 group-hover:w-full"
              }`} />
            </a>
          ))}
        </nav>

        <div className="flex gap-4">
          <a
            href="/assets/JayakumarM_CV.pdf"
            download
            className="px-6 py-2.5 bg-neon-lime text-black font-semibold rounded-lg hover:bg-neon-lime/90 transition-all text-sm shadow-lg hover:shadow-xl hover:scale-105"
          >
            Download CV
          </a>
        </div>
      </div>
    </header>
  );
});