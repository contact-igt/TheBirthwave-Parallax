import { ClipboardList, HeartPulse, MessageCircle, Stethoscope } from "@/components/ui/lucide";
import styles from "./consultation-steps.module.css";

const STEP_ICONS = {
  "01": MessageCircle,
  "02": HeartPulse,
  "03": ClipboardList,
  "04": Stethoscope,
};

type ConsultationStep = {
  number: keyof typeof STEP_ICONS;
  title: string;
  body: string;
};

export function ConsultationSteps({
  steps,
  stackOnMobile = false,
  variant = "default",
}: {
  steps: readonly ConsultationStep[];
  stackOnMobile?: boolean;
  variant?: "default" | "gynaecology";
}) {
  const mobileLayout = stackOnMobile ? "flex flex-col sm:grid" : "grid grid-cols-[2rem_minmax(0,1fr)]";

  return (
    <ol role="list" className={`mt-6 flex flex-col gap-3 ${variant === "gynaecology" ? styles.gynaecologySteps : ""}`}>
      {steps.map((step) => {
        const Icon = STEP_ICONS[step.number];

        return (
          <li key={step.number} data-gynaecology-consultation-step={variant === "gynaecology" ? step.number : undefined} className={`relative flex items-center gap-2 sm:gap-4 ${styles.firstConsultationStep}`}>
            <span aria-hidden="true" className="relative grid size-8 shrink-0 place-items-center rounded-full bg-terracotta-deep text-xs font-semibold tabular-nums text-white">
              {step.number}
            </span>
            <div className={`${styles.consultationStepCard} relative min-w-0 flex-1 items-start gap-2.5 rounded-2xl border border-[var(--color-border)] bg-white p-3 shadow-sm sm:grid-cols-[3.5rem_minmax(0,1fr)] sm:items-center sm:gap-4 sm:p-4 ${mobileLayout}`}>
              <span className={`${styles.consultationStepIcon} grid size-8 place-items-center rounded-lg bg-paper-dim text-terracotta-deep sm:size-14 sm:rounded-xl`}>
                <Icon aria-hidden="true" className="size-4.5 sm:size-7" strokeWidth={1.75} />
              </span>
              <div>
                <h3 className={`font-display font-semibold text-ink ${styles.careCardTitle}`}>{step.title}</h3>
                <p className="mt-1 text-[0.9375rem] leading-relaxed text-ink-soft">{step.body}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
