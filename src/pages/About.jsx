import { useState } from 'react';
import { Link } from 'react-router-dom';

// [EDIT: Save your photo as public/images/profile.png or remove image block if not using a photo]
const PROFILE_IMAGE_PATH = '/images/profile.png';

const SKILL_CATEGORIES = [
  {
    category: 'Frontend',
    description: 'Core languages and frameworks I use to build responsive user interfaces.',
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'React Router', 'Tailwind CSS'],
  },
  {
    category: 'UI/UX & Accessibility',
    description: 'Design principles and standards that keep interfaces clear and inclusive.',
    skills: [
      'Responsive Design',
      'Semantic HTML',
      'WCAG 2.1 Basics',
      'Typography & Layout',
      'Component Architecture',
      'Keyboard Navigation',
    ],
  },
  {
    category: 'Tools & Deployment',
    description: 'Workflow, version control, and hosting tools for shipping production apps.',
    skills: ['Vite', 'Git & GitHub', 'Vercel', 'Render', 'VS Code', 'Chrome DevTools', 'npm'],
  },
];

export default function About() {
  const [photoError, setPhotoError] = useState(false);

  return (
    <div className="space-y-16 sm:space-y-20">
      {/* Page Header */}
      <section aria-labelledby="about-heading" className="max-w-2xl">
        <span className="inline-flex items-center rounded-full bg-[#EFECE6] px-4 py-1.5 text-xs font-medium tracking-wide text-[#27272A]">
          About Me
        </span>
        <h1
          id="about-heading"
          className="mt-5 text-3xl font-semibold tracking-tight text-[#18181B] sm:text-4xl"
        >
          Designing clarity and function into every line of frontend code.
        </h1>
      </section>

      {/* 2-Column Profile & Background */}
      <section
        aria-labelledby="background-heading"
        className="grid grid-cols-1 items-start gap-10 md:grid-cols-12 lg:gap-12"
      >
        {/* Framed Profile Photo Container */}
        <div className="md:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-[#E4E4E7] bg-[#FFFFFF] p-3">
            <div className="aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#EFECE6]">
              {photoError ? (
                <div
                  role="img"
                  aria-label="Portrait placeholder for Joeshua M. Pega"
                  className="flex h-full w-full flex-col items-center justify-center px-6 text-center"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#18181B] text-xl font-semibold tracking-tight text-[#F9F8F6]">
                    JP
                  </div>
                  <p className="mt-4 text-sm font-medium text-[#18181B]">Profile Photo Placeholder</p>
                  <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-[#52525B]">
                    Save your portrait to{' '}
                    <code className="rounded bg-[#FFFFFF] px-1.5 py-0.5 text-[#27272A]">
                      public/images/profile.png
                    </code>
                  </p>
                </div>
              ) : (
                <img
                  src={PROFILE_IMAGE_PATH}
                  alt="Portrait of Joeshua M. Pega, BSIT student and frontend web developer"
                  onError={() => setPhotoError(true)}
                  className="h-full w-full object-cover"
                />
              )}
            </div>

            <div className="mt-3 flex items-center justify-between px-1 py-1 text-xs text-[#52525B]">
              <span className="font-medium text-[#18181B]">Joeshua M. Pega</span>
              <span>BSIT · Gordon College</span>
            </div>
          </div>
        </div>

        {/* Background Story */}
        <div className="space-y-6 md:col-span-7">
          <div className="rounded-2xl border border-[#E4E4E7] bg-[#FFFFFF] p-6 sm:p-8">
            <h2
              id="background-heading"
              className="text-xl font-semibold tracking-tight text-[#18181B]"
            >
              Background &amp; Education
            </h2>

            <div className="mt-4 space-y-4 text-sm leading-relaxed text-[#52525B] sm:text-base">
              <p>
                I am a Bachelor of Science in Information Technology (BSIT) student at{' '}
                <strong className="font-medium text-[#18181B]">Gordon College</strong>, building a
                strong foundation in modern frontend engineering, UI/UX principles, and accessible
                web design.
              </p>

              <p>
                Through coursework and group or independent projects, I focus on translating ideas into
                clean, responsive React applications backed by structured layouts, reusable
                components, and maintainable CSS.
              </p>

              <p className="rounded-xl border border-dashed border-[#D4D4D8] bg-[#F9F8F6] p-4 text-sm text-[#27272A]">
                Born on August 22, 2006 my Zodiac Sign is Leo. My hobbies are playing Strategy/War games 
                like Modded Total War and 5v5's like Valorant and Mobile Legends, my focused sport is Badminton.
                Right now my career goal is to of course finish collegeto be able to get into a company that would 
                help me improve my skills to of course aslo earn good money so that i would be able to travel outside
                the Country and go to many different places whenever i'm able to. 

              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3 border-t border-[#E4E4E7] pt-6">
              <Link
                to="/projects"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#18181B] px-5 py-2.5 text-sm font-medium text-[#FFFFFF] transition-colors hover:bg-[#3F3F46] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
              >
                <span>View My Projects</span>
                <span aria-hidden="true">→</span>
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center rounded-full border border-[#E4E4E7] bg-[#FFFFFF] px-5 py-2.5 text-sm font-medium text-[#18181B] transition-colors hover:bg-[#EFECE6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
              >
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categorized Skills Grid */}
      <section aria-labelledby="skills-heading" className="border-t border-[#E4E4E7] pt-14">
        <div className="max-w-xl">
          <p className="text-xs font-medium tracking-widest text-[#52525B] uppercase">
            Capabilities
          </p>
          <h2
            id="skills-heading"
            className="mt-2 text-2xl font-semibold tracking-tight text-[#18181B] sm:text-3xl"
          >
            Skills &amp; Toolkit
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {SKILL_CATEGORIES.map((group) => (
            <article
              key={group.category}
              className="flex flex-col rounded-2xl border border-[#E4E4E7] bg-[#FFFFFF] p-6"
            >
              <h3 className="text-lg font-semibold tracking-tight text-[#18181B]">
                {group.category}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#52525B]">{group.description}</p>

              <ul className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full bg-[#EFECE6] px-3 py-1 text-xs font-medium text-[#27272A]"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
