"use client";

import {
  EnquirySubmissionNotice,
  EnquirySubmitError,
  useEnquirySubmission,
  ENQUIRY_FORM_LABEL,
  ENQUIRY_SUCCESS_MESSAGE,
} from "@/lib/use-enquiry-submission";



import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { contactPlaceholders } from "@/content/contact-content";
import { newbornEnquiry, newbornMobileCta } from "@/content/pages/newborn-pediatric-care";
import { NewbornReveal } from "./newborn-pediatric-care-reveal";
import { cx } from "@/lib/cx";

const labelClass = "font-body text-sm font-semibold text-ink-soft";
const inputClass =
  "w-full rounded-xs border border-[var(--color-border-strong)] bg-paper px-4 py-3 text-base text-ink placeholder:text-ink-soft/50 transition-colors duration-[var(--duration-fast)] focus:border-terracotta-deep focus-visible:outline-none";
const submitButtonClass = "group inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-full bg-terracotta-deep px-7 py-4 font-body text-sm font-semibold tracking-[0.08em] text-paper uppercase shadow-[0_10px_24px_-12px_rgba(74,45,36,0.55)] transition-[background-color,box-shadow,transform] duration-[var(--duration-fast)] ease-[var(--ease-signature)] hover:-translate-y-0.5 hover:bg-ink hover:shadow-[0_14px_28px_-14px_rgba(36,26,23,0.55)] focus-ring-on-brand disabled:cursor-not-allowed disabled:opacity-60";

/**
 * Final enquiry form connected to the shared server-side submission endpoint.
 */
