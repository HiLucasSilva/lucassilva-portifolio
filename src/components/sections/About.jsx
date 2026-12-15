import { RevealOnScroll } from "../RevealOnScroll";
import { SectionTitle } from "../SectionTitle";
import { skills } from "../../data";

const pillars = [
  ["Proativo", "Começo pelo problema, não pela ferramenta. Estudo front-end, back-end, dados e IA por conta própria e coloco em prática em projetos reais."],
  ["Analítico", "Formação em Sistemas de Informação e gosto de decidir com dados: Power BI, modelagem e interfaces que deixam a informação clara."],
  ["Inovador", "Estou construindo o PDFMindIA, um assistente de documentos com IA, com API própria em Python/FastAPI."],
];

export const About = () => (
  <section id="about" className="py-24">
    <div className="max-w-5xl mx-auto px-5">
      <RevealOnScroll>
        <SectionTitle n="01" label="sobre" title="Quem está por trás do código" />
      </RevealOnScroll>

      <div className="grid md:grid-cols-3 gap-4">
        {pillars.map(([title, text], i) => (
          <RevealOnScroll key={title} delay={i * 70}>
            <div className="h-full rounded-xl border border-line bg-panel p-6">
              <h3 className="font-mono text-accent-soft mb-3">{title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{text}</p>
            </div>
          </RevealOnScroll>
        ))}
      </div>

      <RevealOnScroll className="mt-12">
        <div className="grid md:grid-cols-3 gap-8">
          {Object.entries(skills).map(([group, items]) => (
            <div key={group}>
              <h3 className="text-sm text-gray-500 mb-3">{group}</h3>
              <p className="font-mono text-sm text-gray-200 flex flex-wrap gap-x-4 gap-y-2">{items.map((t) => <span key={t} className="whitespace-nowrap">{t}</span>)}</p>
            </div>
          ))}
        </div>
      </RevealOnScroll>

      <RevealOnScroll className="mt-12">
        <div className="grid md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-line p-6">
            <h3 className="text-sm text-gray-500 mb-3">Formação</h3>
            <p className="font-semibold">Sistemas de Informação</p>
            <p className="text-gray-400 text-sm">Rede Doctum · 2021–2025</p>
            <p className="text-gray-400 text-sm mt-3">Cursos: HTML, CSS, JavaScript, React, Python, Power BI e Figma.</p>
            <p className="font-semibold mt-3">Pós-graduação em IA e Automação</p>
            <p className="text-gray-400 text-sm">Rocketseat · Em andamento</p>
          </div>
          <div className="rounded-xl border border-line p-6">
            <h3 className="text-sm text-gray-500 mb-3">Experiência</h3>
            <p className="font-semibold">Auxiliar Administrativo</p>
            <p className="text-gray-400 text-sm">Colégio privado · 2021 – atual</p>
          </div>
        </div>
      </RevealOnScroll>
    </div>
  </section>
);
