import { motion } from "framer-motion";
import { Monitor, Server, Smartphone, Database } from "lucide-react";

const services = [
  {
    icon: Monitor,
    title: "Frontend Development",
    description: "Creating stellar user interfaces and web experiences using the latest technologies.",
    emoji: "💻",
  },
  {
    icon: Server,
    title: "Backend Development",
    description: "Developing robust, scalable server-side logic for a wide range of web applications.",
    emoji: "📡",
  },
  // {
  //   icon: Smartphone,
  //   title: "App Development",
  //   description: "Building cross-platform mobile applications with modern frameworks and tools.",
  //   emoji: "📱",
  // },
  {
    icon: Database,
    title: "Database Management",
    description: "Designing and optimizing database architectures for performance and reliability.",
    emoji: "🗄️",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.9 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" as const },
  }),
};

const ServicesSection = () => {
  return (
    <section id="services" className="py-24">
      <div className="container mx-auto px-6">
        <motion.h2
          className="text-4xl md:text-5xl font-bold text-center mb-16"
          initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          🚀 <span className="text-gradient">Services</span> 🦄
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              className="card-glow rounded-2xl p-8 flex flex-col gap-4 group"
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.3 }}
              whileHover={{
                y: -10,
                scale: 1.03,
                boxShadow: "0 0 40px hsl(230 80% 65% / 0.15)",
              }}
            >
              <motion.span
                className="text-5xl block"
                whileHover={{ rotate: [0, -10, 10, 0], scale: 1.2 }}
                transition={{ duration: 0.4 }}
              >
                {service.emoji}
              </motion.span>
              <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;