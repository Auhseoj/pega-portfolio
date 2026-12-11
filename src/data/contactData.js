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
  // [EDIT: Add your contact number, e.g. '0917 123 4567']
  phoneNumber: '0977 026 6367',
};

/**
 * Checks whether a configured URL is a real external http(s) URL rather than an `[EDIT: ...]` placeholder.
 * @param {string} url
 * @returns {boolean}
 */
export function isConfiguredUrl(url) {
  return typeof url === 'string' && /^https?:\/\//i.test(url.trim());
}

/**
 * Checks whether a contact number has been filled in (at least 7 digits, not an `[EDIT: ...]` placeholder).
 * @param {string} value
 * @returns {boolean}
 */
export function isConfiguredPhone(value) {
  if (typeof value !== 'string' || /\[EDIT:/i.test(value)) {
    return false;
  }
  return value.replace(/\D/g, '').length >= 7;
}

/**
 * Builds a `tel:` link from a human-readable contact number.
 * @param {string} value
 * @returns {string}
 */
export function toTelHref(value) {
  return `tel:${String(value).replace(/[^\d+]/g, '')}`;
}
