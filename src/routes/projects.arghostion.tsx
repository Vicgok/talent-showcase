import { createFileRoute, Link } from "@tanstack/react-router";
import { arghostion } from "@/lib/projects";
import { Reveal } from "@/components/Reveal";
import { absoluteUrl, breadcrumb, pageMetadata, PERSON_JSONLD } from "@/lib/seo";

export const Route = createFileRoute("/projects/arghostion")({
  component: ArghostionPage,
  head: () => ({
    ...pageMetadata({
      title: "Arghostion — Motion Designer Portfolio Case Study | Vigneshwaraa K",
      description: arghostion.description,
      path: arghostion.path,
    }),
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(breadcrumb("Arghostion", arghostion.path)) },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: "Arghostion — Motion Designer Portfolio Case Study",
          url: absoluteUrl(arghostion.path),
          description: arghostion.description,
          author: { "@type": "Person", name: PERSON_JSONLD.name, url: PERSON_JSONLD.url },
          isBasedOn: arghostion.url,
        }),
      },
    ],
  }),
});

const principles = [
  {
    number: "01",
    title: "Type as the hero",
    description: "Oversized PORTFOLIO lettering creates an immediate editorial identity.",
  },
  {
    number: "02",
    title: "Controlled visual chaos",
    description: "Sketch-like lines, colorful accents and a portrait introduce the creator's personality.",
  },
  {
    number: "03",
    title: "Work within reach",
    description: "Prominent Work, About and Contact navigation makes exploration straightforward.",
  },
] as const;

function ArghostionPage() {
  return (
    <>
      <section className="border-b border-foreground/15">
        <div className="project-wrap">
          <Link to="/" className="project-link">← Back to portfolio</Link>
          <p className="mt-8 font-label tracking-widest text-accent">SELECTED WORK / 002</p>
          <p className="project-eyebrow mt-6">Creative portfolio / Website development</p>
          <h1 className="mt-4 font-display text-[clamp(54px,9vw,132px)] leading-[0.95] tracking-tight">
            Arghostion<em className="text-accent">.</em>
          </h1>
          <p className="mt-5 font-display text-2xl italic md:text-4xl">A portfolio designed to move.</p>
          <p className="project-lede max-w-3xl">{arghostion.description}</p>
          <dl className="mt-10 grid gap-5 border-y border-foreground/20 py-6 md:grid-cols-3">
            {[
              ["Project", "Motion designer portfolio"],
              ["My role", "Website development"],
              ["Focus", "Responsive, visual-first UX"],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="project-eyebrow">{label}</dt>
                <dd className="mt-2 font-display text-xl">{value}</dd>
              </div>
            ))}
          </dl>
          <figure className="mt-10 min-w-0 bg-[#10192e] p-3 sm:p-7 md:p-10">
            <div className="overflow-hidden border border-white/30 bg-paper shadow-xl shadow-black/30">
              <div className="flex h-8 items-center gap-1.5 bg-[#e9e5de] px-3" aria-hidden="true">
                <i className="h-2 w-2 rounded-full bg-[#c8c0b8]" />
                <i className="h-2 w-2 rounded-full bg-[#c8c0b8]" />
                <i className="h-2 w-2 rounded-full bg-[#c8c0b8]" />
                <span className="ml-3 font-mono text-[10px] text-[#5d5953]">arghostion.com</span>
              </div>
              <img
                src={arghostion.previewImage}
                alt="Arghostion motion portfolio homepage featuring a large title, portrait and colorful sketch graphics"
                width={600}
                height={412}
                className="block h-auto w-full"
              />
            </div>
            <figcaption className="mt-4 font-mono text-xs text-paper/75">
              Static preview of the published website.
            </figcaption>
          </figure>
          <div className="project-buttons">
            <a href={arghostion.url} target="_blank" rel="noopener noreferrer" className="project-button project-button-primary">
              View live website <span aria-hidden="true">↗</span>
            </a>
            <Link to="/" className="project-button">Back to portfolio</Link>
          </div>
        </div>
      </section>

      <section className="border-b border-foreground/15">
        <div className="project-wrap">
          <p className="font-label tracking-widest text-accent">01 / THE BRIEF</p>
          <Reveal>
            <h2 className="mt-6 max-w-4xl font-display text-4xl leading-tight md:text-6xl">
              Make the work <em className="text-accent">impossible to miss.</em>
            </h2>
            <p className="project-lede max-w-3xl">
              A motion designer's portfolio should make an immediate visual impression without hiding
              the work. The website introduces a distinctive creative identity, then guides visitors
              toward projects, the artist's story and contact information.
            </p>
          </Reveal>
        </div>
      </section>
      <section className="project-dark border-b border-paper/15">
        <div className="project-wrap">
          <p className="font-label tracking-widest text-accent">02 / VISUAL DIRECTION</p>
          <Reveal>
            <h2 className="mt-6 font-display text-4xl leading-tight md:text-6xl">
              Structured design. <em className="text-accent">Playful detail.</em>
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {principles.map((item) => (
              <Reveal key={item.number}>
                <article className="h-full border border-paper/25 p-6">
                  <span className="project-eyebrow text-accent">{item.number}</span>
                  <h3 className="mt-4 font-display text-2xl leading-tight md:text-3xl">{item.title}</h3>
                  <p className="mt-4 font-mono text-sm leading-7 text-paper/75">{item.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="border-b border-foreground/15">
        <div className="project-wrap">
          <p className="font-label tracking-widest text-accent">03 / EXPERIENCE</p>
          <Reveal>
            <h2 className="mt-6 max-w-4xl font-display text-4xl leading-tight md:text-6xl">
              The interface has <em className="text-accent">personality.</em>
            </h2>
            <p className="project-lede max-w-3xl">
              The supplied homepage capture shows an oversized introduction, direct project links,
              and visible Motion On and Replay Sketch controls. The portfolio preview is a static
              screenshot and does not reproduce the website's interactive behavior.
            </p>
            <div className="mt-9 grid gap-5 sm:grid-cols-2">
              <div className="border-t border-foreground/20 pt-5">
                <h3 className="font-display text-2xl">Responsive presentation</h3>
                <p className="project-lede">A clear visual hierarchy intended to adapt across desktop and mobile screens.</p>
              </div>
              <div className="border-t border-foreground/20 pt-5">
                <h3 className="font-display text-2xl">Visual storytelling</h3>
                <p className="project-lede">A distinct composition combining editorial typography and playful illustration.</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
      <section className="project-wrap text-center">
        <p className="project-eyebrow">Explore the finished work</p>
        <h2 className="mt-5 font-display text-4xl leading-tight md:text-6xl">
          Designed to <em className="text-accent">stand out.</em>
        </h2>
        <div className="project-buttons justify-center">
          <a href={arghostion.url} target="_blank" rel="noopener noreferrer" className="project-button project-button-primary">
            Visit Arghostion <span aria-hidden="true">↗</span>
          </a>
          <Link to="/" className="project-button">Explore more projects</Link>
        </div>
      </section>
    </>
  );
}
