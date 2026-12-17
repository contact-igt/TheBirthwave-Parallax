"use client";

import Link from "next/link";
import { useEffect, useId, useState, type FormEvent } from "react";
import { ArrowRight, MapPin, Phone } from "@/components/ui/lucide";
import { postpartumEnquiry, postpartumMobileCta } from "@/content/pages/postpartum-care";
import { cx } from "@/lib/cx";
import {
  ENQUIRY_FORM_LABEL,
  ENQUIRY_SUCCESS_MESSAGE,
  EnquirySubmitError,
  useEnquirySubmission,
} from "@/lib/use-enquiry-submission";
import { PostpartumReveal } from "./postpartum-care-reveal";
import styles from "./postpartum-page.module.css";

const labelClass = "font-body text-sm font-medium text-ink";
const inputClass = "w-full rounded-xs border border-[color-mix(in_srgb,var(--color-terracotta-deep)_24%,var(--color-border))] bg-white/90 px-4 py-3 text-base text-ink placeholder:text-ink-soft/55 shadow-[inset_0_1px_2px_rgba(74,45,36,0.035)] transition-[border-color,box-shadow,background-color] focus:border-terracotta-deep focus:bg-white focus:shadow-[0_0_0_3px_color-mix(in_srgb,var(--color-terracotta)_16%,transparent)] focus-visible:outline-none";

