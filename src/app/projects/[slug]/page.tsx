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
      <header className="sticky top-0 z-40 border-b border-[#E8E5DF]/[0.08] bg-[#111315]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between px-5 py-4 sm:px-8">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#9AA5AD] transition-colors hover:text-[#B6A58A]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Portfolio
          </Link>
          <Link
            href="/"
            className="font-display text-lg font-semibold tracking-[-0.04em] text-[#E8E5DF]"
          >
            SK<span className="text-[#B6A58A]">.</span>
          </Link>
        </div>
      </header>

      <main id="main-content" className="min-h-screen bg-[#111315] pb-24 pt-14 sm:pt-20">
        <article className="mx-auto max-w-[1280px] px-5 sm:px-8">
          {/* Header */}
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.2em]">
            <span className="text-[#B6A58A]">
              Project {project.index} / {project.category}
            </span>
            <span className="border border-[#E8E5DF]/15 bg-[#181B1D] px-3 py-1 text-[#9AA5AD]">
              {project.status}
            </span>
          </div>

          <h1 className="font-display text-4xl font-medium tracking-[-0.04em] text-[#E8E5DF] sm:text-6xl">
            {project.title}
          </h1>
          <p className="mt-3 font-display text-xl text-[#9AA5AD] sm:text-2xl">
            {project.subtitle}
          </p>

          <p className="mt-6 max-w-3xl text-base leading-[1.75] text-[#87939B] sm:text-lg">
            {project.summary}
          </p>

          {/* Actions & Links */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            {project.repositoryUrl && (
              <a
                href={project.repositoryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#B6A58A] px-5 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#111315] hover:bg-[#CAB99F]"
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
                className="inline-flex items-center gap-2 border border-[#E8E5DF]/15 px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#E8E5DF] hover:border-[#B6A58A]"
              >
                <ExternalLink className="h-4 w-4" />
                Live Demo
              </a>
            )}
            {!project.repositoryUrl && !project.demoUrl && (
              <div className="inline-flex items-center gap-2.5 border border-[#E8E5DF]/[0.1] bg-[#181B1D] px-4 py-2.5 font-mono text-[11px] text-[#87939B]">
                <Info className="h-3.5 w-3.5 text-[#B6A58A]" />
                {project.repositoryNote ??
                  "Repository and live demo links editable in src/data/projects.ts."}
              </div>
            )}
          </div>

          {/* Schematic Visual */}
          <div className="mt-12">
            <ProjectVisual theme={project.visualTheme} className="aspect-[16/9] w-full" />
            <p className="mt-3 font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#87939B]">
              Architectural system diagram representing verified project pipeline — actual screenshots can be added in public/images/projects/.
            </p>
          </div>

          {/* Highlights bar */}
          <div className="mt-10 grid grid-cols-3 gap-px border border-[#E8E5DF]/[0.09] bg-[#E8E5DF]/[0.09]">
            {project.highlights.map((h) => (
              <div key={h.label} className="bg-[#181B1D] p-5 sm:p-7">
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#87939B]">
                  {h.label}
                </div>
                <div className="mt-1.5 font-display text-xl font-medium text-[#E8E5DF] sm:text-2xl">
                  {h.value}
                </div>
              </div>
            ))}
          </div>

          {/* Problem / Solution / Contribution */}
          <div className="mt-14 grid gap-8 lg:grid-cols-3">
            <section className="border-t border-[#E8E5DF]/[0.12] pt-6">
              <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B6A58A]">
                01 / Problem Statement
              </h2>
              <p className="mt-4 text-sm leading-[1.75] text-[#9AA5AD]">
                {project.problemStatement}
              </p>
            </section>
            <section className="border-t border-[#E8E5DF]/[0.12] pt-6">
              <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B6A58A]">
                02 / Solution Architecture
              </h2>
              <p className="mt-4 text-sm leading-[1.75] text-[#9AA5AD]">
                {project.solution}
              </p>
            </section>
            <section className="border-t border-[#E8E5DF]/[0.12] pt-6">
              <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B6A58A]">
                03 / Contribution
              </h2>
              <p className="mt-4 text-sm leading-[1.75] text-[#9AA5AD]">
                {project.contribution}
              </p>
            </section>
          </div>

          {/* Features & Tech Stack */}
          <div className="mt-14 grid gap-8 lg:grid-cols-12">
            <section className="border border-[#E8E5DF]/[0.09] bg-[#181B1D] p-7 sm:p-9 lg:col-span-7">
              <h2 className="font-display text-2xl font-medium text-[#E8E5DF]">
                Verified Features & Scope
              </h2>
              <p className="mt-2 text-sm text-[#87939B]">{project.statusNote}</p>

              <ul className="mt-6 space-y-3">
                {project.implementedScope.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#E8E5DF]">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B6A58A]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {project.conceptualScope && project.conceptualScope.length > 0 && (
                <div className="mt-7 border-t border-[#E8E5DF]/[0.08] pt-6">
                  <h3 className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#9AA5AD]">
                    Conceptual / Design Boundary
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-[#87939B]">
                    {project.conceptualScope.map((c) => (
                      <li key={c}>• {c}</li>
                    ))}
                  </ul>
                </div>
              )}
            </section>

            <section className="border border-[#E8E5DF]/[0.09] bg-[#181B1D] p-7 sm:p-9 lg:col-span-5">
              <h2 className="font-display text-2xl font-medium text-[#E8E5DF]">
                Technology Stack
              </h2>
              <div className="mt-6 flex flex-wrap gap-2.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="border border-[#E8E5DF]/[0.12] bg-[#111315] px-3.5 py-2 font-mono text-xs text-[#E8E5DF]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>
          </div>

          {/* Next Project Navigation */}
          <div className="mt-16 border-t border-[#E8E5DF]/[0.1] pt-10">
            <Link
              href={`/projects/${nextProject.slug}`}
              className="group flex flex-wrap items-center justify-between gap-4 border border-[#E8E5DF]/[0.09] bg-[#181B1D] p-7 transition-colors hover:border-[#B6A58A]/50"
            >
              <div>
                <div className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#87939B]">
                  Next Case Study · {nextProject.index}
                </div>
                <div className="mt-1 font-display text-2xl font-medium text-[#E8E5DF] group-hover:text-[#B6A58A] sm:text-3xl">
                  {nextProject.title} — {nextProject.subtitle}
                </div>
              </div>
              <ArrowRight className="h-6 w-6 text-[#B6A58A] transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
