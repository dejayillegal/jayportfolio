import { Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-primary/20 bg-background/50 backdrop-blur-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Jayakumar M. Built with React & Framer Motion.
          </p>

          <div className="flex items-center gap-4">
            <a
              href="https://linkedin.com/in/jmunuswa"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors hover-elevate p-2 rounded-md"
              aria-label="LinkedIn Profile"
              data-testid="link-footer-linkedin"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
