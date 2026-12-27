import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, ExternalLink, Github, Info } from "lucide-react";
import { getProjectBySlug, projects } from "@/data/projects";
import { ProjectVisual } from "@/components/projects/ProjectVisual";
import { Footer } from "@/components/footer/Footer";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return {
    title: `${project.title} — ${project.subtitle}`,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIdx = projects.findIndex((p) => p.slug === slug);
  const nextProject = projects[(currentIdx + 1) % projects.length];

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#101114]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between px-5 py-4 sm:px-8">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#A5B6C8] transition-colors hover:text-[#62E6FF]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Portfolio
          </Link>
          <Link
            href="/"
            className="font-display text-lg font-semibold tracking-[-0.04em] text-[#F4F6F8]"
          >
            SK<span className="text-[#62E6FF]">.</span>
          </Link>
        </div>
      </header>

      <main id="main-content" className="min-h-screen bg-[#101114] pb-24 pt-14 sm:pt-20">
        <article className="mx-auto max-w-[1280px] px-5 sm:px-8">
          {/* Header */}
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.2em]">
            <span className="text-[#62E6FF]">
              Project {project.index} / {project.category}
            </span>
            <span className="border border-white/15 bg-[#17191E] px-3 py-1 text-[#A5B6C8]">
              {project.status}
            </span>
          </div>

          <h1 className="font-display text-4xl font-medium tracking-[-0.04em] text-[#F4F6F8] sm:text-6xl">
            {project.title}
          </h1>
          <p className="mt-3 font-display text-xl text-[#A5B6C8] sm:text-2xl">
            {project.subtitle}
          </p>

          <p className="mt-6 max-w-3xl text-base leading-[1.75] text-[#929BA8] sm:text-lg">
            {project.summary}
          </p>

          {/* Actions & Links */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            {project.repositoryUrl && (
              <a
                href={project.repositoryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#62E6FF] px-5 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#0B0D10] hover:bg-[#82EEFF]"
              >
                <Github className="h-4 w-4" />
                View Repository
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-white/15 px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F4F6F8] hover:border-[#62E6FF]"
              >
                <ExternalLink className="h-4 w-4" />
                Live Demo
              </a>
            )}
            {!project.repositoryUrl && !project.demoUrl && (
              <div className="inline-flex items-center gap-2.5 border border-white/[0.1] bg-[#17191E] px-4 py-2.5 font-mono text-[11px] text-[#929BA8]">
                <Info className="h-3.5 w-3.5 text-[#62E6FF]" />
                {project.repositoryNote ??
                  "Repository and live demo links editable in src/data/projects.ts."}
              </div>
            )}
          </div>

          {/* Schematic Visual */}
          <div className="mt-12">
            <ProjectVisual theme={project.visualTheme} className="aspect-[16/9] w-full" />
            <p className="mt-3 font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#929BA8]">
              Architectural system diagram representing verified project pipeline — actual screenshots can be added in public/images/projects/.
            </p>
          </div>

          {/* Highlights bar */}
          <div className="mt-10 grid grid-cols-3 gap-px border border-white/[0.09] bg-white/[0.09]">
            {project.highlights.map((h) => (
              <div key={h.label} className="bg-[#17191E] p-5 sm:p-7">
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#929BA8]">
                  {h.label}
                </div>
                <div className="mt-1.5 font-display text-xl font-medium text-[#F4F6F8] sm:text-2xl">
                  {h.value}
                </div>
              </div>
            ))}
          </div>

          {/* Problem / Solution / Contribution */}
          <div className="mt-14 grid gap-8 lg:grid-cols-3">
            <section className="border-t border-white/[0.12] pt-6">
              <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#62E6FF]">
                01 / Problem Statement
              </h2>
              <p className="mt-4 text-sm leading-[1.75] text-[#A5B6C8]">
                {project.problemStatement}
              </p>
            </section>
            <section className="border-t border-white/[0.12] pt-6">
              <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#62E6FF]">
                02 / Solution Architecture
              </h2>
              <p className="mt-4 text-sm leading-[1.75] text-[#A5B6C8]">
                {project.solution}
              </p>
            </section>
            <section className="border-t border-white/[0.12] pt-6">
              <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#62E6FF]">
                03 / Contribution
              </h2>
              <p className="mt-4 text-sm leading-[1.75] text-[#A5B6C8]">
                {project.contribution}
              </p>
            </section>
          </div>

          {/* Features & Tech Stack */}
          <div className="mt-14 grid gap-8 lg:grid-cols-12">
            <section className="border border-white/[0.09] bg-[#17191E] p-7 sm:p-9 lg:col-span-7">
              <h2 className="font-display text-2xl font-medium text-[#F4F6F8]">
                Verified Features & Scope
              </h2>
              <p className="mt-2 text-sm text-[#929BA8]">{project.statusNote}</p>

              <ul className="mt-6 space-y-3">
                {project.implementedScope.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#F4F6F8]">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#62E6FF]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {project.conceptualScope && project.conceptualScope.length > 0 && (
                <div className="mt-7 border-t border-white/[0.08] pt-6">
                  <h3 className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#A5B6C8]">
                    Conceptual / Design Boundary
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-[#929BA8]">
                    {project.conceptualScope.map((c) => (
                      <li key={c}>• {c}</li>
                    ))}
                  </ul>
                </div>
              )}
            </section>

            <section className="border border-white/[0.09] bg-[#17191E] p-7 sm:p-9 lg:col-span-5">
              <h2 className="font-display text-2xl font-medium text-[#F4F6F8]">
                Technology Stack
              </h2>
              <div className="mt-6 flex flex-wrap gap-2.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="border border-white/[0.12] bg-[#101114] px-3.5 py-2 font-mono text-xs text-[#F4F6F8]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>
          </div>

          {/* Next Project Navigation */}
          <div className="mt-16 border-t border-white/[0.1] pt-10">
            <Link
              href={`/projects/${nextProject.slug}`}
              className="group flex flex-wrap items-center justify-between gap-4 border border-white/[0.09] bg-[#17191E] p-7 transition-colors hover:border-[#62E6FF]/50"
            >
              <div>
                <div className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#929BA8]">
                  Next Case Study · {nextProject.index}
                </div>
                <div className="mt-1 font-display text-2xl font-medium text-[#F4F6F8] group-hover:text-[#62E6FF] sm:text-3xl">
                  {nextProject.title} — {nextProject.subtitle}
                </div>
              </div>
              <ArrowRight className="h-6 w-6 text-[#62E6FF] transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
