import { motion } from "framer-motion";
import aboutImg from "@/assets/about-illustration.jpg";

const skills = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "TypeScript",
  "Java",
  "React.js",
  "Next.js",
  "Redux",
  "TailwindCSS",
  "Node.js",
  "Express.js",
  "MongoDB",
  "PostgreSQL",
  "Prisma ORM",
  "REST APIs",
  "Socket.io",
  "Git",
  "GitHub",
];

const specializations = [
  { icon: "🌐", label: "Full Stack Web Development" },
  { icon: "🧮", label: "Data Structure & Algorithms" },
  { icon: "🧱", label: "Object Oriented Programming" },
  { icon: "🗄️", label: "Database Management" },
  { icon: "💻", label: "Operating Systems" },
  { icon: "🔗", label: "Computer Networks" },
  { icon: "⚙️", label: "Software Engineering" },
  { icon: "🧩", label: "Problem Solving" },
  { icon: "🏗️", label: "System Design" },
  { icon: "📐", label: "Web Development" },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

const chipVariants = {
  hidden: { opacity: 0, scale: 0.8, y: 10 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.35, ease: "easeOut" },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay, ease: "easeOut" },
  }),
};

const AboutSection = () => {
  return (
    <section id="about" className="py-28 relative overflow-hidden">
      {/* subtle radial glow behind section */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 0%, hsl(var(--accent)/0.08) 0%, transparent 70%)",
        }}
      />

      <div className="container mx-auto px-6">
        {/* ── Heading ── */}
        <motion.div
          className="text-center mb-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.3 }}
          custom={0}
          variants={fadeUp}
        >
          <p className="text-accent/70 text-sm font-semibold tracking-[0.2em] uppercase mb-3">
            Get to know me
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            About <span className="text-accent">Me</span>
          </h2>
          <div className="mt-4 mx-auto h-px w-24 bg-gradient-to-r from-transparent via-accent to-transparent opacity-60" />
        </motion.div>

        <div className="max-w-5xl mx-auto space-y-14">
          {/* ── Bio ── */}
          <motion.p
            className="text-base sm:text-lg leading-relaxed text-foreground/80 text-center max-w-3xl mx-auto"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.3 }}
            custom={0.1}
            variants={fadeUp}
          >
            I'm a{" "}
            <span className="text-accent font-semibold">
              Full-stack developer (MERN &amp; Next.js)
            </span>{" "}
            with expertise in{" "}
            <span className="text-accent font-semibold">
              JavaScript, React.js, Node.js, Next.js, TypeScript, and Tailwind
              CSS
            </span>
            . I build dynamic, scalable web applications with a solid grip on
            both frontend and backend — including MongoDB, PostgreSQL, and
            Prisma ORM. Passionate about continuous learning and delivering
            high-quality solutions.
          </motion.p>

          {/* ── Skill Chips ── */}
          <motion.div
            className="flex flex-wrap gap-2.5 justify-center"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.2 }}
          >
            {skills.map((skill) => (
              <motion.span
                key={skill}
                variants={chipVariants}
                whileHover={{ scale: 1.08, y: -2 }}
                className="tech-badge px-4 py-1.5 rounded-full text-sm font-medium
                           text-foreground/75 border border-accent/20
                           hover:bg-accent hover:text-background hover:border-accent
                           transition-colors duration-200 cursor-default select-none"
              >
                {skill}
              </motion.span>
            ))}
          </motion.div>

          {/* ── Info Card ── */}
          <motion.div
            className="card-glow rounded-2xl p-7 sm:p-9 grid sm:grid-cols-2 gap-y-5 gap-x-10
                       border border-accent/10"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.3 }}
            custom={0.2}
            variants={fadeUp}
          >
            {/* left col */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-accent flex items-center gap-2">
                ✨ Rohit Kumar
              </h3>
              <InfoRow label="Status" value="Final Year Engineering Student" />
              <InfoRow label="Branch" value="MCA (Software Engineering)" />
            </div>
            {/* right col */}
            <div className="space-y-4 sm:pt-10">
              <InfoRow
                label="University"
                value="J.C. Bose University of Technology & Science"
              />
              <InfoRow label="Graduating" value="2027" />
              <InfoRow
                label="Location"
                value="Sector 6, Faridabad, Haryana, India"
              />
            </div>
          </motion.div>

          {/* ── Specializations ── */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.2 }}
            custom={0.1}
            variants={fadeUp}
          >
            <h3 className="text-lg font-bold text-accent mb-6 flex items-center gap-2">
              🎓 CS Specializations
            </h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {specializations.map((item, i) => (
                <motion.div
                  key={item.label}
                  className="flex items-center gap-3 rounded-xl px-4 py-3
                             border border-foreground/8 hover:border-accent/40
                             hover:bg-accent/5 transition-colors duration-200 group"
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false, amount: 0.3 }}
                  transition={{ delay: i * 0.05, duration: 0.35 }}
                >
                  <span className="text-xl leading-none">{item.icon}</span>
                  <span className="text-sm text-foreground/70 group-hover:text-foreground/90 transition-colors">
                    {item.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* ── CTA lines ── */}
          <motion.div
            className="space-y-3 pt-2"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.3 }}
            custom={0.2}
            variants={fadeUp}
          >
            <p className="text-base sm:text-lg text-foreground/70">
              🤝 Let's connect and navigate the tech world together!
            </p>
            <p className="text-base sm:text-lg text-foreground/70">
              ➡️ Open to opportunities in{" "}
              <span className="text-accent font-medium">web development</span>{" "}
              &amp;{" "}
              <span className="text-accent font-medium">
                software development
              </span>
              .
            </p>
          </motion.div>
        </div>

      </div>
    </section>
  );
};

/* ── tiny helper ── */
const InfoRow = ({ label, value }) => (
  <div>
    <span className="text-xs font-semibold text-accent/70 uppercase tracking-widest block mb-0.5">
      {label}
    </span>
    <span className="text-sm text-foreground/80">{value}</span>
  </div>
);

export default AboutSection;
