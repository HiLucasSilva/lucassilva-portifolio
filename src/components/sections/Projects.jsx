import { ArrowUpRight } from "lucide-react";
import { RevealOnScroll } from "../RevealOnScroll";
import { SectionTitle } from "../SectionTitle";
import { featured, projects } from "../../data";

const Stack = ({ items }) => (
  <p className="font-mono text-xs text-accent-soft/90 flex flex-wrap gap-x-3 gap-y-1">
    {items.map((t) => <span key={t}>{t}</span>)}
  </p>
);

const Mock = () => (
  <div className="rounded-lg border border-line bg-ink p-3 grid grid-cols-[1.2fr_1fr] gap-3 h-full min-h-56" aria-hidden="true">
    <div className="rounded bg-white/[0.04] p-3 space-y-2">
      {[80, 95, 60, 90, 70, 85, 50].map((w, i) => <div key={i} className="h-1.5 rounded bg-white/15" style={{ width: `${w}%` }} />)}
    </div>
    <div className="flex flex-col gap-2 justify-end">
      <div className="self-end rounded-lg bg-accent/30 px-3 py-2 text-[10px] text-white">Qual a primeira questão?</div>
      <div className="rounded-lg bg-white/[0.06] px-3 py-2 space-y-1.5">
        <div className="h-1.5 w-full rounded bg-white/20" /><div className="h-1.5 w-4/5 rounded bg-white/20" /><div className="h-1.5 w-3/5 rounded bg-white/20" />
      </div>
    </div>
  </div>
);

export const Projects = () => (
  <section id="projects" className="py-24">
    <div className="max-w-5xl mx-auto px-5">
      <RevealOnScroll>
        <SectionTitle n="02" label="projetos" title="O que estou construindo" />
      </RevealOnScroll>

      <RevealOnScroll>
        <article className="rounded-2xl border border-line bg-panel p-6 md:p-8 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-xs text-mint mb-4">
              <span className="size-1.5 rounded-full bg-mint" /> {featured.status}
            </p>
            <h3 className="text-3xl font-bold mb-3">{featured.title}</h3>
            <p className="text-gray-400 leading-relaxed mb-5">{featured.desc}</p>
            <Stack items={featured.stack} />
          </div>
          {featured.video ? (
            <video src={featured.video} autoPlay loop muted playsInline className="rounded-lg border border-line w-full" />
          ) : (
            <Mock />
          )}
        </article>
      </RevealOnScroll>

      <div className="grid md:grid-cols-2 gap-4 mt-4">
        {projects.map((p, i) => (
          <RevealOnScroll key={p.title} delay={(i % 2) * 70}>
            <article className="card-link h-full rounded-xl border border-line p-6 flex flex-col">
              <h3 className="text-xl font-bold mb-2">{p.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">{p.desc}</p>
              <div className="mt-auto flex items-end justify-between gap-4">
                <Stack items={p.stack} />
                {p.links.map(([label, href]) => (
                  <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="shrink-0 inline-flex items-center gap-1 text-sm text-accent-soft hover:text-white transition-colors">
                    {label} <ArrowUpRight size={14} />
                  </a>
                ))}
              </div>
            </article>
          </RevealOnScroll>
        ))}
      </div>
    </div>
  </section>
);
