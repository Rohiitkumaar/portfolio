import { ExternalLink, Github } from "lucide-react";
import { motion } from "framer-motion";

const projects = [
  {
    title: "TweetHub 🌐",
    description:
      "TweetHub is a full-stack social media web application inspired by Twitter. It allows users to share thoughts, follow other users, and interact with posts.",
    tags: ["React.js", "TailwindCSS", "Node.js", "Express.js", "MongoDB", "REST APIs", "Git"],
    github: "#",
    live: "#",
  },
  {
    title: "NexusChat 💬",
    description:
      "NexusChat Application, a robust and scalable chat platform built using the MERN stack and powered by Socket.io for real-time communication.",
    tags: ["React.js", "TailwindCSS", "Node.js", "Express.js", "MongoDB", "Socket.io", "Zustand"],
    github: "#",
    live: "#",
  },
  {
    title: "EdgeStore 🛍️",
    description:
      "EdgeStore is designed to provide a seamless shopping experience with features such as product browsing, user authentication, shopping cart management, and order processing.",
    tags: ["React.js", "TailwindCSS", "Node.js", "Express.js", "MongoDB", "JWT"],
    github: "#",
    live: "#",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 60, scale: 0.9 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { delay: i * 0.2, duration: 0.6, type: "spring" as const, stiffness: 80 },
  }),
};

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.h2
          className="text-4xl md:text-5xl font-bold text-center mb-4"
          initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          🚀 <span className="text-foreground">Projects</span> 🦄
        </motion.h2>
        <motion.p
          className="text-muted-foreground text-center mb-16 text-base sm:text-lg"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ delay: 0.2 }}
        >
          Explore the Creative and Technical Projects I've Crafted.
        </motion.p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              className="card-glow rounded-xl p-6 flex flex-col group"
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.3 }}
              whileHover={{ y: -8, boxShadow: "0 0 40px hsl(230 80% 65% / 0.15)" }}
            >
              <h3 className="text-xl font-bold mb-4 group-hover:text-primary transition-colors duration-300">
                {project.title}
              </h3>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map((tag) => (
                  <span key={tag} className="tech-badge px-3 py-1 rounded-full text-xs font-medium text-foreground/70 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 cursor-default">
                    {tag}
                  </span>
                ))}
              </div>

              <p className="text-muted-foreground text-sm leading-relaxed flex-1 mb-6">
                {project.description}
              </p>

              <div className="flex justify-between items-center pt-4 border-t border-border">
                <a href={project.github} className="flex items-center gap-2 text-sm text-foreground/70 hover:text-foreground transition-colors">
                  <Github size={16} /> GitHub →
                </a>
                <a href={project.live} className="flex items-center gap-2 text-sm bg-secondary px-4 py-2 rounded-lg hover:bg-secondary/80 transition-colors">
                  <ExternalLink size={14} /> Live
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;