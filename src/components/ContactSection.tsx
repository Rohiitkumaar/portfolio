import { Mail, Github, Linkedin } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import emailjs from "emailjs-com";
import { toast } from "sonner";

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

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
        }
      );
  };

  return (
    <section id="contact" className="py-24">
      <div className="container mx-auto px-6">
        <motion.h2
          className="text-4xl md:text-5xl font-bold text-center mb-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          🌐 <span className="text-gradient">Contact</span> 🦄
        </motion.h2>

        {/* Social links */}
        <div className="flex justify-center gap-4 sm:gap-6 flex-wrap mb-16">
          {[
            {
              href: "https://mail.google.com/mail/?view=cm&fs=1&to=rohitkumarverma289@gmail.com",
              icon: Mail,
              label: " E-mail   ",
              color: "text-destructive",
            },
            {
              href: "https://github.com/Rohiitkumaar",
              icon: Github,
              label: "GitHub",
              color: "text-foreground",
            },
            {
              href: "https://linkedin.com/in/rohit-kumar-14299b253",
              icon: Linkedin,
              label: "LinkedIn",
              color: "text-primary",
            },
          ].map((item, i) => (
            <motion.a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="card-glow rounded-xl p-6 flex flex-col items-center gap-3 hover:border-primary/50 transition-all"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ delay: 0.2 + i * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <item.icon className={item.color} size={32} />
              <span className="text-sm text-muted-foreground">
                {item.label}
              </span>
            </motion.a>
          ))}
        </div>

        {/* Contact Form */}
        <motion.form
          onSubmit={handleSubmit}
          className="max-w-3xl mx-auto card-glow rounded-2xl p-8 md:p-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-2xl font-bold text-center text-foreground mb-8">
            Get in Touch
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Name
              </label>
              <input
                required
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter your name"
                className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Email
              </label>
              <input
                required
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
          <div className="mb-6">
            <label className="block text-sm font-medium text-foreground mb-2">
              Phone Number
            </label>
            <input
              required
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="Enter your phone number"
              className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div className="mb-8">
            <label className="block text-sm font-medium text-foreground mb-2">
              Message
            </label>
            <textarea
              required
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Write your message here"
              rows={5}
              className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
            />
          </div>
          <motion.button
            type="submit"
            className="w-full py-3 rounded-lg bg-primary text-primary-foreground font-semibold text-lg hover:opacity-90 transition-opacity"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Send Message
          </motion.button>
        </motion.form>
      </div>
    </section>
  );
};

export default ContactSection;