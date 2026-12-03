import { Link } from "@tanstack/react-router";
import { Reveal } from "./Reveal";
import { arghostion } from "@/lib/projects";

export function ArghostionFeature() {
  return (
    <section id="selected-projects" className="border-b border-foreground/15" aria-labelledby="arghostion-title">
      <div className="project-wrap">
        <p className="font-label text-sm tracking-widest text-accent">03 / SELECTED WORK</p>
        <Reveal>
          <h2 id="arghostion-title" className="mt-6 max-w-5xl font-display text-4xl leading-tight md:text-6xl">
            Built to work. <em className="text-accent">Designed to stand out.</em>
          </h2>
          <p className="mt-6 max-w-3xl font-mono text-sm leading-7 text-foreground/70 md:text-base">
            Beyond product engineering, I build distinctive websites for creative professionals.
            Arghostion is a portfolio experience for a motion designer.
          </p>
        </Reveal>
        <article className="mt-10 grid min-w-0 overflow-hidden border border-foreground/20 bg-paper-deep lg:grid-cols-[1.17fr_0.83fr]">
          <Reveal className="min-w-0">
            <figure className="flex h-full min-w-0 flex-col justify-center bg-[#10192e] p-3 sm:p-6 lg:p-8">
              <div className="overflow-hidden border border-white/30 bg-paper shadow-2xl shadow-black/30">
                <div className="flex h-8 items-center gap-1.5 bg-[#e9e5de] px-3" aria-hidden="true">
                  <span className="h-2 w-2 rounded-full bg-[#c8c0b8]" />
                  <span className="h-2 w-2 rounded-full bg-[#c8c0b8]" />
                  <span className="h-2 w-2 rounded-full bg-[#c8c0b8]" />
                  <span className="ml-3 truncate font-mono text-[10px] text-[#5d5953]">arghostion.com</span>
                </div>
                <img
                  src={arghostion.previewImage}
                  width={600}
                  height={412}
                  loading="lazy"
                  decoding="async"
                  alt="Arghostion homepage with a large PORTFOLIO heading, designer portrait and colorful sketch-like lines"
                  className="block h-auto w-full"
                />
              </div>
              <figcaption className="mt-4 flex items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.12em] text-paper/75">
                <span>Motion designer / Portfolio</span>
                <span className="text-accent">Live website</span>
              </figcaption>
            </figure>
          </Reveal>
          <Reveal className="min-w-0" delay={100}>
            <div className="flex h-full min-w-0 flex-col justify-center p-6 sm:p-9 lg:p-12">
              <p className="project-eyebrow">Creative web development / 002</p>
              <h3 className="mt-5 font-display text-4xl leading-tight sm:text-5xl lg:text-6xl">
                Arghostion<em className="text-accent">.</em>
              </h3>
              <p className="mt-4 font-display text-2xl italic leading-snug">A portfolio designed to move.</p>
              <p className="mt-6 max-w-lg font-mono text-sm leading-7 text-foreground/75">
                A responsive portfolio website for a motion designer, pairing bold editorial typography,
                playful sketch details, and project-first discovery.
              </p>
              <div className="mt-6 flex flex-wrap gap-2" aria-label="Project focus areas">
                {arghostion.focus.map((tag) => (
                  <span key={tag} className="border border-foreground/25 px-2.5 py-1.5 font-mono text-xs">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="project-buttons">
                <Link to={arghostion.path} className="project-button project-button-primary">
                  View case study <span aria-hidden="true">↗</span>
                </Link>
                <a href={arghostion.url} target="_blank" rel="noopener noreferrer" className="project-button">
                  Live website <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </Reveal>
        </article>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <div className="border-t border-foreground/20 pt-5">
            <p className="project-eyebrow">Design direction</p>
            <p className="mt-2 font-mono text-sm leading-7 text-foreground/75">
              Editorial typography, colorful hand-drawn accents and a distinctive creative identity.
            </p>
          </div>
          <div className="border-t border-foreground/20 pt-5">
            <p className="project-eyebrow">Experience focus</p>
            <p className="mt-2 font-mono text-sm leading-7 text-foreground/75">
              Project discovery and clear navigation presented across desktop and mobile.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
