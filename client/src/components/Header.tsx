import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Header() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-background/80 border-b border-primary/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <button
            onClick={() => scrollToSection("hero")}
            className="font-display font-bold text-lg tracking-tight text-primary hover-elevate active-elevate-2 px-3 py-2 rounded-md transition-colors"
            data-testid="link-logo"
          >
            JM
          </button>

          <nav className="hidden md:flex items-center gap-6" role="navigation" aria-label="Main navigation">
            <button
              onClick={() => scrollToSection("projects")}
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors hover-elevate px-3 py-2 rounded-md"
              data-testid="link-projects"
            >
              Projects
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors hover-elevate px-3 py-2 rounded-md"
              data-testid="link-contact"
            >
              Contact
            </button>
          </nav>

          <Button
            variant="outline"
            size="sm"
            className="gap-2 border-primary/30 hover:border-primary/50"
            data-testid="button-download-pdf"
          >
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Portfolio PDF</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
