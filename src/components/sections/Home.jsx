import { ArrowDown, MessageCircle } from "lucide-react";
import { WHATSAPP } from "../../data";

export const Home = () => (
  <section id="home" className="relative min-h-svh flex items-center pt-16 overflow-hidden">
    <div className="hero-glow" aria-hidden="true" />
    <div className="relative max-w-5xl mx-auto px-5 w-full">
      <p className="rise font-mono text-sm text-accent-soft mb-6" style={{ "--d": "0ms" }}>
        Proativo <span className="text-gray-600">•</span> Analítico <span className="text-gray-600">•</span> Inovador
      </p>

      <h1 className="rise text-5xl md:text-7xl font-bold leading-[1.05] max-w-3xl" style={{ "--d": "80ms" }}>
        Eu construo produtos digitais que transformam{" "}
        <span className="text-accent-soft">dados em decisões.</span>
      </h1>

      <p className="rise text-gray-400 text-lg max-w-xl mt-6" style={{ "--d": "180ms" }}>
        Sou Lucas, desenvolvedor de Cataguases (MG). Atuo no desenvolvimento front-end com React, JavaScript, TypeScript, HTML e CSS, enquanto amplio meus conhecimentos em back-end, integração de APIs e inteligência artificial aplicada.
      </p>

      <div className="rise flex flex-wrap gap-3 mt-10" style={{ "--d": "300ms" }}>
        <a href="#projects" className="btn btn-primary">
          Ver projetos <ArrowDown size={16} />
        </a>
        <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
          <MessageCircle size={16} /> Chamar no WhatsApp
        </a>
      </div>
    </div>
  </section>
);
