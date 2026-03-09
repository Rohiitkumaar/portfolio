import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const CodingPlatformSection = () => {
  return (
    <section id="coding" className="py-24">
      <div className="container mx-auto px-6 text-center">
        <motion.h2
          className="text-4xl md:text-5xl font-bold mb-12"
          initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          🥇 <span className="text-gradient">Coding Platform</span> 🧑‍💻
        </motion.h2>

        <motion.a
          href="https://leetcode.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex flex-col items-center gap-3 card-glow rounded-2xl p-8 hover:border-primary/50 transition-all"
          initial={{ opacity: 0, scale: 0.7, rotate: -5 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
          whileHover={{ y: -8, scale: 1.08, boxShadow: "0 0 40px hsl(230 80% 65% / 0.2)" }}
        >
          <motion.div
            className="w-16 h-16 rounded-xl bg-secondary flex items-center justify-center"
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          >
            <span className="text-3xl font-bold text-accent">&lt;/&gt;</span>
          </motion.div>
          <span className="text-lg font-semibold text-foreground flex items-center gap-2">
            LeetCode <ExternalLink size={16} className="text-muted-foreground" />
          </span>
        </motion.a>
      </div>
    </section>
  );
};

export default CodingPlatformSection;