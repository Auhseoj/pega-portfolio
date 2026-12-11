import { useState } from 'react';
import { contactData, isConfiguredPhone, toTelHref } from '../data/contactData';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MIN_MESSAGE_LENGTH = 10;

const INITIAL_FORM = {
  name: '',
  email: '',
  message: '',
};

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [alertMessage, setAlertMessage] = useState('');
  const [submittedName, setSubmittedName] = useState('');

  const hasPhone = isConfiguredPhone(contactData.phoneNumber);

  const validateForm = () => {
    const nextErrors = {};
    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedMessage = form.message.trim();

    if (!trimmedName) {
      nextErrors.name = 'Please enter your name.';
    }

    if (!trimmedEmail) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address (for example, name@example.com).';
    }

    if (!trimmedMessage) {
      nextErrors.message = 'Please enter a message.';
    } else if (trimmedMessage.length < MIN_MESSAGE_LENGTH) {
      nextErrors.message = `Your message must be at least ${MIN_MESSAGE_LENGTH} characters long.`;
    }

    return nextErrors;
  };

  const handleFieldChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
    if (alertMessage) {
      setAlertMessage('');
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setAlertMessage('Please review and fix the highlighted fields before submitting.');
      return;
    }

    setErrors({});
    setAlertMessage('');
    setSubmittedName(form.name.trim());
    setForm(INITIAL_FORM);
  };

  return (
    <div className="mx-auto max-w-3xl space-y-12">
      {/* Header */}
      <section aria-labelledby="contact-heading">
        <span className="inline-flex items-center rounded-full bg-[#EFECE6] px-4 py-1.5 text-xs font-medium tracking-wide text-[#27272A]">
          Contact
        </span>
        <h1
          id="contact-heading"
          className="mt-5 text-3xl font-semibold tracking-tight text-[#18181B] sm:text-4xl"
        >
          Let&apos;s connect.
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#52525B]">
          Whether you have a question, a frontend opportunity, or feedback on my work, you can
          reach me through any of the channels below or send a message directly.
        </p>
      </section>

      {/* Contact Channels */}
      <section aria-label="Direct contact links" className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {/* Email — [EDIT: Update email if preferred in src/data/contactData.js] */}
        <a
          href={contactData.emailHref}
          className="group rounded-2xl border border-[#E4E4E7] bg-[#FFFFFF] p-5 transition-colors hover:border-[#18181B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
        >
          <p className="text-xs font-medium tracking-wide text-[#52525B] uppercase">Email</p>
          <p className="mt-2 text-sm font-semibold break-all text-[#18181B] group-hover:underline">
            {contactData.email}
          </p>
        </a>

        {/* GitHub */}
        <a
          href={contactData.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group rounded-2xl border border-[#E4E4E7] bg-[#FFFFFF] p-5 transition-colors hover:border-[#18181B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
        >
          <p className="text-xs font-medium tracking-wide text-[#52525B] uppercase">GitHub</p>
          <p className="mt-2 text-sm font-semibold text-[#18181B] group-hover:underline">
            {contactData.githubHandle} ↗
          </p>
        </a>

        {/* Contact Number */}
        {hasPhone ? (
          <a
            href={toTelHref(contactData.phoneNumber)}
            className="group rounded-2xl border border-[#E4E4E7] bg-[#FFFFFF] p-5 transition-colors hover:border-[#18181B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
          >
            <p className="text-xs font-medium tracking-wide text-[#52525B] uppercase">
              Contact Number
            </p>
            <p className="mt-2 text-sm font-semibold text-[#18181B] group-hover:underline">
              {contactData.phoneNumber}
            </p>
          </a>
        ) : (
          <div className="rounded-2xl border border-dashed border-[#D4D4D8] bg-[#FFFFFF] p-5">
            <p className="text-xs font-medium tracking-wide text-[#52525B] uppercase">
              Contact Number
            </p>
            <p className="mt-2 text-sm font-medium text-[#27272A]">{contactData.phoneNumber}</p>
          </div>
        )}
      </section>

      {/* Interactive Contact Form */}
      <section
        aria-labelledby="contact-form-heading"
        className="rounded-2xl border border-[#E4E4E7] bg-[#FFFFFF] p-6 sm:p-8"
      >
        <h2
          id="contact-form-heading"
          className="text-xl font-semibold tracking-tight text-[#18181B]"
        >
          Send a Message
        </h2>
        <p className="mt-1.5 text-sm text-[#52525B]">
          All fields are required. Your message is validated right here before submission.
        </p>

        {submittedName ? (
          <div
            role="status"
            aria-live="polite"
            className="mt-6 rounded-xl border border-[#E4E4E7] bg-[#EFECE6] p-6"
          >
            <h3 className="text-base font-semibold text-[#18181B]">
              Thank you, {submittedName}!
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#27272A]">
              Your message passed validation and is ready. For direct follow-up, you can also email
              me anytime at{' '}
              <a
                href={contactData.emailHref}
                className="font-medium text-[#18181B] underline underline-offset-2"
              >
                {contactData.email}
              </a>
              .
            </p>
            <button
              type="button"
              onClick={() => setSubmittedName('')}
              className="mt-5 inline-flex items-center rounded-full bg-[#18181B] px-5 py-2 text-xs font-medium text-[#FFFFFF] transition-colors hover:bg-[#3F3F46] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
            >
              Send Another Message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
            {alertMessage && (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
              >
                {alertMessage}
              </div>
            )}

            <div>
              <label htmlFor="contact-name" className="block text-sm font-medium text-[#18181B]">
                Your Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                value={form.name}
                onChange={(e) => handleFieldChange('name', e.target.value)}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
                placeholder="Juan Dela Cruz"
                className={`mt-2 w-full rounded-xl border bg-[#FFFFFF] px-4 py-2.5 text-sm text-[#18181B] placeholder:text-[#52525B]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 ${
                  errors.name ? 'border-red-500' : 'border-[#E4E4E7]'
                }`}
              />
              {errors.name && (
                <p id="contact-name-error" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-sm font-medium text-[#18181B]">
                Email Address
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={(e) => handleFieldChange('email', e.target.value)}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'contact-email-error' : undefined}
                placeholder="juan@example.com"
                className={`mt-2 w-full rounded-xl border bg-[#FFFFFF] px-4 py-2.5 text-sm text-[#18181B] placeholder:text-[#52525B]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 ${
                  errors.email ? 'border-red-500' : 'border-[#E4E4E7]'
                }`}
              />
              {errors.email && (
                <p id="contact-email-error" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-[#18181B]"
                >
                  Message
                </label>
                <span className="text-xs text-[#52525B]">Minimum {MIN_MESSAGE_LENGTH} characters</span>
              </div>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                value={form.message}
                onChange={(e) => handleFieldChange('message', e.target.value)}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                placeholder="Tell me about your project, question, or opportunity..."
                className={`mt-2 w-full rounded-xl border bg-[#FFFFFF] px-4 py-2.5 text-sm text-[#18181B] placeholder:text-[#52525B]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 ${
                  errors.message ? 'border-red-500' : 'border-[#E4E4E7]'
                }`}
              />
              {errors.message && (
                <p id="contact-message-error" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="pt-1">
              <button
                type="submit"
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#18181B] px-6 py-3 text-sm font-medium text-[#FFFFFF] transition-colors hover:bg-[#3F3F46] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
              >
                <span>Send Message</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </form>
        )}
      </section>
    </div>
  );
}
