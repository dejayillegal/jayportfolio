
import { motion } from "framer-motion";
import portraitImg from "/images/portrait-800.jpg";

export default function Hero() {
  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 bg-bg"
    >
      {/* Subtle grid background pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,209,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,209,0.03)_1px,transparent_1px)] bg-[size:50px_50px] opacity-20" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          className="grid md:grid-cols-2 gap-16 items-center max-w-7xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <motion.div
              className="mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <span className="text-neon font-mono text-sm tracking-wider uppercase">
                System Architect • Full-Stack Engineer
              </span>
            </motion.div>
            
            <motion.h1
              className="text-white text-5xl md:text-6xl lg:text-7xl font-display font-bold mb-6 leading-[1.1]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              Jayakumar M
            </motion.h1>
            
            <motion.p
              className="text-grayText text-xl md:text-2xl mb-8 leading-relaxed font-light"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              Architecting <span className="text-neon font-medium">scalable systems</span> that merge automation, intelligence, and design.
            </motion.p>
            
            <motion.p
              className="text-grayText/80 text-base mb-10 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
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
                className="bg-lime text-black px-8 py-3.5 font-semibold rounded-lg hover:bg-lime/90 transition-all shadow-lg hover:shadow-xl hover:scale-105"
              >
                Get In Touch
              </a>
              <a
                href="/assets/JayakumarM_CV.pdf"
                download
                className="bg-panel border-2 border-neon/30 text-neon px-8 py-3.5 font-semibold rounded-lg hover:bg-neon/10 hover:border-neon/60 transition-all backdrop-blur-sm"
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
              {/* Animated glow rings */}
              <div className="absolute inset-0 bg-neon/20 blur-[80px] rounded-full animate-glow-pulse" />
              <div className="absolute -inset-4 bg-gradient-to-tr from-neon/20 via-transparent to-lime/20 blur-2xl rounded-full" />
              
              {/* Portrait container with glass effect */}
              <div className="relative bg-panel/40 backdrop-blur-md rounded-2xl p-2 border border-neon/20 shadow-neon-strong">
                <img
                  src={portraitImg}
                  alt="Jayakumar M"
                  className="relative rounded-xl w-80 md:w-96"
                  loading="eager"
                />
              </div>
              
              {/* Corner accents */}
              <div className="absolute -top-2 -left-2 w-8 h-8 border-t-2 border-l-2 border-neon rounded-tl-lg" />
              <div className="absolute -bottom-2 -right-2 w-8 h-8 border-b-2 border-r-2 border-neon rounded-br-lg" />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
