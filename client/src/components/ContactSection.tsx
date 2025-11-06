import { motion } from "framer-motion";
import { Mail, Phone, Linkedin } from "lucide-react";

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 bg-panel">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="font-display font-bold text-4xl text-white mb-6">
            Initialize Connection
          </h2>
          <p className="text-grayText text-lg mb-12">
            Ready to architect scalable solutions? Let's build something resilient together.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <a
              href="mailto:jayakumar.m@example.com"
              className="bg-bg border border-gray-800 rounded-xl p-6 hover:border-neon/40 hover:shadow-neon transition-all group"
            >
              <Mail className="w-8 h-8 text-neon mb-3 mx-auto" />
              <div className="text-white font-medium mb-1">Email</div>
              <div className="text-grayText text-sm group-hover:text-neon transition-colors">
                jayakumar.m@example.com
              </div>
            </a>

            <a
              href="tel:+919876543210"
              className="bg-bg border border-gray-800 rounded-xl p-6 hover:border-neon/40 hover:shadow-neon transition-all group"
            >
              <Phone className="w-8 h-8 text-neon mb-3 mx-auto" />
              <div className="text-white font-medium mb-1">Phone</div>
              <div className="text-grayText text-sm group-hover:text-neon transition-colors">
                +91 98765 43210
              </div>
            </a>

            <a
              href="https://linkedin.com/in/jayakumar-m"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-bg border border-gray-800 rounded-xl p-6 hover:border-neon/40 hover:shadow-neon transition-all group"
            >
              <Linkedin className="w-8 h-8 text-neon mb-3 mx-auto" />
              <div className="text-white font-medium mb-1">LinkedIn</div>
              <div className="text-grayText text-sm group-hover:text-neon transition-colors">
                linkedin.com/in/jayakumar-m
              </div>
            </a>
          </div>

          <div className="flex gap-4 justify-center">
            <a
              href="#contact"
              className="bg-lime text-black px-8 py-3 font-medium rounded-md hover:bg-lime/90 transition-all"
            >
              Start Conversation
            </a>
            <a
              href="/assets/JayakumarM_CV.pdf"
              download
              className="border border-lime text-lime px-8 py-3 font-medium rounded-md hover:bg-lime hover:text-black transition-all"
            >
              Download Portfolio
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}