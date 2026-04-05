import { ExternalLink, Github, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const projects = [
  {
    title: "LookHub 📺",
    description:
      "LookHub is a React-based video streaming web application inspired by YouTube, designed to provide a smooth and engaging content browsing experience. It integrates the YouTube API to fetch and display videos dynamically, allowing users to watch content seamlessly. With a clean UI and responsive design, LookHub demonstrates strong frontend development skills, API integration, and modern web application practices.",
    tags: [
      "React.js",
      "TailwindCSS",
      "Node.js",
      "Axios",
      "Firebase",
      "YouTube API",
      "Git",
    ],
    github: "https://github.com/Rohiitkumaar/Look-Hub",
    live: "https://loookhub.netlify.app/",
  },
  {
    title: "Food Ordering Website 🛍️",
    description:
      "FSbChaat is a full-stack food ordering web application where users can browse menus, manage carts, and place orders with customizable delivery details. It features authentication, reward points with free item redemption, real-time order handling, and persistent state management. It demonstrates efficient API integration and scalable application design.",
    tags: [
      "React.js",
      "TypeScript",
      "TailwindCSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "bcrypt",
      "Socket.io",
    ],
    github: "https://github.com/Rohiitkumaar/sbchaat-personal",
    live: "https://sbchaat-personal.vercel.app/",
  },
  {
    title: "Coshare 💬",
    description:
      "CoShare is a lightweight code-sharing platform that allows users to instantly create shareable links for code snippets without requiring login. It features syntax highlighting and supports both individual and public snippet views, delivering a fast and minimal user experience.",
    tags: [
      "TypeScript",
      "TailwindCSS",
      "Next.js",
      "PostgreSQL",
      "Prisma",
      "Git",
    ],
    github: "https://github.com/Rohiitkumaar/coshare",
    live: "https://coshhare.vercel.app/",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 60, scale: 0.9 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: i * 0.2,
      duration: 0.6,
      type: "spring" as const,
      stiffness: 80,
    },
  }),
};

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-28 relative overflow-hidden">
      {/* ambient glow — mirrors ContactSection */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-primary/8 blur-[100px]" />
      </div>

      <div className="container mx-auto px-6">
        {/* ── Heading — identical structure to ContactSection ── */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-accent/70 text-sm font-semibold tracking-[0.2em] uppercase mb-3">
            What I've built
          </p>
          <h2 className="text-4xl md:text-5xl font-bold">
            My <span className="text-gradient">Projects</span>
          </h2>
          <div className="mt-4 mx-auto h-px w-24 bg-gradient-to-r from-transparent via-accent to-transparent opacity-60" />
          <p className="text-muted-foreground mt-5 text-base sm:text-lg">
            Explore a small selection of creative and technical projects I've
            crafted.
          </p>
        </motion.div>

        {/* ── Cards grid ── */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              className="card-glow rounded-2xl p-7 flex flex-col group"
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.3 }}
              whileHover={{ y: -6 }}
            >
              {/* Title */}
              <h3 className="text-lg font-bold text-foreground mb-4 group-hover:text-primary transition-colors duration-300">
                {project.title}
              </h3>

              {/* Tags — styled like ContactSection's social icon containers */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-lg text-xs font-semibold tracking-wide"
                    style={{
                      background:
                        "color-mix(in srgb, hsl(var(--primary)) 10%, transparent)",
                      border:
                        "1px solid color-mix(in srgb, hsl(var(--primary)) 22%, transparent)",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Description */}
              <p className="text-muted-foreground text-sm leading-relaxed flex-1 mb-6">
                {project.description}
              </p>

              {/* Links — border-top matches ContactSection card divider feel */}
              <div className="flex items-center justify-between pt-5 border-t border-border">
                <motion.a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-foreground/60 hover:text-foreground transition-colors group/link"
                  whileHover={{ x: 3 }}
                >
                  <Github size={15} />
                  <span>GitHub</span>
                  <ArrowRight
                    size={13}
                    className="text-muted-foreground/30 group-hover/link:text-accent/60 group-hover/link:translate-x-0.5 transition-all"
                  />
                </motion.a>

                <motion.a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold
                             bg-primary text-primary-foreground hover:opacity-90
                             hover:shadow-lg hover:shadow-primary/25 active:scale-[0.98] transition-all duration-200"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <ExternalLink size={13} />
                  Live
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
