"use client";

import {
  EnquirySubmissionNotice,
  EnquirySubmitError,
  useEnquirySubmission,
  ENQUIRY_FORM_LABEL,
  ENQUIRY_SUCCESS_MESSAGE,
} from "@/lib/use-enquiry-submission";



import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { vaginismusEnquiry, vaginismusMobileCta } from "@/content/pages/vaginismus";
import { VaginismusReveal } from "./vaginismus-reveal";
import { cx } from "@/lib/cx";

const labelClass = "font-body text-sm font-semibold text-ink-soft";
const inputClass =
  "w-full rounded-xs border border-[var(--color-border-strong)] bg-paper px-4 py-3 text-base text-ink placeholder:text-ink-soft/50 transition-colors duration-[var(--duration-fast)] focus:border-terracotta-deep focus-visible:outline-none";
const submitButtonClass = "group inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-full bg-terracotta-deep px-7 py-4 font-body text-sm font-semibold tracking-[0.08em] text-paper uppercase shadow-[0_10px_24px_-12px_rgba(74,45,36,0.55)] transition-[background-color,box-shadow,transform] duration-[var(--duration-fast)] ease-[var(--ease-signature)] hover:-translate-y-0.5 hover:bg-ink hover:shadow-[0_14px_28px_-14px_rgba(36,26,23,0.55)] focus-ring-on-brand disabled:cursor-not-allowed disabled:opacity-60";

/**
 * Section 12 — Final Enquiry / Conversion.
 */
