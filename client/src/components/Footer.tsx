import React from "react";

export default React.memo(function Footer() {
  return (
    <footer className="border-t border-neon/10 bg-panel/60 backdrop-blur-xl">
      <div className="container mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-sm">
          <div className="text-grayText">
            © 2025 <span className="text-white font-medium">Jayakumar M</span> — All rights reserved.
          </div>
          <div className="flex items-center gap-2 bg-neon/5 px-4 py-2 rounded-full border border-neon/20">
            <div className="w-2 h-2 bg-neon rounded-full animate-pulse" />
            <span className="text-grayText">System Status:</span>
            <span className="text-neon font-semibold">OPERATIONAL</span>
          </div>
          <div className="flex gap-6">
            <a 
              href="https://linkedin.com/in/jayakumar-m" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-grayText hover:text-neon transition-colors font-medium"
            >
              LinkedIn
            </a>
            <a 
              href="https://github.com/jayakumar-m" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-grayText hover:text-neon transition-colors font-medium"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
});