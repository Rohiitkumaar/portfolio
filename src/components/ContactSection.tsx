import { Mail, Github, Linkedin, Send, MapPin, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import emailjs from "emailjs-com";
import { toast } from "sonner";

const socialLinks = [
  {
    href: "https://mail.google.com/mail/?view=cm&fs=1&to=rohitkumarverma289@gmail.com",
    icon: Mail,
    label: "E-mail",
    handle: "rohitkumarverma289@gmail.com",
    color: "hsl(var(--destructive))",
  },
  {
    href: "https://github.com/Rohiitkumaar",
    icon: Github,
    label: "GitHub",
    handle: "github.com/Rohiitkumaar",
    color: "hsl(var(--foreground))",
  },
  {
    href: "https://linkedin.com/in/rohit-kumar-14299b253",
    icon: Linkedin,
    label: "LinkedIn",
    handle: "in/rohit-kumar-14299b253",
    color: "hsl(var(--primary))",
  },
];

const inputClass =
  "w-full rounded-xl border border-border bg-secondary/40 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/60 focus:border-primary/50 transition-all duration-200";

const ContactSection = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [sending, setSending] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSending(true);
    emailjs
      .send(
        "service_h2q8fam",
        "template_m45wfj6",
        {
          name: form.name,
          email: form.email,
          phone: form.phone,
          message: form.message,
        },
        "RxkGfWYYqVztUJ4Hg",
      )
      .then(
        () => {
          toast.success("Message sent successfully!");
          setForm({ name: "", email: "", phone: "", message: "" });
        },
        (error) => {
          console.error(error);
          toast.error("Failed to send message.");
        },
      )
      .finally(() => setSending(false));
  };

  return (
    <section id="contact" className="py-28 relative overflow-hidden">
      {/* ambient glow */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-primary/8 blur-[100px]" />
      </div>

      <div className="container mx-auto px-6">
        {/* ── Heading ── */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-accent/70 text-sm font-semibold tracking-[0.2em] uppercase mb-3">
            Let's work together
          </p>
          <h2 className="text-4xl md:text-5xl font-bold">
            Get in <span className="text-gradient">Touch</span>
          </h2>
          <div className="mt-4 mx-auto h-px w-24 bg-gradient-to-r from-transparent via-accent to-transparent opacity-60" />
        </motion.div>

        <div className="max-w-5xl mx-auto grid lg:grid-cols-5 gap-8 items-start">
          {/* ── LEFT: Info panel ── */}
          <motion.div
            className="lg:col-span-2 space-y-6"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            <div className="card-glow rounded-2xl p-7 space-y-2">
              <h3 className="text-lg font-bold text-foreground">
                Say Hello 👋
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Open to full-time roles, freelance projects, and collaborations.
                Drop a message and I'll get back to you within 24 hours.
              </p>
            </div>

            {/* Social cards */}
            <div className="space-y-3">
              {socialLinks.map((item, i) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 card-glow rounded-xl px-5 py-4
                             hover:border-primary/40 group transition-colors duration-200"
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false, amount: 0.3 }}
                  transition={{ delay: 0.2 + i * 0.08 }}
                  whileHover={{ x: 4 }}
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                    style={{
                      background: `color-mix(in srgb, ${item.color} 12%, transparent)`,
                      border: `1px solid color-mix(in srgb, ${item.color} 25%, transparent)`,
                    }}
                  >
                    <item.icon size={18} style={{ color: item.color }} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-accent/70 uppercase tracking-widest">
                      {item.label}
                    </p>
                    <p className="text-sm text-foreground/70 truncate group-hover:text-foreground/90 transition-colors">
                      {item.handle}
                    </p>
                  </div>
                  <ArrowRight
                    size={14}
                    className="ml-auto text-muted-foreground/30 group-hover:text-accent/60
                               group-hover:translate-x-0.5 transition-all shrink-0"
                  />
                </motion.a>
              ))}
            </div>

          </motion.div>

          {/* ── RIGHT: Form ── */}
          <motion.form
            onSubmit={handleSubmit}
            className="lg:col-span-3 card-glow rounded-2xl p-7 sm:p-9 space-y-5"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.55, delay: 0.15 }}
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Name">
                <input
                  required
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className={inputClass}
                />
              </Field>
              <Field label="Email">
                <input
                  required
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  className={inputClass}
                />
              </Field>
            </div>

            <Field label="Phone Number">
              <input
                required
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="+91 XXXXX XXXXX"
                className={inputClass}
              />
            </Field>

            <Field label="Message">
              <textarea
                required
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about your project or opportunity..."
                rows={5}
                className={`${inputClass} resize-none`}
              />
            </Field>

            <motion.button
              type="submit"
              disabled={sending}
              className="w-full flex items-center justify-center gap-2.5 py-3.5 rounded-xl
                         bg-primary text-primary-foreground font-semibold text-sm
                         hover:opacity-90 hover:shadow-lg hover:shadow-primary/25
                         disabled:opacity-60 disabled:cursor-not-allowed
                         active:scale-[0.98] transition-all duration-200"
              whileHover={{ scale: sending ? 1 : 1.01 }}
              whileTap={{ scale: 0.98 }}
            >
              <Send size={15} className={sending ? "animate-pulse" : ""} />
              {sending ? "Sending…" : "Send Message"}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

/* tiny label wrapper */
const Field = ({ label, children }) => (
  <div className="space-y-1.5">
    <label className="block text-xs font-semibold text-accent/70 uppercase tracking-widest">
      {label}
    </label>
    {children}
  </div>
);

export default ContactSection;
