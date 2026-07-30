import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import harisPortrait from "@/assets/haris-portrait.png";

const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-16"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <img src={heroBg} alt="" className="w-full h-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
      </div>

      <div className="container mx-auto relative z-10 px-4">
        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-10 lg:gap-16 items-center">
          {/* Text column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center lg:text-left order-2 lg:order-1"
          >
            <p className="text-primary font-mono text-sm md:text-base mb-4 tracking-wider">
              Hello, I'm
            </p>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black mb-4 leading-[1.05]">
              Haris <span className="gradient-text">Rahman</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0 mb-4">
              <span className="text-primary font-semibold">Software Developer</span> ·{" "}
              <span className="text-primary font-semibold">Flutter</span> ·{" "}
              <span className="text-primary font-semibold">Laravel</span> ·{" "}
              <span className="text-primary font-semibold">Agentic AI & Automation</span>
            </p>
            <p className="text-sm md:text-base text-muted-foreground/80 max-w-xl mx-auto lg:mx-0 mb-8 font-mono">
              Flutter · Dart · Laravel · PHP · n8n · Ollama · RAG · REST APIs · MySQL
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-wrap justify-center lg:justify-start gap-4 mb-10"
            >
              <a
                href="#contact"
                className="px-8 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity glow"
              >
                Hire Me
              </a>
              <a
                href="#projects"
                className="px-8 py-3 rounded-lg font-semibold gradient-border bg-card hover:bg-secondary transition-colors"
              >
                View Projects
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex justify-center lg:justify-start gap-5"
            >
              {[
                { icon: Github, href: "https://github.com/Haris-Khan7", label: "GitHub" },
                { icon: Linkedin, href: "https://www.linkedin.com/in/haris-rahman7/", label: "LinkedIn" },
                { icon: Mail, href: "mailto:harisk00987@gmail.com", label: "Email" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full border border-border hover:border-primary hover:text-primary transition-all"
                  aria-label={label}
                >
                  <Icon size={20} />
                </a>
              ))}
            </motion.div>
          </motion.div>

          {/* Portrait column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-1 lg:order-2 flex justify-center lg:justify-end"
          >
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[420px] lg:h-[420px]">
              {/* Glow orb */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/40 via-violet-500/30 to-transparent blur-3xl" />

              {/* Rotating gradient ring */}
              <div
                className="absolute inset-0 rounded-full p-[3px] animate-[spin_12s_linear_infinite]"
                style={{
                  background:
                    "conic-gradient(from 0deg, hsl(190 90% 50%), hsl(260 85% 65%), transparent 60%, hsl(190 90% 50%))",
                }}
              >
                <div className="w-full h-full rounded-full bg-background" />
              </div>

              {/* Portrait */}
              <div className="absolute inset-3 rounded-full overflow-hidden border border-border/50 glass">
                <img
                  src={harisPortrait}
                  alt="Haris Rahman — Software Developer"
                  className="w-full h-full object-cover object-top scale-105"
                  loading="eager"
                />
                {/* Subtle top gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent" />
              </div>

              {/* Floating tech chips */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -left-2 sm:-left-6 top-1/4 px-3 py-1.5 rounded-lg glass text-xs font-mono text-primary shadow-lg"
              >
                Flutter
              </motion.div>
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute -right-2 sm:-right-4 top-16 px-3 py-1.5 rounded-lg glass text-xs font-mono text-primary shadow-lg"
              >
                Laravel
              </motion.div>
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -right-2 sm:right-2 bottom-16 px-3 py-1.5 rounded-lg glass text-xs font-mono text-primary shadow-lg"
              >
                Agentic AI
              </motion.div>
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                className="absolute -left-2 sm:-left-4 bottom-20 px-3 py-1.5 rounded-lg glass text-xs font-mono text-primary shadow-lg"
              >
                n8n
              </motion.div>
            </div>
          </motion.div>
        </div>

        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="hidden md:flex absolute bottom-6 left-1/2 -translate-x-1/2 animate-float text-muted-foreground hover:text-primary transition-colors"
          aria-label="Scroll down"
        >
          <ArrowDown size={24} />
        </motion.a>
      </div>
    </section>
  );
};

export default HeroSection;
