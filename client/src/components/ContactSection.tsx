import { motion } from "framer-motion";
import { Mail, Phone, Linkedin, Github } from "lucide-react";

export default function ContactSection() {
  return (
    <section id="contact" className="py-32 bg-bg relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,209,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,209,0.02)_1px,transparent_1px)] bg-[size:50px_50px] opacity-30" />
      
      {/* Glow effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-neon/5 blur-[120px] rounded-full" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto text-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mb-4"
          >
            <span className="text-neon font-mono text-sm tracking-wider uppercase">
              Let's Connect
            </span>
          </motion.div>
          
          <h2 className="font-display font-bold text-5xl md:text-6xl text-white mb-6">
            Initialize Connection
          </h2>
          <p className="text-grayText text-xl mb-16 max-w-2xl mx-auto">
            Ready to architect scalable solutions? Let's build something resilient together.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-16">
            <a
              href="mailto:jayakumar.m@example.com"
              className="relative bg-panel/60 backdrop-blur-sm border border-neon/10 rounded-2xl p-8 hover:border-neon/40 hover:shadow-neon transition-all group hover:-translate-y-2"
            >
              <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-neon/10 to-transparent rounded-bl-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative">
                <div className="w-16 h-16 bg-neon/10 rounded-2xl flex items-center justify-center mb-4 mx-auto group-hover:bg-neon/20 transition-colors">
                  <Mail className="w-8 h-8 text-neon" />
                </div>
                <div className="text-white font-semibold mb-2 text-lg">Email</div>
                <div className="text-grayText text-sm group-hover:text-neon transition-colors">
                  jayakumar.m@example.com
                </div>
              </div>
            </a>

            <a
              href="tel:+919876543210"
              className="relative bg-panel/60 backdrop-blur-sm border border-neon/10 rounded-2xl p-8 hover:border-neon/40 hover:shadow-neon transition-all group hover:-translate-y-2"
            >
              <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-neon/10 to-transparent rounded-bl-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative">
                <div className="w-16 h-16 bg-neon/10 rounded-2xl flex items-center justify-center mb-4 mx-auto group-hover:bg-neon/20 transition-colors">
                  <Phone className="w-8 h-8 text-neon" />
                </div>
                <div className="text-white font-semibold mb-2 text-lg">Phone</div>
                <div className="text-grayText text-sm group-hover:text-neon transition-colors">
                  +91 98765 43210
                </div>
              </div>
            </a>

            <a
              href="https://linkedin.com/in/jayakumar-m"
              target="_blank"
              rel="noopener noreferrer"
              className="relative bg-panel/60 backdrop-blur-sm border border-neon/10 rounded-2xl p-8 hover:border-neon/40 hover:shadow-neon transition-all group hover:-translate-y-2"
            >
              <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-neon/10 to-transparent rounded-bl-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative">
                <div className="w-16 h-16 bg-neon/10 rounded-2xl flex items-center justify-center mb-4 mx-auto group-hover:bg-neon/20 transition-colors">
                  <Linkedin className="w-8 h-8 text-neon" />
                </div>
                <div className="text-white font-semibold mb-2 text-lg">LinkedIn</div>
                <div className="text-grayText text-sm group-hover:text-neon transition-colors">
                  /in/jayakumar-m
                </div>
              </div>
            </a>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#contact"
              className="bg-lime text-black px-10 py-4 font-bold rounded-xl hover:bg-lime/90 transition-all shadow-xl hover:shadow-2xl hover:scale-105 text-lg"
            >
              Start Conversation
            </a>
            <a
              href="/assets/JayakumarM_CV.pdf"
              download
              className="bg-panel/60 backdrop-blur-sm border-2 border-neon/30 text-neon px-10 py-4 font-bold rounded-xl hover:bg-neon/10 hover:border-neon/60 transition-all text-lg"
            >
              Download Portfolio
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}