import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download, ExternalLink, Github, Linkedin, Mail } from "lucide-react";
import { FadeIn } from "@/components/site/fade-in";
import { Navbar } from "@/components/site/navbar";
import { ProjectCard } from "@/components/site/project-card";
import { SectionHeading } from "@/components/site/section-heading";
import {
  contactLinks,
  experienceTimeline,
  featuredProjects,
  heroMetrics,
  portfolioProfile,
  siteSections,
  skillGroups,
  strengths,
} from "@/lib/portfolio-data";

export default function HomePage() {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: portfolioProfile.name,
    url: portfolioProfile.siteUrl,
    jobTitle: portfolioProfile.role,
    email: portfolioProfile.email,
    sameAs: [portfolioProfile.githubUrl, portfolioProfile.linkedinUrl],
  };

  return (
    <>
      <Navbar sections={siteSections} />
      <main>
        <section className="section-anchor relative overflow-hidden pt-28 sm:pt-32" id="top">
          <div className="container-shell pb-16">
            <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
              <FadeIn className="space-y-8">
                <div className="inline-flex items-center gap-3 rounded-full border border-sky-400/20 bg-sky-400/10 px-4 py-2 text-sm font-medium text-sky-200">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  Available for junior roles and freelance projects
                </div>

                <div className="space-y-5">
                  <p className="font-mono text-sm uppercase tracking-[0.3em] text-slate-400">
                    {portfolioProfile.brand}
                  </p>
                  <h1 className="max-w-3xl font-display text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-7xl">
                    I build modern web products that feel clear, fast, and ready for real users.
                  </h1>
                  <p className="max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                    {portfolioProfile.intro}
                  </p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <Link
                    href="#projects"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-sky-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-300"
                  >
                    View Projects
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href={portfolioProfile.resumeUrl}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                    target={portfolioProfile.resumeUrl.startsWith("http") ? "_blank" : undefined}
                  >
                    Download Resume
                    <Download className="h-4 w-4" />
                  </Link>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  {heroMetrics.map((metric, index) => (
                    <FadeIn
                      className="surface-card rounded-3xl p-5"
                      delay={0.1 + index * 0.08}
                      key={metric.label}
                    >
                      <p className="font-mono text-xs uppercase tracking-[0.24em] text-slate-500">
                        {metric.label}
                      </p>
                      <p className="mt-3 text-2xl font-semibold text-white">{metric.value}</p>
                      <p className="mt-2 text-sm leading-6 text-slate-400">{metric.detail}</p>
                    </FadeIn>
                  ))}
                </div>
              </FadeIn>

              <FadeIn className="relative" delay={0.15}>
                <div className="absolute -inset-6 rounded-[36px] bg-gradient-to-br from-sky-400/20 via-transparent to-emerald-300/10 blur-3xl" />
                <div className="surface-card relative overflow-hidden p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-mono text-xs uppercase tracking-[0.28em] text-slate-500">
                        Developer Snapshot
                      </p>
                      <h2 className="mt-3 font-display text-2xl font-semibold text-white">
                        {portfolioProfile.name}
                      </h2>
                      <p className="mt-2 text-sm leading-7 text-slate-300">{portfolioProfile.role}</p>
                    </div>
                    <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
                      Based in the Philippines
                    </div>
                  </div>

                  <div className="mt-6 overflow-hidden rounded-[24px] border border-white/10 bg-slate-950/70">
                    <Image
                      src="/MD.png"
                      alt="MarkDev brand image"
                      width={1200}
                      height={1200}
                      className="aspect-square w-full object-cover"
                      priority
                    />
                  </div>

                  <div className="mt-6 space-y-4">
                    <div className="surface-card rounded-2xl p-4">
                      <p className="text-sm font-semibold text-white">What I focus on</p>
                      <ul className="mt-3 space-y-3 text-sm leading-6 text-slate-300">
                        {strengths.map((item) => (
                          <li className="flex gap-3" key={item}>
                            <span className="mt-2 h-1.5 w-1.5 rounded-full bg-sky-300" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <Link
                        href={portfolioProfile.githubUrl}
                        target="_blank"
                        className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 transition hover:bg-white/10"
                      >
                        <Github className="h-4 w-4" />
                        GitHub
                      </Link>
                      <Link
                        href={portfolioProfile.linkedinUrl}
                        target="_blank"
                        className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 transition hover:bg-white/10"
                      >
                        <Linkedin className="h-4 w-4" />
                        LinkedIn
                      </Link>
                      <Link
                        href={`mailto:${portfolioProfile.email}`}
                        className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 transition hover:bg-white/10"
                      >
                        <Mail className="h-4 w-4" />
                        Email
                      </Link>
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        <section className="section-anchor section-spacing" id="about">
          <div className="container-shell">
            <SectionHeading
              eyebrow="About"
              title="A practical developer with a strong eye for clarity and usability."
              description="I care about the parts of development that shape first impressions: clean structure, thoughtful interactions, responsive layouts, and products that make sense quickly."
            />

            <div className="mt-12 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
              <FadeIn className="surface-card p-7 sm:p-8">
                <p className="text-base leading-8 text-slate-300">
                  {portfolioProfile.about}
                </p>
              </FadeIn>
              <FadeIn className="grid gap-6 sm:grid-cols-2" delay={0.08}>
                <div className="surface-card p-6">
                  <p className="font-mono text-xs uppercase tracking-[0.24em] text-slate-500">
                    Strengths
                  </p>
                  <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-300">
                    {portfolioProfile.strengthSummary.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="surface-card p-6">
                  <p className="font-mono text-xs uppercase tracking-[0.24em] text-slate-500">
                    Enjoy building
                  </p>
                  <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-300">
                    {portfolioProfile.buildsEnjoyed.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        <section className="section-anchor section-spacing" id="projects">
          <div className="container-shell">
            <SectionHeading
              eyebrow="Featured Projects"
              title="Selected work that shows how I think through UI, functionality, and delivery."
              description="Each card below is editable in one data file, so you can swap projects, links, and copy without touching the layout."
            />

            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              {featuredProjects.map((project, index) => (
                <ProjectCard key={project.title} project={project} priority={index < 2} />
              ))}
            </div>
          </div>
        </section>

        <section className="section-anchor section-spacing" id="skills">
          <div className="container-shell">
            <SectionHeading
              eyebrow="Skills"
              title="A focused stack built around modern front-end delivery and practical full-stack work."
              description="Grouped for quick scanning, without turning the page into a noisy icon wall."
            />

            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {skillGroups.map((group, index) => (
                <FadeIn className="surface-card p-6 sm:p-7" delay={0.05 * index} key={group.title}>
                  <p className="font-display text-xl font-semibold text-white">{group.title}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-400">{group.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-200"
                        key={item}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        <section className="section-anchor section-spacing" id="journey">
          <div className="container-shell">
            <SectionHeading
              eyebrow="Journey"
              title="A credible path from learning foundations to shipping portfolio-ready products."
              description="Keep this section honest and concise. It works best when it shows momentum, consistency, and the type of work you are moving toward."
            />

            <div className="mt-12 space-y-5">
              {experienceTimeline.map((item, index) => (
                <FadeIn className="surface-card p-6 sm:p-7" delay={0.05 * index} key={item.period}>
                  <div className="grid gap-5 md:grid-cols-[160px_1fr]">
                    <div>
                      <p className="font-mono text-xs uppercase tracking-[0.24em] text-slate-500">
                        {item.period}
                      </p>
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-semibold text-white">{item.title}</h3>
                      <p className="mt-3 text-base leading-7 text-slate-300">{item.description}</p>
                      <p className="mt-3 text-sm leading-6 text-slate-400">{item.notes}</p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        <section className="section-anchor section-spacing" id="contact">
          <div className="container-shell">
            <FadeIn className="surface-card relative overflow-hidden p-8 sm:p-10 lg:p-12">
              <div className="absolute inset-0 bg-gradient-to-r from-sky-400/10 via-transparent to-emerald-300/10" />
              <div className="relative grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.24em] text-slate-500">
                    Contact
                  </p>
                  <h2 className="mt-4 max-w-2xl font-display text-3xl font-semibold text-white sm:text-4xl">
                    Let&apos;s build something thoughtful, useful, and easy to trust.
                  </h2>
                  <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300">
                    I&apos;m open to junior developer opportunities, freelance projects, and collaborative work where clean UI and practical product thinking matter.
                  </p>
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <Link
                      href={`mailto:${portfolioProfile.email}`}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-sky-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-300"
                    >
                      Contact Me
                      <Mail className="h-4 w-4" />
                    </Link>
                    <Link
                      href={portfolioProfile.resumeUrl}
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                      target={portfolioProfile.resumeUrl.startsWith("http") ? "_blank" : undefined}
                    >
                      Resume
                      <Download className="h-4 w-4" />
                    </Link>
                  </div>
                </div>

                <div className="grid gap-3">
                  {contactLinks.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      className="surface-card flex items-center justify-between rounded-2xl px-5 py-4 text-sm text-slate-200 transition hover:bg-white/10"
                    >
                      <div>
                        <p className="font-medium text-white">{item.label}</p>
                        <p className="mt-1 text-slate-400">{item.value}</p>
                      </div>
                      {item.icon === "github" && <Github className="h-4 w-4 text-slate-400" />}
                      {item.icon === "linkedin" && <Linkedin className="h-4 w-4 text-slate-400" />}
                      {item.icon === "mail" && <Mail className="h-4 w-4 text-slate-400" />}
                      {item.icon === "external" && <ExternalLink className="h-4 w-4 text-slate-400" />}
                    </Link>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 py-8">
        <div className="container-shell flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-lg font-semibold text-white">{portfolioProfile.brand}</p>
            <p className="mt-1 text-sm text-slate-400">Front-end / full-stack developer portfolio.</p>
          </div>
          <div className="flex items-center gap-5 text-sm text-slate-400">
            <Link href={portfolioProfile.githubUrl} target="_blank" className="transition hover:text-white">
              GitHub
            </Link>
            <Link href={portfolioProfile.linkedinUrl} target="_blank" className="transition hover:text-white">
              LinkedIn
            </Link>
            <Link href={`mailto:${portfolioProfile.email}`} className="transition hover:text-white">
              Email
            </Link>
          </div>
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} {portfolioProfile.brand}. All rights reserved.
          </p>
        </div>
      </footer>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
    </>
  );
}
