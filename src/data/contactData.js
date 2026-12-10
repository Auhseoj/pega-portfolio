/**
 * Shared contact and social profile links used in Footer and Contact pages.
 * Update `[EDIT: ...]` values once here to update the entire site.
 */
export const contactData = {
  // [EDIT: Update email if preferred]
  email: '202411042@gordoncollege.edu.ph',
  emailHref: 'mailto:202411042@gordoncollege.edu.ph',
  githubUrl: 'https://github.com/Auhseoj',
  githubHandle: 'github.com/Auhseoj',
  linkedinUrl: '[EDIT: Add your LinkedIn URL]',
};

/**
 * Checks whether a configured URL is a real external http(s) URL rather than an `[EDIT: ...]` placeholder.
 * @param {string} url
 * @returns {boolean}
 */
export function isConfiguredUrl(url) {
  return typeof url === 'string' && /^https?:\/\//i.test(url.trim());
}
