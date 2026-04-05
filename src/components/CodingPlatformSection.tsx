import { motion } from "framer-motion";
import { ExternalLink, Trophy, Code2, Star, Zap } from "lucide-react";

const platforms = [
  {
    name: "LeetCode",
    href: "https://leetcode.com/",
    icon: "⚡",
    color: "hsl(38 92% 55%)", // leetcode orange
    badge: "Problem Solver",
    stats: [
      { label: "Problems", value: "200+" },
      { label: "Contest Rating", value: "1500+" },
      { label: "Streak", value: "30 days" },
    ],
    description: "Daily DSA grind — arrays to dynamic programming.",
  },
  {
    name: "GeeksforGeeks",
    href: "https://www.geeksforgeeks.org/",
    icon: "🟢",
    color: "hsl(142 71% 45%)",
    badge: "Institute Rank",
    stats: [
      { label: "Score", value: "800+" },
      { label: "Problems", value: "150+" },
      { label: "Rank", value: "Top 10%" },
    ],
    description: "CS fundamentals, interview prep & coding challenges.",
  },
  // {
  //   name: "HackerRank",
  //   href: "https://www.hackerrank.com/",
  //   icon: "⭐",
  //   color: "hsl(156 60% 40%)",
  //   badge: "5★ Problem Solving",
  //   stats: [
  //     { label: "Stars", value: "5 ⭐" },
  //     { label: "Badges", value: "8" },
  //     { label: "Certifications", value: "3" },
  //   ],
  //   description: "Certified in Problem Solving, SQL & JavaScript.",
  // },
  // {
  //   name: "Codeforces",
  //   href: "https://codeforces.com/",
  //   icon: "🔵",
  //   color: "hsl(217 91% 60%)",
  //   badge: "Competitive Coder",
  //   stats: [
  //     { label: "Rating", value: "900+" },
  //     { label: "Contests", value: "20+" },
  //     { label: "Solved", value: "100+" },
  //   ],
  //   description: "Competitive programming contests & algorithm practice.",
  // },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] },
  },
};

const CodingPlatformSection = () => {
  return (
    <section id="coding" className="py-28 relative overflow-hidden">
      {/* background accent glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 80% 50%, hsl(var(--accent)/0.07) 0%, transparent 70%)",
        }}
      />

      <div className="container mx-auto px-6">
        {/* ── Heading ── */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.65 }}
        >
          <p className="text-accent/70 text-sm font-semibold tracking-[0.2em] uppercase mb-3">
            Where I sharpen my skills
          </p>
          <h2 className="text-4xl md:text-5xl font-bold">
            <span className="text-gradient">Coding Platforms</span>
          </h2>
          <div className="mt-4 mx-auto h-px w-24 bg-gradient-to-r from-transparent via-accent to-transparent opacity-60" />
        </motion.div>

        {/* ── Cards Grid ── */}
        <motion.div
          className="flex justify-center items-center gap-5 max-w-6xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.15 }}
        >
          {platforms.map((platform) => (
            <motion.a
              key={platform.name}
              href={platform.href}
              target="_blank"
              rel="noopener noreferrer"
              variants={cardVariants}
              whileHover={{ y: -6, scale: 1.02 }}
              className="card-glow rounded-2xl p-6 flex flex-col gap-5
                         border border-foreground/8 hover:border-accent/30
                         transition-colors duration-300 group"
              style={{
                "--platform-color": platform.color,
              }}
            >
              {/* Top row: icon + external link */}
              <div className="flex items-start justify-between">
                <motion.div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl
                             bg-secondary/60 border border-foreground/10
                             group-hover:border-[var(--platform-color)] transition-colors duration-300"
                  animate={{ rotate: [0, 4, -4, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: 5,
                    ease: "easeInOut",
                  }}
                >
                  {platform.icon}
                </motion.div>
                <ExternalLink
                  size={15}
                  className="text-muted-foreground/40 group-hover:text-accent transition-colors duration-200 mt-1"
                />
              </div>

              {/* Name + badge */}
              <div>
                <h3 className="text-base font-bold text-foreground leading-tight">
                  {platform.name}
                </h3>
                <span
                  className="inline-block mt-1.5 text-[11px] font-semibold px-2.5 py-0.5 rounded-full"
                  style={{
                    background: `color-mix(in srgb, ${platform.color} 15%, transparent)`,
                    color: platform.color,
                    border: `1px solid color-mix(in srgb, ${platform.color} 35%, transparent)`,
                  }}
                >
                  {platform.badge}
                </span>
              </div>

              {/* Description */}
              <p className="text-xs text-foreground/55 leading-relaxed flex-1">
                {platform.description}
              </p>

              {/* Stats row */}
              <div className="grid grid-cols-3 gap-1.5 pt-1 border-t border-foreground/8">
                {platform.stats.map((stat) => (
                  <div key={stat.label} className="text-center">
                    <p
                      className="text-sm font-bold"
                      style={{ color: platform.color }}
                    >
                      {stat.value}
                    </p>
                    <p className="text-[10px] text-foreground/45 leading-tight mt-0.5">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </motion.a>
          ))}
        </motion.div>

        {/* ── Bottom CTA ── */}
        <motion.p
          className="text-center text-sm text-foreground/45 mt-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{ delay: 0.4 }}
        >
          🏆 Consistently solving problems to stay competition-ready
        </motion.p>
      </div>
    </section>
  );
};

export default CodingPlatformSection;
