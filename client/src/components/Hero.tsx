
import { motion } from "framer-motion";
import portraitImg from "/images/portrait-800.jpg";

export default function Hero() {
  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 bg-bg"
    >
      <div className="container mx-auto px-6">
        <motion.div
          className="grid md:grid-cols-2 gap-12 items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <motion.h1
              className="text-white text-4xl md:text-5xl font-display mb-6 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              Architecting scalable systems that merge
              <span className="text-neon"> automation</span>,
              <span className="text-neon"> intelligence</span>, and
              <span className="text-neon"> design</span>.
            </motion.h1>
            
            <motion.p
              className="text-grayText text-lg mb-8 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              Precision-crafted pipelines, resilient architectures, and humane interfaces.
              Engineered yet emotional.
            </motion.p>
            
            <motion.div
              className="flex gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <a
                href="#contact"
                className="bg-lime text-black px-6 py-3 font-medium rounded-md hover:bg-lime/90 transition-all"
              >
                Contact
              </a>
              <a
                href="/assets/JayakumarM_CV.pdf"
                download
                className="border border-lime text-lime px-6 py-3 font-medium rounded-md hover:bg-lime hover:text-black transition-all"
              >
                Download CV
              </a>
            </motion.div>
          </div>

          <motion.div
            className="relative flex justify-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-neon/10 blur-3xl rounded-full" />
              <img
                src={portraitImg}
                alt="Jayakumar M"
                className="relative rounded-xl w-80 shadow-neon border border-neon/20"
                loading="eager"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
