import { motion } from "framer-motion";
import { Mail, Phone, Linkedin, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function ContactSection() {
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "jmunuswa@gmail.com",
      href: "mailto:jmunuswa@gmail.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91-9818967280",
      href: "tel:+919818967280",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "linkedin.com/in/jmunuswa",
      href: "https://linkedin.com/in/jmunuswa",
    },
  ];

  return (
    <section id="contact" className="py-20 sm:py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-display font-bold text-4xl sm:text-5xl mb-4 text-primary">
            Let's Connect
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ready to collaborate on your next project? Get in touch and let's build something amazing together.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto grid gap-6 md:grid-cols-3 mb-12">
          {contactInfo.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="p-6 text-center hover-elevate active-elevate-2 border-primary/20 hover:border-primary/40 transition-all hover:shadow-neon">
                  <a
                    href={item.href}
                    target={item.label === "LinkedIn" ? "_blank" : undefined}
                    rel={item.label === "LinkedIn" ? "noopener noreferrer" : undefined}
                    className="block"
                    data-testid={`link-contact-${item.label.toLowerCase()}`}
                  >
                    <Icon className="w-8 h-8 text-primary mx-auto mb-3" />
                    <h3 className="font-semibold text-sm text-muted-foreground mb-1">
                      {item.label}
                    </h3>
                    <p className="text-sm text-foreground break-all">
                      {item.value}
                    </p>
                  </a>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center"
        >
          <Button
            size="lg"
            className="gap-2 shadow-neon hover:shadow-neon-strong transition-all"
            data-testid="button-download-portfolio"
          >
            <Download className="w-5 h-5" />
            Download Portfolio PDF
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
