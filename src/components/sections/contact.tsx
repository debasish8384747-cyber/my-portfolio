import { motion } from "framer-motion";
import { Github, Mail, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { SectionHeader } from "./about";

function FloatingInput({ id, label, type = "text", value, onChange, textarea }: {
  id: string; label: string; type?: string; value: string;
  onChange: (v: string) => void; textarea?: boolean;
}) {
  const common = "peer w-full px-4 pt-5 pb-2 bg-secondary/40 border border-border rounded-xl text-foreground placeholder-transparent focus:border-brand-purple focus:outline-none focus:ring-2 focus:ring-brand-purple/20 transition-all";
  return (
    <div className="relative">
      {textarea ? (
        <textarea id={id} placeholder={label} value={value} onChange={(e) => onChange(e.target.value)} rows={5} className={common} required />
      ) : (
        <input id={id} type={type} placeholder={label} value={value} onChange={(e) => onChange(e.target.value)} className={common} required />
      )}
      <label htmlFor={id} className="absolute left-4 top-2 text-xs text-muted-foreground transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-xs peer-focus:text-brand-purple pointer-events-none">
        {label}
      </label>
    </div>
  );
}

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio contact from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:debasishbehera488@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section id="contact" className="relative py-28 px-6">
      <div className="absolute inset-0 mesh-bg opacity-50 pointer-events-none" />
      <div className="relative max-w-5xl mx-auto">
        <SectionHeader eyebrow="Contact" title="Let's build something" subtitle="Have a project in mind or just want to say hi? Drop a message." />

        <div className="mt-14 grid lg:grid-cols-5 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 glass rounded-3xl p-7 flex flex-col justify-between"
          >
            <div>
              <h3 className="font-display text-xl font-semibold">Let's connect</h3>
              <p className="text-sm text-muted-foreground mt-2">I'm always open to discussing new projects, ideas, or opportunities.</p>
            </div>
            <div className="mt-8 space-y-3">
              <a href="mailto:debasishbehera488@gmail.com" className="flex items-center gap-3 p-3 rounded-xl hover:bg-secondary/50 transition-colors group">
                <div className="w-10 h-10 rounded-lg bg-brand-purple/15 grid place-items-center text-brand-purple">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">Email</p>
                  <p className="text-sm font-medium truncate group-hover:text-brand-purple transition-colors">debasishbehera488@gmail.com</p>
                </div>
              </a>
              <a href="https://github.com/debasish90-d" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-3 rounded-xl hover:bg-secondary/50 transition-colors group">
                <div className="w-10 h-10 rounded-lg bg-brand-blue/15 grid place-items-center text-brand-blue">
                  <Github className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">GitHub</p>
                  <p className="text-sm font-medium truncate group-hover:text-brand-blue transition-colors">github.com/debasish90-d</p>
                </div>
              </a>
            </div>
          </motion.div>

          <motion.form
            onSubmit={submit}
            initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-3 glass rounded-3xl p-7 space-y-4"
          >
            <FloatingInput id="name" label="Your name" value={name} onChange={setName} />
            <FloatingInput id="email" label="Email address" type="email" value={email} onChange={setEmail} />
            <FloatingInput id="message" label="Your message" value={message} onChange={setMessage} textarea />
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl gradient-bg text-white font-medium hover:shadow-lg hover:shadow-brand-purple/40 hover:-translate-y-0.5 transition-all"
            >
              {sent ? "Message ready in your mail app" : "Send Message"}
              <Send className="w-4 h-4" />
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
