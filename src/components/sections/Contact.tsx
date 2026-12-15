
"use client";

import { buildEmailLinks } from "@/lib/email";
import { useLanguage } from "@/i18n/Language";

import { useState, type FormEvent, type MouseEvent } from "react";

import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from "lucide-react";

import { AnimatedSection } from "@/components/ui/AnimatedSection";

// CONTACT INFORMATION
const EMAIL = "elhaddadamina410@gmail.com";

const LINKEDIN =
  "https://www.linkedin.com/in/amina-el-haddad-476210341/";

const GITHUB = "https://github.com/aminael24";

type ContactForm = {
  name: string;
  email: string;
  message: string;
};

const inputClass =
  "w-full rounded-xl border border-neutral-200 bg-[#FAF8F5] px-4 py-3.5 text-sm text-neutral-900 outline-none transition-colors placeholder:text-neutral-400 focus:border-[#6b162c]/60 focus:bg-white focus:ring-2 focus:ring-[#6b162c]/10";

export function Contact() {
  const { t } = useLanguage();
  const directLinks = buildEmailLinks();
  const [form, setForm] = useState<ContactForm>({
    name: "",
    email: "",
    message: "",
  });

  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [showFallback, setShowFallback] = useState(false);

  // UPDATE FORM
  function update(
    field: keyof ContactForm,
    value: string
  ) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));

    setFeedback("");
    setShowFallback(false);
  }

  // GENERATE MESSAGE FROM FORM
  function draftLinks() {
    const name = form.name.trim();
    const senderEmail = form.email.trim();
    const message = form.message.trim();

    const body = [
      t("Hello Amina,"),
      "",
      message,
      "",
      t("Best regards,"),
      name,
      `${t("Email:")} ${senderEmail}`,
    ].join("\n");

    return buildEmailLinks(body);
  }

  // MOBILE DETECTION
  function isMobileDevice() {
    return /Android|iPhone|iPad|iPod/i.test(
      navigator.userAgent
    );
  }

  // OPEN GMAIL AFTER FORM VALIDATION
  function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    const links = draftLinks();

    setFeedback("");
    setShowFallback(false);

    if (isMobileDevice()) {
      // On Android, this opens the configured email app.
      // If Gmail is the default, Gmail prepares the draft.
      window.location.href = links.mailtoUrl;
      return;
    }

    // Desktop: open Gmail Web compose.
    const newTab = window.open(
      links.gmailUrl,
      "_blank"
    );

    if (newTab) {
      newTab.opener = null;

      setFeedback(
        "Gmail opened in a new tab. Review your message and click Send."
      );
    } else {
      setFeedback(
        "Your browser blocked the new tab. Open Gmail using the link below."
      );

      setShowFallback(true);
    }
  }

  // DIRECT GMAIL LINK - NO FORM REQUIRED
  function handleDirectGmail(
    event: MouseEvent<HTMLAnchorElement>
  ) {
    if (isMobileDevice()) {
      event.preventDefault();

      // Always prepares an email to Amina.
      window.location.href = directLinks.mailtoUrl;
    }
  }

  // COPY EMAIL - WORKS ON MOBILE AND DESKTOP
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);

      setCopied(true);

      window.setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      // Useful fallback for browsers blocking clipboard.
      window.prompt(
        t("Copy this email address:"),
        EMAIL
      );
    }
  }

  return (
    <section
      id="contact"
      className="bg-[#FAF8F5] py-12 md:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-12">

        {/* SECTION HEADER */}
        <AnimatedSection>
          <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#6b162c]">
            <Mail size={16} />
            {t("Get in touch")}
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-neutral-950 md:text-5xl">
            {t("Let's connect.")}
          </h2>

          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-neutral-600">
            {t("Have an internship opportunity, a data or AI project, or a collaboration in mind? I would be happy to discuss it with you.")}
          </p>
        </AnimatedSection>

        <div className="mt-8 grid grid-cols-1 items-start gap-6 lg:mt-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">

          {/* LEFT: CONTACT INFORMATION */}
          <AnimatedSection delay={0.1}>
            <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm sm:p-6 md:p-8">

              <h3 className="text-xl font-bold text-neutral-900">
                {t("Contact information")}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                {t("I am studying in France and looking for a six-month final-year internship starting in April 2027.")}
              </p>

              <div className="mt-7 space-y-5">

                {/* LOCATION */}
                <div className="flex items-start gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#6b162c]/10 text-[#6b162c]">
                    <MapPin size={19} />
                  </span>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-neutral-400">
                      {t("Location")}
                    </p>

                    <p className="mt-1 text-sm font-semibold text-neutral-900">
                      France
                    </p>

                    <p className="text-xs text-neutral-500">
                      {t("Open to opportunities throughout France")}
                    </p>
                  </div>
                </div>

                {/* AVAILABILITY */}
                <div className="flex items-start gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#6b162c]/10 text-[#6b162c]">
                    <BriefcaseBusiness size={19} />
                  </span>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-neutral-400">
                      {t("Availability")}
                    </p>

                    <p className="mt-1 text-sm font-semibold text-neutral-900">
                      {t("April 2027 · 6 months")}
                    </p>

                    <p className="text-xs text-neutral-500">
                      {t("Final-year internship")}
                    </p>
                  </div>
                </div>

                {/* EMAIL */}
                <div className="flex items-start gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#6b162c]/10 text-[#6b162c]">
                    <Mail size={19} />
                  </span>

                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold uppercase tracking-wide text-neutral-400">
                      {t("Email")}
                    </p>

                    <a
                      href={directLinks.mailtoUrl}
                      className="mt-1 block break-all text-sm font-semibold text-neutral-900 hover:text-[#6b162c]"
                    >
                      {EMAIL}
                    </a>

                    <button
                      type="button"
                      onClick={copyEmail}
                      className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#6b162c] hover:underline"
                      aria-label={t("Copy email address")}
                    >
                      {copied ? (
                        <Check size={14} />
                      ) : (
                        <Copy size={14} />
                      )}

                      {copied
                        ? t("Copied!")
                        : t("Copy email")}
                    </button>
                  </div>
                </div>
              </div>

              {/* MAIN INTERESTS */}
              <div className="mt-7 border-t border-neutral-100 pt-6">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-neutral-400">
                  {t("Main interests")}
                </p>

                <div className="flex flex-wrap gap-2">
                  {[
                    "Data Engineering",
                    "AI / ML",
                    "Backend Development",
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-[#6b162c]/15 bg-[#FAF8F5] px-3 py-1.5 text-xs font-medium text-[#6b162c]"
                    >
                      {t(skill)}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* SOCIAL LINKS */}
            <div className="mt-5 grid grid-cols-2 gap-3">

              <a
                href={LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-neutral-200 bg-white px-3 py-3.5 text-sm font-semibold text-neutral-800 transition-colors hover:border-[#6b162c]/30 hover:text-[#6b162c] sm:px-4"
              >
                <span className="flex items-center gap-2">
                  <Linkedin size={17} />
                  LinkedIn
                </span>

                <ArrowUpRight size={15} />
              </a>

              <a
                href={GITHUB}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-neutral-200 bg-white px-3 py-3.5 text-sm font-semibold text-neutral-800 transition-colors hover:border-[#6b162c]/30 hover:text-[#6b162c] sm:px-4"
              >
                <span className="flex items-center gap-2">
                  <Github size={17} />
                  GitHub
                </span>

                <ArrowUpRight size={15} />
              </a>
            </div>
          </AnimatedSection>

          {/* RIGHT: CONTACT FORM */}
          <AnimatedSection delay={0.18}>
            <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm sm:p-6 md:p-8">

              {/* FORM HEADER */}
              <div className="mb-7 flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-bold text-neutral-900">
                    {t("Send a message")}
                  </h3>

                  <p className="mt-2 text-sm text-neutral-500">
                    {t("Complete the form to open a draft in Gmail.")}
                  </p>
                </div>

                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#6b162c]/10 text-[#6b162c]">
                  <Send size={19} />
                </span>
              </div>

              <form
                onSubmit={handleSubmit}
                className="space-y-5"
              >

                {/* NAME AND EMAIL */}
                <div className="grid gap-5 sm:grid-cols-2">

                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block text-xs font-semibold text-neutral-700"
                    >
                      {t("Your name")}{" "}
                      <span className="text-[#6b162c]">
                        *
                      </span>
                    </label>

                    <input
                      id="contact-name"
                      type="text"
                      autoComplete="name"
                      required
                      maxLength={120}
                      placeholder={t("Your full name")}
                      value={form.name}
                      onChange={(event) =>
                        update("name", event.target.value)
                      }
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block text-xs font-semibold text-neutral-700"
                    >
                      {t("Your email")}{" "}
                      <span className="text-[#6b162c]">
                        *
                      </span>
                    </label>

                    <input
                      id="contact-email"
                      type="email"
                      autoComplete="off"
                      pattern="(?!\.)(?![^@]*\.\.)(?![^@]*\.@)[^@\s]+@[^@\s]+\.[^@\s]+"
                      required
                      maxLength={254}
                      placeholder={t("your@email.com")}
                      value={form.email}
                      onChange={(event) => {
                        const address = event.currentTarget.value;
                        if (!/[<>]/.test(address)) update("email", address);
                      }}
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* MESSAGE */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block text-xs font-semibold text-neutral-700"
                  >
                    {t("Your message")}{" "}
                    <span className="text-[#6b162c]">
                      *
                    </span>
                  </label>

                  <textarea
                    id="contact-message"
                    rows={6}
                    minLength={10}
                    maxLength={2000}
                    required
                    placeholder={t("Tell me about the opportunity or project...")}
                    value={form.message}
                    onChange={(event) =>
                      update("message", event.target.value)
                    }
                    className={`${inputClass} min-h-[150px] resize-y`}
                  />

                  <p className="mt-1 text-right text-xs text-neutral-400">
                    {form.message.length} / 2000
                  </p>
                </div>

                {/* MAIN GMAIL BUTTON */}
                <button
                  type="submit"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#6b162c] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#521122] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6b162c]"
                >
                  {t("Continue in Gmail")}

                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </button>

                {/* FEEDBACK */}
                {feedback && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="rounded-lg bg-[#FAF8F5] px-4 py-3 text-sm text-[#6b162c]"
                  >
                    <p>{t(feedback)}</p>

                    {showFallback && (
                      <a
                        href={draftLinks().gmailUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1 font-semibold underline"
                      >
                        {t("Open Gmail")}
                        <ExternalLink size={13} />
                      </a>
                    )}
                  </div>
                )}

                {/* DIRECT CONTACT OPTIONS */}
                <div className="space-y-4 border-t border-neutral-100 pt-5">

                  <p className="text-center text-xs font-medium text-neutral-500">
                    {t("Prefer to contact me directly? No form required.")}
                  </p>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

                    {/* GMAIL DIRECT */}
                    <a
                      href={directLinks.gmailUrl}
                      onClick={handleDirectGmail}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm font-semibold text-neutral-700 transition-all hover:border-[#6b162c]/40 hover:bg-[#FAF8F5] hover:text-[#6b162c]"
                    >
                      {t("Write with Gmail")}
                      <Mail size={16} />
                    </a>

                    {/* OUTLOOK DIRECT */}
                    <a
                      href={directLinks.outlookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm font-semibold text-neutral-700 transition-all hover:border-[#6b162c]/40 hover:bg-[#FAF8F5] hover:text-[#6b162c]"
                    >
                      {t("Write with Outlook")}
                      <ExternalLink size={15} />
                    </a>
                  </div>

                  {/* COPY EMAIL */}
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="mx-auto flex items-center justify-center gap-2 py-2 text-xs font-semibold text-[#6b162c] hover:underline"
                  >
                    {copied ? (
                      <Check size={15} />
                    ) : (
                      <Copy size={15} />
                    )}

                    {copied
                      ? t("Email copied!")
                      : `${t("Copy")} ${EMAIL}`}
                  </button>

                  <p className="text-center text-xs leading-relaxed text-neutral-400">
                    {t("Your email service will fill in my address if supported. Sign in to Gmail or Outlook if prompted, then review your message before selecting Send.")}
                  </p>
                </div>

              </form>
            </div>
          </AnimatedSection>

        </div>
      </div>
    </section>
  );
}