export function PostpartumEnquiry() {
  const nameId = useId();
  const phoneId = useId();
  const emailId = useId();
  const messageId = useId();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [touched, setTouched] = useState(false);
  const { error, status, submit } = useEnquirySubmission("postpartum-care");
  const valid = name.trim().length > 0 && phone.trim().length > 0;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setTouched(true);
    if (!valid) return;
    await submit(event.currentTarget);
  }

  return (
    <section id="postpartum-enquiry" aria-labelledby="postpartum-enquiry-heading" className={`relative isolate scroll-mt-[calc(var(--header-height)+1rem)] border-t border-[var(--color-border)] bg-paper-dim/65 ${styles.sectionCompact}`}>
      <PostpartumReveal className="container-birthwave">
        <div className="grid overflow-hidden rounded-3xl border border-[color-mix(in_srgb,var(--color-terracotta)_20%,var(--color-border))] bg-white shadow-[0_22px_56px_-38px_rgba(74,45,36,0.38)] lg:grid-cols-[0.92fr_1.08fr]">
          <div className="flex flex-col justify-between bg-[linear-gradient(150deg,#fff_0%,color-mix(in_srgb,var(--color-paper)_88%,white)_58%,color-mix(in_srgb,var(--color-paper-dim)_55%,white)_100%)] p-6 sm:p-8 lg:p-10">
            <div>
              <p className="eyebrow">{postpartumEnquiry.eyebrow}</p>
              <h2 id="postpartum-enquiry-heading" className="mt-3 font-display text-[clamp(1.75rem,1.4rem+1.8vw,2.5rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink">
                {postpartumEnquiry.heading}
              </h2>
              <div className="mt-3.5 space-y-2 text-sm leading-[1.65] text-ink-soft sm:text-[0.9375rem]">
                {postpartumEnquiry.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </div>
            <div className="mt-7 flex flex-col gap-2 border-t border-[color-mix(in_srgb,var(--color-terracotta)_20%,var(--color-border))] pt-4 text-xs text-ink-soft sm:text-sm">
              <span className="font-display font-semibold text-ink">{postpartumEnquiry.clinicName}</span>
              <span className="inline-flex items-start gap-1.5"><MapPin aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-terracotta-deep" /><span>{postpartumEnquiry.address}</span></span>
              <a href={`tel:${postpartumEnquiry.phone.replace(/\s+/g, "")}`} className="inline-flex items-center gap-1.5 font-semibold text-ink underline underline-offset-4 hover:text-terracotta-deep"><Phone aria-hidden="true" className="size-3.5 text-terracotta-deep" />{postpartumEnquiry.phone}</a>
              <span className="font-medium text-terracotta-deep">{postpartumEnquiry.tagline}</span>
              <p className="pt-1 text-xs leading-relaxed text-ink-soft">{postpartumEnquiry.urgentNote}</p>
            </div>
          </div>

          <div id="contact-form" className="border-t border-[color-mix(in_srgb,var(--color-terracotta-deep)_34%,var(--color-border))] bg-[linear-gradient(145deg,var(--color-terracotta-deep)_0%,color-mix(in_srgb,var(--color-terracotta-deep)_88%,var(--color-ink))_100%)] p-5 sm:p-7 lg:border-t-0 lg:border-l lg:border-l-[color-mix(in_srgb,var(--color-terracotta-deep)_34%,var(--color-border))] lg:p-8">
            <div className="rounded-2xl border border-white/70 bg-[linear-gradient(145deg,#fffaf7_0%,var(--color-paper)_62%,color-mix(in_srgb,var(--color-paper-dim)_70%,white)_100%)] p-5 shadow-[0_24px_56px_-30px_rgba(36,26,23,0.5)] sm:p-7 lg:p-8">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl">Book a consultation</h3>
                <span className="rounded-full border border-[color-mix(in_srgb,var(--color-terracotta)_30%,transparent)] bg-[color-mix(in_srgb,var(--color-terracotta)_9%,white)] px-3 py-1.5 text-[10px] font-semibold tracking-[0.08em] text-terracotta-deep uppercase">{ENQUIRY_FORM_LABEL}</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">Share your contact details and our team will get back to you.</p>
              {status === "submitted" ? (
                <div role="status" className="mt-8 rounded-sm border border-terracotta/30 bg-white p-6 text-sm leading-relaxed text-ink-soft">{ENQUIRY_SUCCESS_MESSAGE}</div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 flex flex-col gap-4">
                  {error ? <EnquirySubmitError message={error} /> : null}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor={nameId} className={labelClass}>Full name <span className="text-terracotta-deep">*</span></label>
                    <input id={nameId} name="name" autoComplete="name" required value={name} onChange={(event) => setName(event.target.value)} placeholder="Your name" className={inputClass} aria-invalid={touched && !name.trim()} />
                    {touched && !name.trim() ? <p role="alert" className="text-xs text-terracotta-deep">Please enter your name.</p> : null}
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor={phoneId} className={labelClass}>Phone number <span className="text-terracotta-deep">*</span></label>
                      <input id={phoneId} name="phone" type="tel" autoComplete="tel" required value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="Your phone number" className={inputClass} aria-invalid={touched && !phone.trim()} />
                      {touched && !phone.trim() ? <p role="alert" className="text-xs text-terracotta-deep">Please enter your phone number.</p> : null}
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor={emailId} className={labelClass}>Email address</label>
                      <input id={emailId} name="email" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" className={inputClass} />
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor={messageId} className={labelClass}>What would you like to discuss? <span className="text-ink-soft">(optional)</span></label>
                    <textarea id={messageId} name="message" rows={3} value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Share a little about how we can help" className={cx(inputClass, "resize-y")} />
                  </div>
                  <p className="text-xs leading-relaxed text-ink-soft">By submitting, you consent to The Birthwave contacting you about this enquiry. Please do not include urgent concerns or detailed medical records.</p>
                  <button type="submit" disabled={status === "submitting"} aria-busy={status === "submitting"} className={`${styles.primaryBtn} w-full disabled:cursor-not-allowed disabled:opacity-60`}>
                    <span>{status === "submitting" ? "Sending…" : postpartumEnquiry.primaryCta.label}</span><ArrowRight aria-hidden="true" className="size-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </PostpartumReveal>
    </section>
  );
}

export function PostpartumMobileEnquiryBar() {
  const [pastHero, setPastHero] = useState(false);
  const [ctaVisible, setCtaVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("postpartum-hero");
    const cta = document.getElementById("postpartum-enquiry");
    if (!hero || !cta) return;
    const heroObserver = new IntersectionObserver(([entry]) => setPastHero(!entry.isIntersecting && entry.boundingClientRect.top < 0), { threshold: 0 });
    const ctaObserver = new IntersectionObserver(([entry]) => setCtaVisible(entry.isIntersecting), { threshold: 0.05 });
    heroObserver.observe(hero);
    ctaObserver.observe(cta);
    return () => { heroObserver.disconnect(); ctaObserver.disconnect(); };
  }, []);

  const show = pastHero && !ctaVisible;
  return (
    <div className={cx("fixed inset-x-0 bottom-0 z-30 border-t border-[var(--color-border)] bg-paper/95 px-4 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom,0px))] backdrop-blur-md transition-[opacity,transform] duration-[var(--duration-base)] md:hidden", show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0")}>
      <Link href={postpartumMobileCta.href} tabIndex={show ? 0 : -1} className={`${styles.primaryBtn} w-full justify-center`}>
        <span>{postpartumMobileCta.label}</span><ArrowRight aria-hidden="true" className="size-3.5" />
      </Link>
    </div>
  );
}
