import { contactData, isConfiguredUrl } from '../data/contactData';

export default function Footer() {
  const hasLinkedin = isConfiguredUrl(contactData.linkedinUrl);

  return (
    <footer className="w-full overflow-x-hidden border-t border-[#E4E4E7] bg-[#FFFFFF]">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-[#52525B] sm:flex-row sm:px-8">
        <p>© 2026 Joeshua M. Pega. All rights reserved.</p>

        <nav aria-label="Social Links" className="flex flex-wrap items-center gap-6">
          <a
            href={contactData.emailHref}
            className="font-medium text-[#52525B] transition-colors hover:text-[#18181B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
          >
            Email
          </a>
          <a
            href={contactData.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[#52525B] transition-colors hover:text-[#18181B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
          >
            GitHub
          </a>
          {hasLinkedin ? (
            <a
              href={contactData.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#52525B] transition-colors hover:text-[#18181B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
            >
              LinkedIn
            </a>
          ) : (
            <a
              aria-disabled="true"
              title={contactData.linkedinUrl}
              className="cursor-not-allowed font-medium text-[#52525B]/75"
            >
              LinkedIn (Add URL)
            </a>
          )}
        </nav>
      </div>
    </footer>
  );
}
