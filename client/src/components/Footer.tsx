
export default function Footer() {
  return (
    <footer className="border-t border-gray-800 bg-bg">
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-grayText">
          <div>
            © 2025 Jayakumar M — All rights reserved.
          </div>
          <div className="flex items-center gap-2">
            Running — <span className="text-neon font-medium">100% Integrity</span>
          </div>
          <div className="flex gap-6">
            <a 
              href="https://linkedin.com/in/jayakumar-m" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-neon transition-colors"
            >
              LinkedIn
            </a>
            <a 
              href="https://github.com/jayakumar-m" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-neon transition-colors"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
