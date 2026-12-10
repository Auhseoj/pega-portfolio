import { useState } from 'react';
import { isConfiguredUrl } from '../data/contactData';

export default function ProjectCard({
  title,
  description,
  image,
  alt,
  tags = [],
  liveUrl,
  repoUrl,
}) {
  const [failedSrc, setFailedSrc] = useState(null);
  const hasImageError = !image || failedSrc === image;

  const hasLiveUrl = isConfiguredUrl(liveUrl);
  const hasRepoUrl = isConfiguredUrl(repoUrl);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#E4E4E7] bg-[#FFFFFF] transition-all duration-300 hover:border-[#D4D4D8] hover:shadow-[0_12px_32px_-12px_rgba(24,24,27,0.08)]">
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#E4E4E7] bg-[#EFECE6]">
        {hasImageError ? (
          <div
            role="img"
            aria-label={alt || `${title} preview unavailable`}
            className="flex h-full w-full flex-col items-center justify-center px-6 text-center"
          >
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl border border-[#E4E4E7] bg-[#FFFFFF] text-[#52525B]">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
              >
                <rect width="18" height="14" x="3" y="5" rx="2" />
                <circle cx="8.5" cy="10.5" r="1.5" />
                <path d="m21 15-4.5-4.5a2 2 0 0 0-2.828 0L6 18" />
              </svg>
            </div>
            <p className="text-sm font-medium text-[#18181B]">Screenshot not found</p>
            <p className="mt-1 max-w-xs text-xs text-[#52525B]">
              Save your project image to <code className="rounded bg-[#FFFFFF] px-1.5 py-0.5 text-[#27272A]">public{image}</code>
            </p>
          </div>
        ) : (
          <img
            key={image}
            src={image}
            alt={alt}
            loading="lazy"
            onError={() => setFailedSrc(image)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
        )}
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="text-xl font-semibold tracking-tight text-[#18181B]">{title}</h3>
        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#52525B]">{description}</p>

        {tags.length > 0 && (
          <ul aria-label="Technologies used" className="mt-5 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full bg-[#EFECE6] px-3 py-1 text-xs font-medium text-[#27272A]"
              >
                {tag}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#E4E4E7] pt-5">
          {hasLiveUrl ? (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#18181B] px-4 py-2 text-xs font-medium text-[#FFFFFF] transition-colors hover:bg-[#3F3F46] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
            >
              <span>Live Site</span>
              <span aria-hidden="true">↗</span>
            </a>
          ) : (
            <span
              title={liveUrl}
              className="inline-flex items-center rounded-full border border-dashed border-[#D4D4D8] bg-[#F9F8F6] px-3.5 py-1.5 text-xs font-medium text-[#52525B]"
            >
              {liveUrl || '[EDIT: Add Live URL]'}
            </span>
          )}

          {hasRepoUrl ? (
            <a
              href={repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E4E7] bg-[#FFFFFF] px-4 py-2 text-xs font-medium text-[#18181B] transition-colors hover:bg-[#EFECE6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
            >
              <span>GitHub Repo</span>
              <span aria-hidden="true">→</span>
            </a>
          ) : (
            <span
              title={repoUrl}
              className="inline-flex items-center rounded-full border border-dashed border-[#D4D4D8] bg-[#F9F8F6] px-3.5 py-1.5 text-xs font-medium text-[#52525B]"
            >
              {repoUrl || '[EDIT: Add GitHub URL]'}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
