import { useState } from "react";
import emailjs from "emailjs-com";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import { RevealOnScroll } from "../RevealOnScroll";
import { SectionTitle } from "../SectionTitle";
import { EMAIL, WHATSAPP } from "../../data";

const field = "w-full rounded-lg bg-ink border border-line px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-accent transition-colors";

export const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle");
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("sending");
    emailjs
      .sendForm(import.meta.env.VITE_SERVICE_ID, import.meta.env.VITE_TEMPLATE_ID, e.target, import.meta.env.VITE_PUBLIC_KEY)
      .then(() => { setStatus("ok"); setForm({ name: "", email: "", message: "" }); })
      .catch(() => setStatus("error"));
  };

  return (
    <section id="contact" className="py-24">
      <div className="max-w-5xl mx-auto px-5">
        <RevealOnScroll>
          <SectionTitle n="03" label="contato" title="Vamos conversar?" />
        </RevealOnScroll>

        <div className="grid md:grid-cols-2 gap-10">
          <RevealOnScroll>
            <p className="text-gray-400 mb-6 max-w-sm">
              Tem um projeto, uma vaga ou só quer trocar ideia sobre tecnologia? A forma mais rápida é pelo WhatsApp.
            </p>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn btn-primary mb-8">
              <MessageCircle size={18} /> Chamar no WhatsApp
            </a>
            <ul className="space-y-4 text-sm">
              <li className="flex items-center gap-3 text-gray-300"><Mail size={18} className="text-accent-soft" /> {EMAIL}</li>
              <li className="flex items-center gap-3 text-gray-300"><MapPin size={18} className="text-accent-soft" /> Cataguases, MG</li>
            </ul>
          </RevealOnScroll>

          <RevealOnScroll delay={80}>
            <form onSubmit={handleSubmit} className="rounded-xl border border-line bg-panel p-6 space-y-4">
              <input className={field} type="text" name="name" required placeholder="Seu nome" aria-label="Nome" value={form.name} onChange={set("name")} />
              <input className={field} type="email" name="email" required placeholder="seu@email.com" aria-label="E-mail" value={form.email} onChange={set("email")} />
              <textarea className={field} name="message" required rows={5} placeholder="Sua mensagem" aria-label="Mensagem" value={form.message} onChange={set("message")} />
              <button type="submit" disabled={status === "sending"} className="btn btn-ghost w-full disabled:opacity-60">
                {status === "sending" ? "Enviando…" : "Enviar mensagem"}
              </button>
              <p role="status" className="text-sm min-h-5">
                {status === "ok" && <span className="text-mint">Mensagem enviada! Responderei em breve.</span>}
                {status === "error" && <span className="text-red-400">Não consegui enviar. Tente o WhatsApp ou o e-mail.</span>}
              </p>
            </form>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
};
