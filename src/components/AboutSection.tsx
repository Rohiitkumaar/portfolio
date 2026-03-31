import { motion } from "framer-motion";
import aboutImg from "@/assets/about-illustration.jpg";

const skills = [
  "HTML5", "CSS3", "JavaScript", "TypeScript", "Java",
  "React.js", "Redux", "TailwindCSS", "Node.js", "Express.js",
  "MongoDB", "REST APIs", "Git", "GitHub", "AWS", "CI/CD", "Socket.io", "PostgreSQL"
];

const specializations = [
  "Full Stack Web Development",
  "Data Structure & Algorithms",
  "Object Oriented Programming",
  "Database Management",
  "Operating Systems",
  "Computer Networks",
  "Software Engineering",
  "Cloud Computing",
  "CI/CD",
  "AWS",
  "Competitive Programming",
  "Problem Solving",
  "System Design", 
  "Web Development"
];

const AboutSection = () => {
  return (
    <section id="about" className="py-24">
      <div className="container mx-auto px-6">
        <motion.h2
          className="text-4xl md:text-5xl font-bold text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          🚀 <span className="text-foreground">About</span> 🦄
        </motion.h2>

        <div className="max-w-4xl mx-auto space-y-8">
          <motion.p
            className="text-base sm:text-lg leading-relaxed text-foreground/90"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ delay: 0.2 }}
          >
            I am a{" "} <span className="text-accent font-semibold">
              Full-stack developer (MERN & NextJs)
            </span> with expertise in {" "}<span className="text-accent font-semibold">JavaScript, React.js, Node.js, Next.js, TypeScript, and Tailwind CSS  </span> . I specialize in building dynamic and scalable web applications and have hands-on experience with both frontend and backend technologies, including MongoDB, PostgreSQL, and Prisma ORM for efficient database management. I am passionate about continuous learning and staying updated with the latest industry trends. With strong problem-solving skills and a focus on delivering high-quality solutions.
          </motion.p>

          <motion.div
            className="flex flex-wrap gap-3 justify-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ delay: 0.3 }}
          >
            {skills.map((skill) => (
              <span
                key={skill}
                className="tech-badge px-4 py-2 rounded-full text-sm font-medium text-foreground/80 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 cursor-default"
              >
                {skill}
              </span>
            ))}
          </motion.div>

          <motion.div
            className="card-glow rounded-xl p-6 sm:p-8 mt-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ delay: 0.4 }}
          >
            <h3 className="text-xl font-bold mb-2 text-accent">
              ✨ Rohit Kumar
            </h3>
            <div className="space-y-2 text-foreground/80 text-sm sm:text-base">
              <p><span className="font-semibold text-accent">Currently:</span> Final Year Engineering Student</p>
              <p><span className="font-semibold text-accent">Branch:</span> Masters in Computer Application (Software Engineering)</p>
              <p><span className="font-semibold text-accent">University:</span> J.C. Bose University of Technology & Science</p>
              <p><span className="font-semibold text-accent">Graduation Year:</span> 2027</p>
              <p><span className="font-semibold text-accent">Address:</span> Sector 6, Faridabad, Haryana, India</p>
            </div>
          </motion.div>

          <motion.div
            className="mt-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ delay: 0.5 }}
          >
            <h3 className="text-xl font-bold mb-4 text-accent">
              🎓 As a student of computer science, I specialize in:
            </h3>
            <ul className="grid sm:grid-cols-2 gap-2">
              {specializations.map((item) => (
                <li key={item} className="text-foreground/70">– {item}</li>
              ))}
            </ul>
          </motion.div>

          <p className="text-base sm:text-lg text-foreground/80">
            🤝 So, let's connect and share a few laughs while we navigate the tech world together!
          </p>
          <p className="text-base sm:text-lg text-foreground/80">
            ➡️ I am looking for opportunities in the fields of web development and software development.
          </p>
        </div>

        <motion.div
          className="mt-16 max-w-4xl mx-auto rounded-2xl overflow-hidden"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <img src={aboutImg} alt="Astronaut illustration" className="w-full" loading="lazy" />
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;