export function NewbornEnquiry() {
  const nameId = useId();
  const phoneId = useId();
  const emailId = useId();
  const messageId = useId();
  const formRef = useRef<HTMLFormElement>(null);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [emailInvalid, setEmailInvalid] = useState(false);
  const [message, setMessage] = useState("");
  const { error, status, submit } = useEnquirySubmission("newborn-pediatric-care");
  const [touched, setTouched] = useState(false);

  const phoneValid = phone.replace(/\D/g, "").length >= 7;
  const isValid = name.trim().length > 0 && phoneValid && !emailInvalid;

  // Broadcasts focus state on the form so `NewbornMobileEnquiryBar` can
  // hide itself while a field is actively being edited — mirrors
  // `PostpartumEnquiry`'s own effect.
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
    <section id="enquiry" aria-labelledby="newborn-enquiry-heading" data-service-enquiry className={`relative isolate scroll-mt-[var(--header-height)] section-pad`}>
      <NewbornReveal className="container-birthwave">
      <div className="grid overflow-hidden rounded-3xl border border-[color-mix(in_srgb,var(--color-terracotta)_24%,var(--color-border))] bg-white shadow-[0_22px_56px_-38px_rgba(74,45,36,0.38)] lg:grid-cols-[0.92fr_1.08fr]">
        <div className="flex min-w-0 flex-col justify-center bg-[linear-gradient(150deg,#fff_0%,color-mix(in_srgb,var(--color-paper)_88%,white)_58%,color-mix(in_srgb,var(--color-paper-dim)_55%,white)_100%)] p-6 sm:p-8 lg:p-10">
          <p className="eyebrow">{newbornEnquiry.eyebrow}</p>
          <h2 id="newborn-enquiry-heading" className="mt-4 text-[clamp(2rem,1.5rem+2.6vw,3.4rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink">
            {newbornEnquiry.heading}
          </h2>
          <div className="mt-5 max-w-[60ch] space-y-3 text-base leading-[var(--leading-relaxed)] text-ink-soft">
            {newbornEnquiry.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>

          <address className="mt-8 border-t border-[var(--color-border)] pt-5 text-base leading-[var(--leading-relaxed)] text-ink-soft not-italic">
            <p className="font-semibold text-ink">{newbornEnquiry.clinicName}</p>
            <p className="mt-1">
              {newbornEnquiry.addressLines.map((line) => <span key={line} className="block">{line}</span>)}
            </p>
            <p className="mt-2">
              <strong>Phone:</strong>{" "}
              <a className="underline underline-offset-4" href={`tel:${contactPlaceholders.phone.replace(/\s/g, "")}`}>
                {contactPlaceholders.phone}
              </a>
            </p>
          </address>
          <p className="mt-3 text-base text-ink-soft italic">{newbornEnquiry.tagline}</p>
          <p className="mt-5 border-l-2 border-terracotta-deep pl-4 text-base leading-[var(--leading-relaxed)] text-ink">
            <strong>{newbornEnquiry.urgentNote}</strong>
          </p>
        </div>

        <div className="flex w-full items-center border-t border-[color-mix(in_srgb,var(--color-terracotta-deep)_34%,var(--color-border))] bg-[linear-gradient(145deg,var(--color-terracotta-deep)_0%,color-mix(in_srgb,var(--color-terracotta-deep)_88%,var(--color-ink))_100%)] p-5 transition-colors duration-300 sm:p-7 lg:border-t-0 lg:border-l lg:border-l-[color-mix(in_srgb,var(--color-terracotta-deep)_34%,var(--color-border))] lg:p-8">
          <div id="newborn-enquiry-form" tabIndex={-1} className="w-full scroll-mt-[calc(var(--header-height)+1rem)] rounded-2xl border border-white/70 bg-[linear-gradient(145deg,#fffaf7_0%,var(--color-paper)_62%,color-mix(in_srgb,var(--color-paper-dim)_70%,white)_100%)] p-5 shadow-[0_24px_56px_-30px_rgba(36,26,23,0.5)] transition-[transform,box-shadow] duration-500 ease-[var(--ease-signature)] hover:-translate-y-1 hover:shadow-[0_28px_62px_-30px_rgba(36,26,23,0.58)] motion-reduce:transform-none motion-reduce:transition-none sm:p-7 lg:p-8">
          <p className="mb-5 font-body text-xs font-semibold tracking-[var(--tracking-wider)] text-terracotta-deep uppercase">{ENQUIRY_FORM_LABEL}</p>

          {status === "submitted" ? (
            <p role="status" className="text-base leading-[var(--leading-relaxed)] text-ink-soft">
              {ENQUIRY_SUCCESS_MESSAGE}
            </p>
          ) : (
            <form ref={formRef} onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
              {error ? <EnquirySubmitError message={error} /> : null}
              <EnquirySubmissionNotice />
              <div className="col-span-full! flex flex-col gap-1.5">
                <label htmlFor={nameId} className={labelClass}>
                  {newbornEnquiry.fields.name}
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
                <label htmlFor={phoneId} className={labelClass}>
                  {newbornEnquiry.fields.phone}
                </label>
                <input
                  id={phoneId}
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  required
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  aria-invalid={touched && !phoneValid}
                  className={inputClass}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor={emailId} className={labelClass}>{newbornEnquiry.fields.email}</label>
                <input
                  id={emailId}
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={254}
                  onChange={(event) => setEmailInvalid(!event.currentTarget.validity.valid)}
                  aria-invalid={touched && emailInvalid}
                  className={inputClass}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor={messageId} className={labelClass}>
                  {newbornEnquiry.fields.message}
                </label>
                <textarea id={messageId} name="message" rows={3} value={message} onChange={(event) => setMessage(event.target.value)} className={cx(inputClass, "resize-none")} />
              </div>

              <p className="text-xs leading-relaxed text-ink-soft">{newbornEnquiry.formNote}</p>

              {touched && !isValid ? (
                <p className="text-sm font-medium text-terracotta-deep" role="alert">
                  {emailInvalid ? "Enter a valid email address or leave it blank." : "Enter your name and a valid phone number so we can reach you."}
                </p>
              ) : null}

              <button type="submit" disabled={status === "submitting"} aria-busy={status === "submitting"} className={submitButtonClass}>
                {newbornEnquiry.submitLabel}
              </button>
            </form>
          )}
          </div>
        </div>
      </div>
      </NewbornReveal>
    </section>
  );
}

/**
 * Mobile sticky CTA — appears once the hero has scrolled past, hides while
 * the enquiry form is in view OR while any of its fields has focus. Mirrors
 * `PostpartumMobileEnquiryBar` exactly, retargeted at this page's own
 * `#newborn-hero`/`#enquiry` ids.
 */
export function NewbornMobileEnquiryBar() {
  const [pastHero, setPastHero] = useState(false);
  const [formVisible, setFormVisible] = useState(false);
  const [formEditing, setFormEditing] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("newborn-hero");
    const form = document.getElementById("enquiry");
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
        href={newbornMobileCta.href}
        className="group inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xs bg-terracotta px-6 py-3 font-body text-sm font-semibold tracking-[0.08em] text-[var(--color-on-brand)] uppercase transition-colors duration-[var(--duration-fast)] hover:bg-coral"
      >
        {newbornMobileCta.label}
      </a>
    </div>
  );
}
