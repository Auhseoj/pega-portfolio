import { Link } from 'react-router-dom';
import ProjectCard from '../components/ProjectCard';
import { projectsData } from '../data/projectsData';

export default function Home() {
  return (
    <div className="space-y-20 sm:space-y-24">
      {/* Minimalist Hero Section */}
      <section aria-labelledby="hero-heading" className="pt-4 sm:pt-8">
        <span className="inline-flex items-center rounded-full bg-[#EFECE6] px-4 py-1.5 text-xs font-medium tracking-wide text-[#27272A]">
          Frontend Web Developer
        </span>

        <h1
          id="hero-heading"
          className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight text-[#18181B] sm:text-5xl sm:leading-[1.12]"
        >
          Joeshua M. Pega — crafting clean, responsive, and accessible web interfaces.
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#52525B] sm:text-lg">
          I&apos;m a BS Information Technology student at Gordon College focused on building
          thoughtful frontend experiences with React, Tailwind CSS, and modern web standards. I
          care deeply about visual clarity, semantic structure, and interfaces that feel effortless
          on every screen.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-4">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 rounded-full bg-[#18181B] px-6 py-3 text-sm font-medium text-[#FFFFFF] transition-colors hover:bg-[#3F3F46] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
          >
            <span>Explore Projects</span>
            <span aria-hidden="true">→</span>
          </Link>

          <Link
            to="/contact"
            className="inline-flex items-center rounded-full border border-[#E4E4E7] bg-[#FFFFFF] px-6 py-3 text-sm font-medium text-[#18181B] transition-colors hover:bg-[#EFECE6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
          >
            Contact Me
          </Link>
        </div>
      </section>

      {/* Selected Work Preview */}
      <section
        aria-labelledby="selected-work-heading"
        className="border-t border-[#E4E4E7] pt-14 sm:pt-16"
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-widest text-[#52525B] uppercase">
              Selected Work
            </p>
            <h2
              id="selected-work-heading"
              className="mt-2 text-2xl font-semibold tracking-tight text-[#18181B] sm:text-3xl"
            >
              Featured Websites
            </h2>
          </div>

          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 self-start text-sm font-medium text-[#18181B] underline decoration-[#D4D4D8] underline-offset-4 transition-colors hover:decoration-[#18181B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 sm:self-auto"
          >
            <span>View all projects</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
          {projectsData.map((project) => (
            <ProjectCard
              key={project.id}
              title={project.title}
              description={project.description}
              image={project.image}
              alt={project.alt}
              tags={project.tags}
              liveUrl={project.liveUrl}
              repoUrl={project.repoUrl}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
