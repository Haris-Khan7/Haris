import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Smartphone, Globe, Layout, Plug, Puzzle, Bot, Database, MessageCircle, BrainCircuit } from "lucide-react";

const services = [
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description: "High-performance cross-platform Flutter applications for iOS and Android with modern UI/UX.",
  },
  {
    icon: Globe,
    title: "Web Application Development",
    description: "Full-stack Laravel & PHP systems — from admin dashboards to complex business platforms.",
  },
  {
    icon: Layout,
    title: "Website Development",
    description: "Corporate and business websites with clean design, performance, and SEO best practices.",
  },
  {
    icon: Plug,
    title: "API Development",
    description: "Robust REST API design and development with secure authentication, versioning, and docs.",
  },
  {
    icon: Puzzle,
    title: "API Integration",
    description: "Seamless third-party integrations across payments, messaging, cloud, and business tools.",
  },
  {
    icon: Bot,
    title: "AI Automation",
    description: "n8n workflows and Agentic AI systems that automate business operations end-to-end.",
  },
  {
    icon: BrainCircuit,
    title: "RAG Solutions",
    description: "Retrieval-Augmented Generation systems for knowledge retrieval over private data sources.",
  },
  {
    icon: Database,
    title: "Backend Integration",
    description: "Reliable backends powered by MySQL, Supabase, and custom REST APIs at scale.",
  },
  {
    icon: MessageCircle,
    title: "AI Chatbots",
    description: "WhatsApp and business automation bots with intelligent, context-aware conversations.",
  },
];

const ServicesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="section-padding">
      <div className="container mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-primary font-mono text-sm mb-2">05. Services</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-12">
            What I <span className="gradient-text">Offer</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group p-6 rounded-xl glass hover:border-primary/30 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <service.icon size={24} />
              </div>
              <h3 className="text-lg font-bold mb-2">{service.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
