"use client";

import {
  EnquirySubmissionNotice,
  EnquirySubmitError,
  useEnquirySubmission,
  ENQUIRY_FORM_LABEL,
  ENQUIRY_SUCCESS_MESSAGE,
} from "@/lib/use-enquiry-submission";

import conversion from "../shared/service-conversion.module.css";


import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { normalBirthEnquiry, normalBirthMobileCta } from "@/content/normal-birth-delivery-landing-content";
import { NormalBirthReveal } from "./normal-birth-delivery-reveal";
import { cx } from "@/lib/cx";

const labelClass = "font-body text-sm font-semibold text-ink-soft";
const inputClass =
  "w-full rounded-xs border border-[var(--color-border-strong)] bg-paper px-4 py-3 text-base text-ink placeholder:text-ink-soft/50 transition-colors duration-[var(--duration-fast)] focus:border-terracotta-deep focus-visible:outline-none";
const submitButtonClass =
  "group inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xs bg-terracotta px-6 py-3.5 font-body text-sm font-semibold tracking-[0.08em] text-[var(--color-on-brand)] uppercase transition-colors duration-[var(--duration-fast)] ease-[var(--ease-signature)] hover:bg-coral focus-ring-on-brand disabled:cursor-not-allowed disabled:opacity-60";

/**
 * Final enquiry form connected to the shared server-side submission endpoint.
 */
export function NormalBirthEnquiry() {
  const nameId = useId();
  const phoneId = useId();
  const emailId = useId();
  const messageId = useId();
  const formRef = useRef<HTMLFormElement>(null);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const { error, status, submit } = useEnquirySubmission("normal-birth-delivery");
  const [touched, setTouched] = useState(false);

  const isPhoneValid = phone.replace(/\D/g, "").length >= 7;
  const isValid = name.trim().length > 0 && isPhoneValid;

  // Broadcasts focus state on the form so `NormalBirthMobileEnquiryBar` can
  // hide itself while a field is actively being edited — mirrors
  // `birth-preparation-enquiry.tsx`'s own effect.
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
    <section
      id="nbd-enquiry"
      aria-labelledby="nbd-enquiry-heading"
      data-service-enquiry className={`${conversion.enquiry} relative isolate scroll-mt-[var(--header-height)] bg-[#e8cec2] section-pad`}
    >
      <NormalBirthReveal className="container-birthwave grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-start lg:gap-20">
        <div className="max-w-md">
          <p className="eyebrow">{normalBirthEnquiry.eyebrow}</p>
          <h2 id="nbd-enquiry-heading" className="mt-4 text-[clamp(2rem,1.5rem+2.6vw,3.4rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink">
            {normalBirthEnquiry.heading}
          </h2>
          <p className="mt-5 text-lg leading-[var(--leading-relaxed)] text-ink-soft">{normalBirthEnquiry.body}</p>
        </div>

        <div className="w-full max-w-md rounded-sm bg-paper p-7 sm:p-8">
          <p className="mb-5 font-body text-xs font-semibold tracking-[var(--tracking-wider)] text-terracotta-deep uppercase">
            {ENQUIRY_FORM_LABEL}
          </p>

          {status === "submitted" ? (
            <p role="status" className="text-base leading-[var(--leading-relaxed)] text-ink-soft">
              {ENQUIRY_SUCCESS_MESSAGE}
            </p>
          ) : (
            <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-5">
              {error ? <EnquirySubmitError message={error} /> : null}
              <EnquirySubmissionNotice />
              <div className="col-span-full! flex flex-col gap-1.5">
                <label htmlFor={nameId} className={labelClass}>
                  {normalBirthEnquiry.fields.name}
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

              <div className="col-span-full! grid gap-4 sm:grid-cols-2">
                <div className="flex min-w-0 flex-col gap-1.5">
                  <label htmlFor={phoneId} className={labelClass}>{normalBirthEnquiry.fields.phone}</label>
                  <input
                    id={phoneId}
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    aria-required="true"
                    aria-invalid={touched && !isPhoneValid}
                    className={inputClass}
                  />
                </div>
                <div className="flex min-w-0 flex-col gap-1.5">
                  <label htmlFor={emailId} className={labelClass}>{normalBirthEnquiry.fields.email}</label>
                  <input id={emailId} name="email" type="email" autoComplete="email" maxLength={254} className={inputClass} />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor={messageId} className={labelClass}>
                  {normalBirthEnquiry.fields.message}
                </label>
                <textarea
                  id={messageId}
                  name="message"
                  rows={3}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  className={cx(inputClass, "resize-none")}
                />
              </div>

              <p className="text-xs leading-relaxed text-ink-soft">{normalBirthEnquiry.formNote}</p>

              {touched && !isValid ? (
                <p className="text-sm font-medium text-terracotta-deep" role="alert">
                  Enter your name and a valid phone number so we can reach you.
                </p>
              ) : null}

              <button type="submit" disabled={status === "submitting"} aria-busy={status === "submitting"} className={submitButtonClass}>
                {normalBirthEnquiry.submitLabel}
              </button>
            </form>
          )}
        </div>
      </NormalBirthReveal>
    </section>
  );
}

/**
 * Mobile compact enquiry CTA — appears once the hero has scrolled past,
 * hides while the enquiry form is in view OR while any of its fields has
 * focus. Mirrors `BirthPrepMobileEnquiryBar`/`PregnancyMobileAppointmentBar`
 * exactly, retargeted at this page's own `#nbd-hero`/`#nbd-enquiry` ids.
 */
export function NormalBirthMobileEnquiryBar() {
  const [pastHero, setPastHero] = useState(false);
  const [formVisible, setFormVisible] = useState(false);
  const [formEditing, setFormEditing] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("nbd-hero");
    const form = document.getElementById("nbd-enquiry");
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
        href={normalBirthMobileCta.href}
        className="group inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xs bg-terracotta px-6 py-3 font-body text-sm font-semibold tracking-[0.08em] text-[var(--color-on-brand)] uppercase transition-colors duration-[var(--duration-fast)] hover:bg-coral"
      >
        {normalBirthMobileCta.label}
      </a>
    </div>
  );
}
