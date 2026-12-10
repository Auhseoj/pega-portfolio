import { Link } from 'react-router-dom';
import ProjectCard from '../components/ProjectCard';
import { projectsData } from '../data/projectsData';

export default function Projects() {
  return (
    <div className="space-y-14 sm:space-y-16">
      <section aria-labelledby="projects-heading" className="max-w-2xl">
        <span className="inline-flex items-center rounded-full bg-[#EFECE6] px-4 py-1.5 text-xs font-medium tracking-wide text-[#27272A]">
          Selected Work
        </span>
        <h1
          id="projects-heading"
          className="mt-5 text-3xl font-semibold tracking-tight text-[#18181B] sm:text-4xl"
        >
          Websites &amp; Frontend Projects
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#52525B]">
          A focused showcase of websites I have designed and built, emphasizing clean layouts,
          responsive breakpoints, and accessible markup.
        </p>
      </section>

      <section aria-label="Project list">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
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

      <section
        aria-labelledby="projects-cta-heading"
        className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#E4E4E7] bg-[#FFFFFF] p-6 sm:flex-row sm:items-center sm:p-8"
      >
        <div>
          <h2
            id="projects-cta-heading"
            className="text-lg font-semibold tracking-tight text-[#18181B]"
          >
            Interested in working together?
          </h2>
          <p className="mt-1 text-sm text-[#52525B]">
            Feel free to reach out for collaborations, internships, or frontend inquiries.
          </p>
        </div>

        <Link
          to="/contact"
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#18181B] px-5 py-2.5 text-sm font-medium text-[#FFFFFF] transition-colors hover:bg-[#3F3F46] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
        >
          <span>Contact Me</span>
          <span aria-hidden="true">→</span>
        </Link>
      </section>
    </div>
  );
}