export function VaginismusEnquiry() {
  const nameId = useId();
  const contactId = useId();
  const helpOptionId = useId();
  const emailId = useId();
  const messageId = useId();
  const formRef = useRef<HTMLFormElement>(null);

  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [helpOption, setHelpOption] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const { error, status, submit } = useEnquirySubmission("vaginismus");
  const [touched, setTouched] = useState(false);

  const isValid = name.trim().length > 0 && contact.trim().length > 0;

  useEffect(() => {
    const form = formRef.current;
    if (!form) return;
    const setEditing = (editing: boolean) => () => {
      form.dataset.editing = editing ? "true" : "false";
    };
    const onFocus = setEditing(true);
    const onBlur = setEditing(false);
    form.addEventListener("focusin", onFocus);
    form.addEventListener("focusout", onBlur);
    return () => {
      form.removeEventListener("focusin", onFocus);
      form.removeEventListener("focusout", onBlur);
    };
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setTouched(true);
    if (!isValid) return;
    await submit(event.currentTarget);
  }

  return (
    <section id="vaginismus-enquiry" aria-labelledby="vaginismus-enquiry-heading" data-service-enquiry className={`relative isolate scroll-mt-[var(--header-height)] bg-paper-dim/65 section-pad`}>
      <VaginismusReveal className="container-birthwave">
      <div className="grid overflow-hidden rounded-3xl border border-[color-mix(in_srgb,var(--color-terracotta)_24%,var(--color-border))] bg-white shadow-[0_22px_56px_-38px_rgba(74,45,36,0.38)] lg:grid-cols-[0.92fr_1.08fr]">
        <div className="flex min-w-0 flex-col justify-center bg-[linear-gradient(150deg,#fff_0%,color-mix(in_srgb,var(--color-paper)_88%,white)_58%,color-mix(in_srgb,var(--color-paper-dim)_55%,white)_100%)] p-6 sm:p-8 lg:p-10">
          <p className="eyebrow">{vaginismusEnquiry.eyebrow}</p>
          <h2 id="vaginismus-enquiry-heading" className="mt-4 text-[clamp(2rem,1.5rem+2.6vw,3.4rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink">
            {vaginismusEnquiry.heading}
          </h2>
          <p className="mt-5 text-lg leading-[var(--leading-relaxed)] text-ink-soft">{vaginismusEnquiry.body}</p>

          <div className="mt-6 flex flex-wrap items-center gap-4 text-sm font-medium text-ink">
            {vaginismusEnquiry.whatsapp ? (
              <a href="https://wa.me/917904251378" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-terracotta-deep underline hover:text-coral">
                {vaginismusEnquiry.whatsapp} ↗
              </a>
            ) : null}
            {vaginismusEnquiry.phone ? (
              <a href="tel:+917904251378" className="inline-flex items-center gap-1.5 text-terracotta-deep underline hover:text-coral">
                {vaginismusEnquiry.phone} ↗
              </a>
            ) : null}
          </div>

          <p className="mt-8 border-t border-[var(--color-border)] pt-4 text-sm leading-relaxed text-ink-soft">{vaginismusEnquiry.urgentNote}</p>
        </div>

        <div className="w-full rounded-2xl border border-[color-mix(in_srgb,var(--color-terracotta-deep)_34%,var(--color-border))] bg-[linear-gradient(145deg,var(--color-terracotta-deep)_0%,color-mix(in_srgb,var(--color-terracotta-deep)_88%,var(--color-ink))_100%)] p-4 shadow-[0_22px_48px_-30px_rgba(36,26,23,0.42)] sm:p-5">
          <div className="rounded-xl border border-white/70 bg-[linear-gradient(145deg,#fffaf7_0%,var(--color-paper)_62%,color-mix(in_srgb,var(--color-paper-dim)_70%,white)_100%)] p-5 sm:p-7">
          <p className="mb-5 font-body text-xs font-semibold tracking-[var(--tracking-wider)] text-terracotta-deep uppercase">{ENQUIRY_FORM_LABEL}</p>

          {status === "submitted" ? (
            <p role="status" className="text-base leading-[var(--leading-relaxed)] text-ink-soft">
              {ENQUIRY_SUCCESS_MESSAGE}
            </p>
          ) : (
            <form ref={formRef} onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
              {error ? <EnquirySubmitError message={error} /> : null}
              <EnquirySubmissionNotice />
              <div className="flex flex-col gap-1.5">
                <label htmlFor={nameId} className={labelClass}>
                  {vaginismusEnquiry.fields.name}
                </label>
                <input
                  id={nameId}
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  aria-invalid={touched && name.trim().length === 0}
                  className={inputClass}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor={contactId} className={labelClass}>
                  {vaginismusEnquiry.fields.contact}
                </label>
                <input
                  id={contactId}
                  name="contact"
                  type="text"
                  autoComplete="tel"
                  value={contact}
                  onChange={(event) => setContact(event.target.value)}
                  aria-invalid={touched && contact.trim().length === 0}
                  className={inputClass}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor={helpOptionId} className={labelClass}>
                  {vaginismusEnquiry.fields.helpOption}
                </label>
                <select
                  id={helpOptionId}
                  name="helpOption"
                  value={helpOption}
                  onChange={(event) => setHelpOption(event.target.value)}
                  className={inputClass}
                >
                  <option value="">Select an option...</option>
                  {vaginismusEnquiry.dropdownOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor={emailId} className={labelClass}>
                  {vaginismusEnquiry.fields.email}
                </label>
                <input
                  id={emailId}
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className={inputClass}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor={messageId} className={labelClass}>
                  {vaginismusEnquiry.fields.message}
                </label>
                <textarea id={messageId} name="message" rows={2} value={message} onChange={(event) => setMessage(event.target.value)} className={cx(inputClass, "resize-none")} />
              </div>

              {touched && !isValid ? (
                <p className="text-sm font-medium text-terracotta-deep" role="alert">
                  Enter your name and phone number so we can reach you.
                </p>
              ) : null}

              <p className="text-xs leading-relaxed text-ink-soft">
                {vaginismusEnquiry.disclaimer}
              </p>

              <button type="submit" disabled={status === "submitting"} aria-busy={status === "submitting"} className={submitButtonClass}>
                {vaginismusEnquiry.submitLabel}
              </button>
            </form>
          )}
          </div>
        </div>
      </div>
      </VaginismusReveal>
    </section>
  );
}

export function VaginismusMobileEnquiryBar() {
  const [pastHero, setPastHero] = useState(false);
  const [formVisible, setFormVisible] = useState(false);
  const [formEditing, setFormEditing] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("vaginismus-hero");
    const form = document.getElementById("vaginismus-enquiry");
    if (!hero || !form) return;

    const heroObserver = new IntersectionObserver(([entry]) => setPastHero(!entry.isIntersecting), { threshold: 0 });
    const formObserver = new IntersectionObserver(([entry]) => setFormVisible(entry.isIntersecting), { threshold: 0.05 });
    heroObserver.observe(hero);
    formObserver.observe(form);

    const formEl = form.querySelector("form");
    const syncEditing = () => setFormEditing(formEl?.dataset.editing === "true");
    const editingObserver = formEl ? new MutationObserver(syncEditing) : null;
    if (formEl && editingObserver) {
      editingObserver.observe(formEl, { attributes: true, attributeFilter: ["data-editing"] });
    }

    return () => {
      heroObserver.disconnect();
      formObserver.disconnect();
      editingObserver?.disconnect();
    };
  }, []);

  const visible = pastHero && !formVisible && !formEditing;

  return (
    <div
      className={cx(
        "fixed inset-x-0 bottom-0 z-30 border-t border-[var(--color-border)] bg-paper px-4 py-3 transition-transform duration-[var(--duration-base)] ease-[var(--ease-signature)] sm:hidden",
        visible ? "translate-y-0" : "translate-y-full",
      )}
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
      inert={!visible}
    >
      <a
        href={vaginismusMobileCta.href}
        className="group inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xs bg-terracotta px-6 py-3 font-body text-sm font-semibold tracking-[0.08em] text-[var(--color-on-brand)] uppercase transition-colors duration-[var(--duration-fast)] hover:bg-coral"
      >
        {vaginismusMobileCta.label}
      </a>
    </div>
  );
}
