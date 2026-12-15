"use client";

import { useEffect } from "react";
import { observeDeferredScrollReveal } from "@/motion/deferred-scroll-reveal";

export function ServicePageMotion({ page, hero, enabled = true }: { page: string; hero: string; enabled?: boolean }) {
  useEffect(() => {
    if (!enabled) return;
    const root = document.querySelector<HTMLElement>(`[data-service-motion="${page}"]`);
    if (!root) return;
<<<<<<< Updated upstream
    return observeDeferredScrollReveal({
      root,
      selector: `section:not(#${hero}) :is(h2, article, figure, ol > li, [data-service-motion-image], [data-service-motion-card])`,
      fromY: 20,
      duration: 0.75,
      ease: "power2.out",
      startPct: 78,
    });
  }, [page, hero]);
=======
    ensureScrollTriggerRegistered();
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      if (page === "lactation") {
        const animations: Animation[] = [];
        const observers: IntersectionObserver[] = [];
        const pendingTargets = new Set<HTMLElement>();
        const responsive = gsap.matchMedia();
        responsive.add({ isMobile: "(max-width: 767px)", isDesktop: "(min-width: 768px)" }, (context) => {
          const mobile = Boolean(context.conditions?.isMobile);
          const distance = mobile ? 10 : 18;
          const stagger = mobile ? 0.045 : 0.075;
          const revealOrder = new WeakMap<Element, number>();
          const sections = Array.from(root.querySelectorAll<HTMLElement>("section"));
          const reveal = (targets: (Element | null | undefined)[], trigger: Element, from: gsap.TweenVars = {}) => {
            const eligible = targets.filter((target): target is HTMLElement => target instanceof HTMLElement && target.getBoundingClientRect().bottom >= 0 && !target.dataset.lactationMotionDone);
            if (!eligible.length) return;
            eligible.forEach((target) => { target.dataset.lactationMotionDone = "true"; });
            eligible.forEach((target) => pendingTargets.add(target));
            const order = revealOrder.get(trigger) ?? 0;
            revealOrder.set(trigger, order + 1);
            const x = Number(from.x ?? 0);
            const y = Number(from.y ?? (mobile ? 10 : 14));
            const scale = Number(from.scale ?? 1);
            const startTransform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
            eligible.forEach((target) => {
              target.style.opacity = "0";
              target.style.transform = startTransform;
              target.style.willChange = "opacity, transform";
            });
            const observer = new IntersectionObserver(([entry]) => {
              if (!entry.isIntersecting) return;
              observer.disconnect();
              eligible.forEach((target, index) => {
                const animation = target.animate([
                  { opacity: 0, transform: startTransform },
                  { opacity: 1, transform: "translate3d(0, 0, 0) scale(1)" },
                ], {
                  duration: (mobile ? 440 : 560) + Math.min(index, 5) * (mobile ? 28 : 42),
                  delay: order * (mobile ? 55 : 75) + index * stagger * 1000,
                  easing: "cubic-bezier(0.25, 0.1, 0.25, 1)",
                  fill: "both",
                });
                animations.push(animation);
                animation.onfinish = () => {
                  target.style.opacity = "";
                  target.style.transform = "";
                  target.style.willChange = "";
                  pendingTargets.delete(target);
                  animation.cancel();
                };
              });
            }, { threshold: 0, rootMargin: "0px 0px -12% 0px" });
            observer.observe(trigger);
            observers.push(observer);
          };
          const section = (id: string) => sections.find((item) => item.id === id) ?? null;
          const descendants = (el: Element | null, selector: string) => el ? Array.from(el.querySelectorAll<HTMLElement>(selector)) : [];
          const blockChildren = (el: Element | null) => el ? Array.from(el.children).filter((child): child is HTMLElement => child instanceof HTMLElement) : [];
          const editorial = (id: string, copySelector: string, imageSelector: string, listSelectors: string[] = [], cardSelectors: string[] = []) => {
            const el = section(id); if (!el) return;
            const copy = el.querySelector<HTMLElement>(copySelector);
            const image = el.querySelector<HTMLElement>(imageSelector);
            if (copy) reveal(blockChildren(copy), el, { x: mobile ? 0 : -distance, y: mobile ? 8 : 6 });
            if (image) reveal([image], el, { x: mobile ? 0 : distance, y: mobile ? 8 : 6, scale: 0.99 });
            listSelectors.forEach((selector) => { const items = descendants(el, selector); if (items.length) reveal(items, items[0].parentElement ?? el); });
            cardSelectors.forEach((selector) => { const items = descendants(el, selector); if (items.length) reveal(items, items[0].parentElement ?? el, { y: mobile ? 10 : 14, scale: 0.99 }); });
          };

          const hero = section("lactation-hero");
          if (hero) {
            const copy = hero.querySelector<HTMLElement>(".grid > div:first-child");
            const image = hero.querySelector<HTMLElement>(".grid > div:last-child");
            if (copy) {
              const children = blockChildren(copy);
              // Sequence the body paragraphs individually while keeping CTA buttons together.
              const paragraphs = descendants(copy, ".space-y-2\\.5 > p");
              const ctas = copy.querySelector<HTMLElement>(".flex.flex-wrap");
              reveal([children[0], children[1], children[2]], hero, { x: mobile ? 0 : -distance, y: mobile ? 8 : 6 });
              if (paragraphs.length) reveal(paragraphs, hero, { x: mobile ? 0 : -distance / 2, y: 8 });
              reveal([ctas, children.at(-1)], hero, { y: 8 });
            }
            if (image) reveal([image], hero, { y: 12, scale: 0.99 });
          }

          const intro = section("lactation-intro");
          if (intro) {
            const grid = intro.querySelector<HTMLElement>(".lactation-reveal > .grid");
            const cols = grid ? blockChildren(grid) : [];
            if (cols[0]) reveal(blockChildren(cols[0]), intro, { x: mobile ? 0 : -distance, y: 7 });
            if (cols[1]) {
              const heading = cols[1].querySelector<HTMLElement>("h3"); if (heading) reveal([heading], intro);
              const rows = descendants(cols[1], "dl > div"); if (rows.length) reveal(rows, intro);
            }
            if (cols[2]) reveal([cols[2]], intro, { x: mobile ? 0 : distance, y: 7, scale: 0.99 });
          }

          const covers = section("lactation-covers");
          if (covers) {
            const head = covers.querySelector<HTMLElement>(".grid"); if (head) reveal(blockChildren(head), covers, { y: 10 });
            const cards = descendants(covers, "article"); if (cards.length) reveal(cards, cards[0].parentElement ?? covers, { y: mobile ? 10 : 15, scale: 0.99 });
            const note = covers.querySelector<HTMLElement>(".mt-6.flex"); if (note) reveal([note], covers, { y: 8 });
          }

          editorial("lactation-latching", ".grid > div:first-child", ".grid > div:last-child > :first-child", ["dl > div"], [".grid > div:last-child > div"]);
          editorial("lactation-supply", ".grid > div:first-child", ".grid > div:last-child", ["ol > li"], [".grid > div:first-child > div.rounded-2xl"]);

          const births = section("lactation-birth-experiences");
          if (births) {
            const head = births.querySelector<HTMLElement>(".grid"); if (head) reveal(blockChildren(head), births, { y: 10 });
            const cards = descendants(births, "article"); if (cards.length) reveal(cards, cards[0].parentElement ?? births, { y: mobile ? 10 : 15, scale: 0.99 });
            const note = births.querySelector<HTMLElement>(".mt-6.flex"); if (note) reveal([note], births, { y: 8 });
          }

          editorial("lactation-pumping", ".grid > div:first-child > div:first-child", ".grid > div:first-child [data-lactation-image], .grid > div:first-child [role='img'][aria-label]", [], [".grid > div:last-child article"]);
          const timeline = section("lactation-timeline");
          if (timeline) {
            const head = timeline.querySelector<HTMLElement>(".grid"); if (head) reveal(blockChildren(head), timeline, { y: 10 });
            const cards = descendants(timeline, "article");
            if (cards.length) {
              const markers = cards.map((card) => card.querySelector<HTMLElement>("span[aria-hidden='true']"));
              reveal(markers, cards[0].parentElement ?? timeline, { y: 8, scale: 0.96 });
              reveal(cards, cards[0].parentElement ?? timeline, { y: mobile ? 10 : 15, scale: 0.99 });
            }
            const close = timeline.querySelector<HTMLElement>(".mt-6.rounded-2xl"); if (close) reveal([close], timeline, { y: 8 });
          }

          const consultation = section("lactation-first-consultation");
          if (consultation) {
            const grid = consultation.querySelector<HTMLElement>(".grid"); const cols = grid ? blockChildren(grid) : [];
            if (cols[0]) reveal([cols[0].querySelector("[data-lactation-image]"), cols[0].querySelector("[role='img'][aria-label]")].filter(Boolean), consultation, { x: mobile ? 0 : -distance, y: 7, scale: 0.99 });
            if (cols[0]) { const bring = cols[0].querySelector<HTMLElement>(".rounded-2xl"); if (bring) { reveal([bring.querySelector("h3")], bring); const items = descendants(bring, "li"); if (items.length) reveal(items, bring); reveal([bring.querySelector("p")], bring); } }
            if (cols[1]) { const introItems = blockChildren(cols[1]).filter((node) => !node.matches(".mt-8")); reveal(introItems, cols[1], { x: mobile ? 0 : distance, y: 7 }); const steps = descendants(cols[1], "[data-consultation-step], ol > li"); if (steps.length) reveal(steps, steps[0].parentElement ?? cols[1]); reveal([cols[1].querySelector(":scope > div.mt-6")], cols[1]); }
          }

          const clinician = section("lactation-clinician");
          if (clinician) {
            const grid = clinician.querySelector<HTMLElement>(".lactation-reveal > .grid"); const cols = grid ? blockChildren(grid) : [];
            if (cols[0]) reveal(blockChildren(cols[0]), clinician, { x: mobile ? 0 : -distance, y: 7 });
            if (cols[1]) {
              const portrait = cols[1].querySelector<HTMLElement>(".grid > div:first-child"); const profile = cols[1].querySelector<HTMLElement>(".grid > div:last-child");
              if (portrait) reveal([portrait], clinician, { x: mobile ? 0 : -distance, y: 7, scale: 0.99 });
              if (profile) reveal(blockChildren(profile), clinician, { x: mobile ? 0 : distance, y: 7 });
            }
            const support = clinician.querySelector<HTMLElement>(".mt-10"); if (support) { const title = support.querySelector<HTMLElement>("h3"); if (title) reveal([title], clinician); const cards = descendants(support, "article"); if (cards.length) reveal(cards, cards[0].parentElement ?? clinician, { y: mobile ? 10 : 14, scale: 0.99 }); }
          }

          const safety = section("lactation-safety");
          if (safety) {
            const introBlock = safety.querySelector<HTMLElement>(".max-w-2xl"); if (introBlock) reveal(blockChildren(introBlock), safety, { y: 8 });
            const cards = descendants(safety, ".mt-8.grid > article, .mt-5.grid > div"); cards.forEach((card, index) => reveal([card], safety, { x: !mobile && index % 2 === 0 ? -8 : !mobile ? 8 : 0, y: 10, scale: 0.99 }));
          }

          const faq = section("lactation-faq");
          if (faq) {
            const introBlock = faq.querySelector<HTMLElement>(".container-birthwave > div:first-child"); const media = introBlock?.querySelector<HTMLElement>("figure");
            if (introBlock) reveal(blockChildren(introBlock).filter((child) => child !== media), faq, { x: mobile ? 0 : -distance, y: 7 });
            if (media) reveal([media], faq, { x: mobile ? 0 : distance, y: 7, scale: 0.99 });
            const rows = descendants(faq, "details:not([hidden])"); if (rows.length) reveal(rows, rows[0].parentElement ?? faq, { y: 8 });
          }

          const enquiry = section("lactation-enquiry");
          if (enquiry) {
            const wrap = enquiry.querySelector<HTMLElement>(".lactation-reveal"); const layout = wrap?.querySelector<HTMLElement>(".grid");
            const panels = layout ? blockChildren(layout) : [];
            if (panels[0]) reveal([panels[0]], enquiry, { x: mobile ? 0 : -distance, y: 8 });
            if (panels[1]) reveal([panels[1]], enquiry, { x: mobile ? 0 : distance, y: 8 });
          }
        });
        return () => {
          observers.forEach((observer) => observer.disconnect());
          animations.forEach((animation) => animation.cancel());
          pendingTargets.forEach((target) => {
            target.style.opacity = "";
            target.style.transform = "";
            target.style.willChange = "";
            delete target.dataset.lactationMotionDone;
          });
          pendingTargets.clear();
          responsive.revert();
        };
      }
      if (page === "postpartum-care") {
        const tweens: gsap.core.Tween[] = [];
        const observers: MutationObserver[] = [];
        const revealObservers: IntersectionObserver[] = [];
        const motionTargets = new Set<HTMLElement>();
        const responsive = gsap.matchMedia();
        responsive.add({ isMobile: "(max-width: 767px)", isDesktop: "(min-width: 768px)" }, (context) => {
          const mobile = Boolean(context.conditions?.isMobile);
          const side = mobile ? 0 : 18;
          const stagger = mobile ? 0.055 : 0.085;
          const reveal = (targets: Element[], trigger?: Element, from: gsap.TweenVars = {}) => {
            const eligible = targets.filter((target) => target instanceof HTMLElement && target.getBoundingClientRect().bottom >= 0 && !(target as HTMLElement).dataset.postpartumMotionDone);
            if (!eligible.length) return;
            eligible.forEach((target) => {
              (target as HTMLElement).dataset.postpartumMotionDone = "true";
              motionTargets.add(target as HTMLElement);
            });
            gsap.set(eligible, { autoAlpha: 0, y: mobile ? 12 : 16, ...from });
            const triggerTarget = trigger instanceof HTMLElement ? trigger : eligible[0];
            const observer = new IntersectionObserver(([entry]) => {
              if (!entry.isIntersecting) return;
              observer.disconnect();
              tweens.push(gsap.to(eligible, {
                autoAlpha: 1, x: 0, y: 0, scale: 1, duration: mobile ? 0.48 : 0.6, stagger,
                ease: "power2.out", clearProps: "transform,opacity,visibility",
              }));
            }, { threshold: 0, rootMargin: `0px 0px -${Math.round(window.innerHeight * 0.16)}px 0px` });
            revealObservers.push(observer);
            observer.observe(triggerTarget);
          };
          const byId = (id: string) => root.querySelector<HTMLElement>(`#${id}`);
          const revealCards = (el: HTMLElement, selector = "article") => {
            const cards = Array.from(el.querySelectorAll<HTMLElement>(`.postpartum-reveal ${selector}`));
            if (cards.length) reveal(cards, cards[0].parentElement ?? el, { y: mobile ? 12 : 16, scale: 0.99 });
          };

          // Hero markup has no reveal wrapper and is sequenced explicitly.
          const hero = byId("postpartum-hero");
          const heroCopy = hero?.querySelector<HTMLElement>(".grid > div:first-child");
          const heroImage = hero?.querySelector<HTMLElement>(".grid > div:last-child");
          if (heroCopy) {
            const children = Array.from(heroCopy.children) as HTMLElement[];
            reveal(children, hero ?? undefined, { x: mobile ? 0 : -side, y: mobile ? 12 : 8 });
          }
          if (heroImage) reveal([heroImage], hero ?? undefined, { y: 14, scale: 0.99 });

          const intro = byId("postpartum-intro");
          if (intro) {
            const grid = intro.querySelector<HTMLElement>(".postpartum-reveal > .grid");
            const cols = grid ? Array.from(grid.children) as HTMLElement[] : [];
            if (cols[0]) reveal(Array.from(cols[0].children), intro, { x: mobile ? 0 : -side, y: mobile ? 12 : 8 });
            if (cols[1]?.children[0]) reveal([cols[1].children[0]], intro, { x: mobile ? 0 : side, y: mobile ? 12 : 8 });
            if (cols[2]) reveal([cols[2]], intro, { x: mobile ? 0 : side, y: mobile ? 12 : 8 });
            if (cols[1]) reveal(Array.from(cols[1].querySelectorAll<HTMLElement>("dl > div")), intro);
          }

          const covers = byId("postpartum-covers");
          if (covers) {
            const grid = covers.querySelector<HTMLElement>(".postpartum-reveal > .grid");
            if (grid) reveal(Array.from(grid.children), covers);
            revealCards(covers);
            const closing = covers.querySelector<HTMLElement>(".postpartum-reveal > .mt-6");
            if (closing) reveal([closing], covers);
          }

          const recovery = byId("postpartum-recovery");
          if (recovery) {
            const introBlock = recovery.querySelector<HTMLElement>(".postpartum-reveal > .max-w-2xl");
            if (introBlock) reveal(Array.from(introBlock.children), recovery);
            revealCards(recovery);
            const shared = recovery.querySelector<HTMLElement>(".postpartum-reveal > .mt-6");
            if (shared) reveal([shared], recovery);
          }

          const pelvic = byId("postpartum-pelvic-rehab");
          if (pelvic) {
            const cols = Array.from(pelvic.querySelectorAll<HTMLElement>(".postpartum-reveal > .grid > div"));
            if (cols[0]) reveal([cols[0].children[0], cols[0].querySelector("figure")].filter(Boolean) as Element[], pelvic, { x: mobile ? 0 : -side, y: mobile ? 12 : 8 });
            if (cols[1]) reveal(Array.from(cols[1].querySelectorAll("ol > li")), pelvic, { x: mobile ? 0 : side, y: mobile ? 12 : 8 });
            const guidance = pelvic.querySelector<HTMLElement>(".postpartum-reveal > .grid > .lg\\:col-span-full");
            if (guidance) reveal(Array.from(guidance.children), pelvic);
          }

          const feeding = byId("postpartum-breastfeeding");
          if (feeding) {
            const cols = Array.from(feeding.querySelectorAll<HTMLElement>(".postpartum-reveal > .grid > div"));
            if (cols[0]) {
              const copy = Array.from(cols[0].children).filter((node) => node.tagName !== "DL");
              reveal(copy, feeding, { x: mobile ? 0 : -side, y: mobile ? 12 : 8 });
              reveal(Array.from(cols[0].querySelectorAll("dl > div")), feeding);
            }
            if (cols[1]) reveal(Array.from(cols[1].children), feeding, { x: mobile ? 0 : side, y: mobile ? 12 : 8 });
          }

          const emotional = byId("postpartum-emotional");
          if (emotional) {
            const introGrid = emotional.querySelector<HTMLElement>(".postpartum-reveal > .grid");
            if (introGrid) reveal(Array.from(introGrid.children), emotional);
            revealCards(emotional);
            const note = emotional.querySelector<HTMLElement>(".postpartum-reveal > .mt-5");
            if (note) reveal([note], emotional);
          }

          const safety = byId("postpartum-safety");
          if (safety) {
            const introBlock = safety.querySelector<HTMLElement>(".postpartum-reveal > .max-w-2xl");
            if (introBlock) reveal(Array.from(introBlock.children), safety);
            const cards = Array.from(safety.querySelectorAll<HTMLElement>(".safetyCard"));
            cards.forEach((card, index) => reveal([card], safety, { y: mobile ? 12 : 16, x: !mobile && index === 0 ? -8 : !mobile ? 8 : 0 }));
          }

          const timeline = byId("postpartum-timeline");
          if (timeline) {
            const introGrid = timeline.querySelector<HTMLElement>(".postpartum-reveal > .grid");
            if (introGrid) reveal(Array.from(introGrid.children), timeline);
            revealCards(timeline);
            const individual = timeline.querySelector<HTMLElement>(".postpartum-reveal > .mt-6");
            if (individual) reveal([individual], timeline);
          }

          const consultation = byId("postpartum-first-consultation");
          if (consultation) {
            const grid = consultation.querySelector<HTMLElement>(".postpartum-reveal > .grid");
            const cols = grid ? Array.from(grid.children) as HTMLElement[] : [];
            const bringCard = cols[0]?.querySelector<HTMLElement>(".rounded-2xl.bg-white");
            if (cols[0]) {
              const photo = cols[0].querySelector<HTMLElement>("[data-postpartum-image], [role='img']");
              if (photo) reveal([photo], consultation, { x: mobile ? 0 : -side, y: mobile ? 12 : 8 });
            }
            if (bringCard) {
              const title = bringCard.querySelector<HTMLElement>("h3");
              if (title) reveal([title], consultation);
              reveal(Array.from(bringCard.querySelectorAll("ul > li")), consultation);
              const note = bringCard.querySelector<HTMLElement>("p.mt-4");
              if (note) reveal([note], consultation);
            }
            if (cols[1]) {
              const introItems = Array.from(cols[1].children).filter((node) => node.tagName !== "OL" && !node.classList.contains("mt-6"));
              reveal(introItems, consultation, { x: mobile ? 0 : side, y: mobile ? 12 : 8 });
              reveal(Array.from(cols[1].querySelectorAll("ol > li")), consultation);
              const cta = cols[1].querySelector<HTMLElement>(":scope > div.mt-6");
              if (cta) reveal([cta], consultation);
            }
          }

          const team = byId("postpartum-clinician");
          if (team) {
            const spotlight = team.querySelector<HTMLElement>(".postpartum-reveal > .grid");
            const cols = spotlight ? Array.from(spotlight.children) as HTMLElement[] : [];
            if (cols[0]) reveal(Array.from(cols[0].children), team, { x: mobile ? 0 : -side, y: mobile ? 12 : 8 });
            const portrait = cols[1]?.querySelector<HTMLElement>(".grid > div:first-child");
            const details = cols[1]?.querySelector<HTMLElement>(".grid > div:last-child");
            if (portrait) reveal([portrait], team, { x: mobile ? 0 : -side, y: mobile ? 12 : 8 });
            if (details) reveal(Array.from(details.children), team, { x: mobile ? 0 : side, y: mobile ? 12 : 8 });
            const teamCards = Array.from(team.querySelectorAll<HTMLElement>(".postpartum-reveal > .mt-10 > .mt-5 > *"));
            if (teamCards.length) reveal(teamCards, teamCards[0].parentElement ?? team);
          }

          const faq = byId("postpartum-faq");
          if (faq) {
            const introBlock = faq.querySelector<HTMLElement>("[class*='faqIntro']");
            const media = introBlock?.querySelector<HTMLElement>("[class*='faqMedia']");
            if (introBlock) reveal(Array.from(introBlock.children).filter((node) => node !== media), faq, { x: mobile ? 0 : -side, y: mobile ? 12 : 8 });
            if (media) reveal([media], faq, { x: mobile ? 0 : -side, y: mobile ? 12 : 8 });
            const list = faq.querySelector<HTMLElement>("[class*='accordion']");
            const syncFaqRows = () => {
              const visible = list ? Array.from(list.querySelectorAll<HTMLElement>("details:not([hidden])")).filter((row) => !row.dataset.postpartumMotionDone) : [];
              if (visible.length) reveal(visible, visible[0]);
            };
            syncFaqRows();
            if (list) {
              const observer = new MutationObserver(syncFaqRows);
              observer.observe(list, { subtree: true, attributes: true, attributeFilter: ["hidden"] });
              observers.push(observer);
            }
          }

          const enquiry = byId("postpartum-enquiry");
          const panels = enquiry ? Array.from(enquiry.querySelectorAll<HTMLElement>(".postpartum-reveal > .grid > div")) : [];
          if (panels.length) reveal(panels, enquiry!);
        });
        return () => {
          tweens.forEach((tween) => tween.kill());
          observers.forEach((observer) => observer.disconnect());
          revealObservers.forEach((observer) => observer.disconnect());
          motionTargets.forEach((target) => {
            gsap.set(target, { clearProps: "opacity,visibility,transform" });
            delete target.dataset.postpartumMotionDone;
          });
          responsive.revert();
        };
      }
      if (page === "caesarean-birth") {
        const tweens: gsap.core.Tween[] = [];
        const responsive = gsap.matchMedia();
        responsive.add({ isMobile: "(max-width: 767px)", isDesktop: "(min-width: 768px)" }, (context) => {
          const mobile = Boolean(context.conditions?.isMobile);
          const distance = mobile ? 12 : 20;
          const stagger = mobile ? 0.055 : 0.085;
          const reveal = (targets: Element[], trigger?: Element, from: gsap.TweenVars = {}) => {
            const eligible = targets.filter((target) => target instanceof HTMLElement && target.getBoundingClientRect().bottom >= 0);
            if (!eligible.length) return;
            tweens.push(gsap.fromTo(eligible, { autoAlpha: 0, y: mobile ? 13 : 18, ...from }, {
              autoAlpha: 1, x: 0, y: 0, scale: 1, duration: mobile ? 0.5 : 0.62, stagger,
              ease: "power2.out", clearProps: "transform,opacity,visibility",
              scrollTrigger: { trigger: trigger ?? eligible[0], start: "top 84%", once: true },
            }));
          };
          const section = (id: string) => root.querySelector<HTMLElement>(`#${id}`);
          const rows = (el: Element | null) => el ? Array.from(el.querySelectorAll<HTMLElement>(":scope .caesarean-birth-reveal > div > div > div > article, .caesarean-birth-reveal > div > article")) : [];

          // Hero owns its own timeline, including copy sequence and image settle.
          const editorial = ["caesarean-understanding", "caesarean-preparation", "caesarean-recovery", "caesarean-consultation"];
          editorial.forEach((id) => {
            const el = section(id);
            const grid = el?.querySelector<HTMLElement>(".caesarean-birth-reveal > .grid");
            if (!el || !grid) return;
            const columns = Array.from(grid.children) as HTMLElement[];
            if (columns.length > 1) {
              reveal(Array.from(columns[0].querySelector("header")?.children ?? []), el, { x: mobile ? 0 : -distance, y: mobile ? 13 : 8 });
              const right = columns[1];
              const intro = id === "caesarean-understanding" ? Array.from(right.querySelector(".space-y-3")?.children ?? []) : [];
              if (intro.length) reveal(intro, el, { x: mobile ? 0 : distance, y: mobile ? 13 : 8 });
              const cards = rows(el);
              if (cards.length) reveal(cards, cards[0].parentElement ?? el);
              const note = right.querySelector<HTMLElement>("p.mt-8, .mt-8.rounded-sm");
              if (note) reveal([note], el);
              const cta = right.querySelector<HTMLElement>(".mt-8:has(> a), .mt-8:has(> button)");
              if (cta) reveal([cta], el);
            } else {
              const cards = rows(el);
              if (cards.length) reveal(cards, cards[0].parentElement ?? el);
            }
          });

          ["caesarean-considerations", "caesarean-preferences"].forEach((id) => {
            const el = section(id);
            const header = el?.querySelector<HTMLElement>(".caesarean-birth-reveal > header");
            const cards = el ? Array.from(el.querySelectorAll<HTMLElement>(".caesarean-factor-card")) : [];
            if (header) reveal(Array.from(header.children), el!);
            if (cards.length) reveal(cards, cards[0].parentElement ?? el!);
            const note = el?.querySelector<HTMLElement>(".caesarean-birth-reveal > p.mt-8");
            if (note) reveal([note], el!);
          });

          const during = section("caesarean-during");
          const duringHeader = during?.querySelector<HTMLElement>(".caesarean-birth-reveal > header");
          if (duringHeader) reveal(Array.from(duringHeader.children), during!);
          if (during) {
            const cards = rows(during);
            if (cards.length) reveal(cards, cards[0].parentElement ?? during);
            const note = during.querySelector<HTMLElement>(".caesarean-birth-reveal > p.mt-8");
            if (note) reveal([note], during);
          }

          const clinician = section("caesarean-clinician");
          const clinicianGrid = clinician?.querySelector<HTMLElement>(".caesarean-birth-reveal > div");
          if (clinicianGrid && clinician) {
            const [portrait, details] = Array.from(clinicianGrid.children) as HTMLElement[];
            if (portrait) reveal([portrait], clinician, { x: mobile ? 0 : -distance, y: mobile ? 13 : 8 });
            if (details) {
              const header = details.querySelector("header");
              if (header) reveal(Array.from(header.children), clinician, { x: mobile ? 0 : distance, y: mobile ? 13 : 8 });
              const bio = details.querySelector<HTMLElement>(".mt-6.space-y-3\\.5");
              if (bio) reveal([bio], clinician);
              const ctas = details.querySelector<HTMLElement>(".mt-8.flex");
              if (ctas) reveal([ctas], clinician);
            }
          }

          const faq = section("caesarean-faq");
          if (faq) {
            const intro = faq.querySelector<HTMLElement>(".faqIntro");
            const media = intro?.querySelector<HTMLElement>("figure");
            const introChildren = intro ? Array.from(intro.children).filter((child) => child !== media) : [];
            if (introChildren.length) reveal(introChildren, faq, { x: mobile ? 0 : -distance, y: mobile ? 13 : 8 });
            if (media) reveal([media], faq, { x: mobile ? 0 : -distance, y: mobile ? 13 : 8 });
            const list = faq.querySelector<HTMLElement>(".accordion");
            const visibleRows = list ? Array.from(list.querySelectorAll<HTMLElement>("details:not([hidden])")) : [];
            if (visibleRows.length) reveal(visibleRows, list ?? faq);
            if (list) {
              const more = list.querySelector<HTMLButtonElement>("button[aria-controls]");
              more?.addEventListener("click", () => {
                requestAnimationFrame(() => {
                  const newlyVisible = Array.from(list.querySelectorAll<HTMLElement>("details:not([hidden])")).filter((row) => !row.dataset.motionShown);
                  newlyVisible.forEach((row) => { row.dataset.motionShown = "true"; });
                  if (newlyVisible.length) reveal(newlyVisible, newlyVisible[0]);
                });
              });
            }
          }

          const enquiry = section("caesarean-enquiry");
          const panels = enquiry ? Array.from(enquiry.querySelectorAll<HTMLElement>(".caesarean-birth-reveal > div > div > div")) : [];
          if (panels.length) reveal(panels, enquiry!);

          const related = section("caesarean-related-care");
          const relatedHeader = related?.querySelector<HTMLElement>(".carouselHeader");
          if (relatedHeader) reveal(Array.from(relatedHeader.querySelector("header")?.children ?? []), related!);
          const activeCards = related ? Array.from(related.querySelectorAll<HTMLElement>(".slick-slide:not(.slick-cloned):not([aria-hidden='true']) .card")) : [];
          if (activeCards.length) reveal(activeCards, related!);
        });
        return () => { tweens.forEach((tween) => tween.kill()); responsive.revert(); };
      }
      if (page === "normal-birth-delivery") {
        const tweens: gsap.core.Tween[] = [];
        const responsive = gsap.matchMedia();
        responsive.add({ isMobile: "(max-width: 767px)", isDesktop: "(min-width: 768px)" }, (context) => {
          const mobile = Boolean(context.conditions?.isMobile);
          const distance = mobile ? 14 : 22;
          const stagger = mobile ? 0.065 : 0.1;
          const reveal = (targets: Element[], vars: gsap.TweenVars = {}, trigger?: Element) => {
            const eligible = targets.filter((target) => target instanceof HTMLElement && target.getBoundingClientRect().bottom >= 0);
            if (!eligible.length) return;
            tweens.push(gsap.fromTo(eligible, { autoAlpha: 0, y: distance, ...vars }, {
              autoAlpha: 1, x: 0, y: 0, scale: 1, duration: 0.66, stagger,
              ease: "power2.out", clearProps: "transform,opacity,visibility",
              scrollTrigger: { trigger: trigger ?? eligible[0], start: "top 82%", once: true },
            }));
          };
          const sections = Array.from(root.querySelectorAll<HTMLElement>(`section:not(#${hero})`));
          sections.forEach((section) => {
            const id = section.id;
            const grids = Array.from(section.querySelectorAll<HTMLElement>(".container-birthwave > .grid"));
            const heading = section.querySelector<HTMLElement>("h2");

            if (id === "nbd-journey") {
              const revealRoot = section.querySelector<HTMLElement>(".normal-birth-reveal");
              const titleNodes = revealRoot ? Array.from(revealRoot.children).slice(0, 2) : [];
              if (titleNodes.length) reveal(titleNodes, { y: 12 }, section);
              const compositions = revealRoot ? Array.from(revealRoot.children).slice(2) : [];
              compositions.forEach((composition, index) => {
                const image = composition.querySelector<HTMLElement>("[data-nbd-image]");
                const copy = composition.querySelector<HTMLElement>(".flex.flex-col");
                if (image) reveal([image], { x: mobile ? 0 : (index % 2 === 0 ? -distance : distance), y: mobile ? distance : 8, scale: 0.99 }, section);
                if (copy) reveal([copy], { x: mobile ? 0 : (index % 2 === 0 ? distance : -distance), y: mobile ? distance : 8 }, section);
              });
            }

            if (id === "nbd-understand") {
              const grid = grids[0];
              const columns = grid ? Array.from(grid.children) as HTMLElement[] : [];
              if (columns.length >= 2) {
                reveal(Array.from(columns[0].children), { x: mobile ? 0 : -distance, y: mobile ? distance : 8 }, section);
                const image = columns[0].querySelector<HTMLElement>("[data-nbd-image]");
                if (image) reveal([image], { x: mobile ? 0 : distance, y: mobile ? distance : 8, scale: 0.99 }, section);
                reveal(Array.from(columns[1].children), { x: mobile ? 0 : distance, y: mobile ? distance : 8 }, section);
              }
            }

            const editorialGrid = grids[0];
            if (["nbd-options", "nbd-preparation", "nbd-comfort", "nbd-medical-support", "nbd-delivery-plan"].includes(id) && editorialGrid) {
              const children = Array.from(editorialGrid.children) as HTMLElement[];
              const figure = children.find((child) => child.tagName === "FIGURE");
              if (id === "nbd-preparation" || id === "nbd-comfort" || id === "nbd-medical-support") {
                const copy = children.find((child) => child !== figure);
                if (copy) reveal([copy], { y: 12 }, section);
                if (figure) reveal([figure], { x: mobile ? 0 : distance, y: mobile ? distance : 8, scale: 0.99 }, section);
              } else if (figure && id !== "nbd-options") {
                const copy = children.filter((child) => child !== figure);
                reveal(copy, { x: mobile ? 0 : -distance, y: mobile ? distance : 8 }, section);
                reveal([figure], { x: mobile ? 0 : distance, y: mobile ? distance : 8, scale: 0.99 }, section);
              } else if (id === "nbd-options") {
                const copy = children.filter((child) => child !== figure);
                if (copy.length) reveal(copy, { x: mobile ? 0 : -distance, y: mobile ? distance : 8 }, section);
                if (figure) reveal([figure], { x: mobile ? 0 : distance, y: mobile ? distance : 8, scale: 0.99 }, section);
              } else {
                reveal(children, { x: mobile ? 0 : -distance, y: mobile ? distance : 8 }, section);
              }
            }

            const cardSelector: Record<string, string> = {
              "nbd-options": "ol > li",
              "nbd-preparation": ".container-birthwave > div:nth-child(2) > article",
              "nbd-labour": "#nbd-labour-stages > li",
              "nbd-comfort": ".container-birthwave > div:nth-child(2) > article",
              "nbd-medical-support": ".container-birthwave > div:nth-child(2) > article",
              "nbd-delivery-plan": "ul[role='list'] > li",
              "nbd-warning-signs": ".container-birthwave > div:nth-child(2) > article",
              "nbd-first-hours": ".container-birthwave > div:nth-child(2) > article",
            };
            const selector = cardSelector[id];
            if (selector) {
              const cards = Array.from(section.querySelectorAll<HTMLElement>(selector));
              if (cards.length) reveal(cards, { y: 18, scale: 0.985 }, cards[0].parentElement ?? section);
            }

            if (id === "nbd-consultation") {
              const header = section.querySelector<HTMLElement>(".container-birthwave > header");
              if (header) reveal(Array.from(header.children), { y: 12 }, header);
              const cards = Array.from(section.querySelectorAll<HTMLElement>(".container-birthwave > ol > li"));
              if (cards.length) reveal(cards, { y: 18, scale: 0.985 }, cards[0].parentElement ?? section);
              const checklist = section.querySelector<HTMLElement>(".container-birthwave > div:last-child");
              if (checklist) reveal([checklist], { y: 16 }, section);
            }

            if (id === "nbd-care-team") {
              const children = Array.from(section.querySelector<HTMLElement>(".container-birthwave")?.children ?? []) as HTMLElement[];
              if (children.length >= 3) {
                reveal([children[1]], { x: mobile ? 0 : -distance, y: mobile ? distance : 8 }, section);
                reveal([children[0]], { x: mobile ? 0 : distance, y: mobile ? distance : 8, scale: 0.99 }, section);
                reveal([children[2]], { y: 18 }, section);
              }
            }

            if (id === "nbd-faq") {
              const rows = Array.from(section.querySelectorAll<HTMLElement>("[data-service-faq] details:not([hidden])"));
              if (rows.length) reveal(rows, { y: 12 }, rows[0].parentElement ?? section);
            }

            if (heading && !["nbd-journey", "nbd-understand", "nbd-options", "nbd-preparation", "nbd-comfort", "nbd-medical-support", "nbd-delivery-plan", "nbd-consultation", "nbd-care-team", "nbd-faq"].includes(id)) {
              const header = heading.closest("header") ?? heading.parentElement;
              if (header) reveal(Array.from(header.children), { y: 12 }, header);
            }
          });
          const enquiry = root.querySelector<HTMLElement>("#nbd-enquiry");
          const panels = enquiry ? Array.from(enquiry.querySelectorAll<HTMLElement>(".normal-birth-reveal > div > div")) : [];
          if (panels.length) reveal(panels, { y: 16 }, enquiry!);
          const related = root.querySelector<HTMLElement>("#nbd-related-care");
          const relatedHeader = related?.querySelector<HTMLElement>(".carouselHeader");
          if (relatedHeader) reveal(Array.from(relatedHeader.children), { y: 12 }, relatedHeader);
          const relatedCards = related ? Array.from(related.querySelectorAll<HTMLElement>(".slick-slide:not(.slick-cloned):not([aria-hidden='true']) .card")) : [];
          if (relatedCards.length) {
            const track = relatedCards[0].closest<HTMLElement>(".slick-track");
            if (track) reveal(relatedCards, { y: 18, scale: 0.985 }, related!);
          }
        });
        return () => {
          tweens.forEach((tween) => tween.kill());
          responsive.revert();
        };
      }
      if (page === "vbac") {
        const tweens: gsap.core.Tween[] = [];
        const responsive = gsap.matchMedia();
        responsive.add({ isMobile: "(max-width: 767px)", isDesktop: "(min-width: 768px)" }, (context) => {
          const mobile = Boolean(context.conditions?.isMobile);
          const distance = mobile ? 12 : 20;
          const stagger = mobile ? 0.055 : 0.085;
          const sections = Array.from(root.querySelectorAll<HTMLElement>(`section:not(#${hero})`));
          const getSection = (id: string) => sections.find((item) => item.id === id) ?? null;
          const reveal = (targets: Element[], trigger?: Element, from: gsap.TweenVars = {}) => {
            const eligible = targets.filter((target) => target instanceof HTMLElement && target.getBoundingClientRect().bottom >= 0);
            if (!eligible.length) return;
            tweens.push(gsap.fromTo(eligible, { autoAlpha: 0, y: mobile ? 12 : 18, ...from }, {
              autoAlpha: 1, x: 0, y: 0, scale: 1, duration: mobile ? 0.5 : 0.62, stagger,
              ease: "power2.out", clearProps: "transform,opacity,visibility",
              scrollTrigger: { trigger: trigger ?? eligible[0], start: "top 84%", once: true },
            }));
          };
          const header = (el: HTMLElement | null) => {
            const heading = el?.querySelector<HTMLElement>("h2");
            const content = heading?.parentElement;
            if (!content || !el) return;
            const children = Array.from(content.children);
            reveal(el.id === "vbac-planning" ? children.slice(0, 3) : children, el);
          };
          const cards = (el: HTMLElement | null, selector: string) => {
            const items = el ? Array.from(el.querySelectorAll<HTMLElement>(selector)) : [];
            if (items.length) reveal(items, items[0].parentElement ?? el!);
          };

          const story = getSection("vbac-story");
          const storyGrid = story?.querySelector<HTMLElement>(".vbac-reveal > .grid");
          if (story && storyGrid) {
            const [visual, copy] = Array.from(storyGrid.children) as HTMLElement[];
            if (visual) reveal([visual], story, { x: mobile ? 0 : -distance, y: mobile ? 12 : 8, scale: 0.99 });
            if (copy) {
              const narrative = Array.from(copy.children).filter((child) => !child.matches(".mt-8.grid"));
              reveal(narrative, story, { x: mobile ? 0 : distance, y: mobile ? 12 : 8 });
            }
            cards(story, ".mt-8.grid > article");
          }

          const conversation = getSection("vbac-conversation");
          header(conversation);
          cards(conversation, ".mt-10.grid > article");

          const benefits = getSection("vbac-benefits-risks");
          header(benefits);
          cards(benefits, ".mt-10.grid > div");
          const benefitClose = benefits?.querySelector<HTMLElement>(".mt-12.max-w-2xl");
          if (benefitClose) reveal(Array.from(benefitClose.children), benefits!);

          ["vbac-assessment", "vbac-planning"].forEach((id) => {
            const el = getSection(id);
            header(el);
            cards(el, id === "vbac-planning"
              ? ".mt-8.divide-y > div"
              : ".mt-14.grid > article");
            if (id === "vbac-planning") {
              const image = el?.querySelector<HTMLElement>("[data-vbac-image]");
              if (image) reveal([image], el!, { x: mobile ? 0 : distance, y: mobile ? 12 : 8, scale: 0.99 });
            }
          });

          const firstVisit = getSection("vbac-first-visit");
          header(firstVisit);
          const timeline = firstVisit?.querySelector<HTMLElement>(".relative.mt-12");
          const line = timeline?.querySelector<HTMLElement>(":scope > div");
          if (line) reveal([line], firstVisit!, { scale: 0.98 });
          cards(firstVisit, ".vbac-reveal [data-service-motion-card]");
          const firstVisitCta = firstVisit?.querySelector<HTMLElement>(".mt-12.flex");
          if (firstVisitCta) reveal([firstVisitCta], firstVisit!);

          const clinician = getSection("vbac-clinician");
          const clinicianGrid = clinician?.querySelector<HTMLElement>(".vbac-reveal > div");
          if (clinician && clinicianGrid) {
            const [portrait, details] = Array.from(clinicianGrid.children) as HTMLElement[];
            if (portrait) reveal([portrait], clinician, { x: mobile ? 0 : -distance, y: mobile ? 12 : 8 });
            if (details) {
              const intro = Array.from(details.children).slice(0, 2);
              if (intro.length) reveal(intro, clinician, { x: mobile ? 0 : distance, y: mobile ? 12 : 8 });
              const clinicianDetails = details.querySelector<HTMLElement>(".mt-6.border-l-2");
              if (clinicianDetails) reveal([clinicianDetails], clinician);
              const bio = details.querySelector<HTMLElement>(".mt-5.space-y-3");
              if (bio) reveal(Array.from(bio.children), clinician);
              const cta = details.querySelector<HTMLElement>(".mt-8.flex");
              if (cta) reveal([cta], clinician);
            }
          }

          const changes = getSection("vbac-plan-changes");
          const centered = changes?.querySelector<HTMLElement>(".vbac-reveal");
          if (centered) reveal(Array.from(centered.children), changes!);

          const practical = getSection("vbac-practical");
          header(practical);
          cards(practical, ".mt-10.grid > div");

          const faq = getSection("vbac-faq");
          if (faq) {
            const intro = faq.querySelector<HTMLElement>(".faqIntro");
            const media = intro?.querySelector<HTMLElement>("figure");
            const introCopy = intro ? Array.from(intro.children).filter((child) => child !== media) : [];
            if (introCopy.length) reveal(introCopy, faq, { x: mobile ? 0 : -distance, y: mobile ? 12 : 8 });
            if (media) reveal([media], faq, { x: mobile ? 0 : distance, y: mobile ? 12 : 8 });
            const list = faq.querySelector<HTMLElement>(".accordion");
            const rows = list ? Array.from(list.querySelectorAll<HTMLElement>("details:not([hidden])")) : [];
            if (rows.length) reveal(rows, list ?? faq, { y: mobile ? 10 : 14 });
          }

          const enquiry = getSection("vbac-enquiry");
          const panels = enquiry ? Array.from(enquiry.querySelectorAll<HTMLElement>(".vbac-reveal > div > div")) : [];
          if (panels.length) reveal(panels, enquiry!);

          const related = getSection("vbac-related-care");
          const relatedHeader = related?.querySelector<HTMLElement>(".carouselHeader");
          if (relatedHeader) reveal(Array.from(relatedHeader.children), related!);
          const relatedCards = related ? Array.from(related.querySelectorAll<HTMLElement>(".slick-slide:not(.slick-cloned) .card")) : [];
          if (related && relatedCards.length) reveal(relatedCards, related);
        });
        return () => {
          tweens.forEach((tween) => tween.kill());
          responsive.revert();
        };
      }
      if (page === "newborn-pediatric-care") {
        const animations: Animation[] = [];
        const observers: IntersectionObserver[] = [];
        const pendingTargets = new Set<HTMLElement>();
        const responsive = gsap.matchMedia();
        responsive.add({ isMobile: "(max-width: 767px)", isDesktop: "(min-width: 768px)" }, (context) => {
          const mobile = Boolean(context.conditions?.isMobile);
          const distance = mobile ? 0 : 14;
          const stagger = mobile ? 0.045 : 0.065;
          const revealOrder = new WeakMap<Element, number>();
          const sections = Array.from(root.querySelectorAll<HTMLElement>("section"));
          const reveal = (targets: Element[], trigger: Element, kind: "text" | "media" | "card" | "row" | "panel" = "text") => {
            if (typeof IntersectionObserver === "undefined" || typeof Element.prototype.animate !== "function") return;
            const eligible = targets.filter((target): target is HTMLElement => target instanceof HTMLElement
              && target.getBoundingClientRect().bottom >= 0 && !target.dataset.newbornMotionDone);
            if (!eligible.length) return;
            const order = revealOrder.get(trigger) ?? 0;
            revealOrder.set(trigger, order + 1);
            const y = kind === "card" ? (mobile ? 10 : 14) : (mobile ? 7 : 9);
            const x = kind === "text" || kind === "media" || kind === "panel"
              ? (mobile ? 0 : (eligible[0].getBoundingClientRect().left < innerWidth * 0.45 ? -distance : distance))
              : 0;
            const scale = kind === "media" || kind === "card" || kind === "panel" ? 0.99 : 1;
            const startTransform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
            eligible.forEach((target) => {
              target.dataset.newbornMotionDone = "true";
              target.style.opacity = "0";
              target.style.transform = startTransform;
              target.style.willChange = "opacity, transform";
              pendingTargets.add(target);
            });
            const observer = new IntersectionObserver(([entry]) => {
              if (!entry.isIntersecting) return;
              observer.disconnect();
              eligible.forEach((target, index) => {
                const animation = target.animate([
                  { opacity: 0, transform: startTransform },
                  { opacity: 1, transform: "translate3d(0, 0, 0) scale(1)" },
                ], {
                  duration: (mobile ? 430 : 520) + Math.min(index, 5) * (mobile ? 24 : 36),
                  delay: Math.min(order, 4) * (mobile ? 45 : 60) + index * stagger * 1000,
                  easing: "cubic-bezier(0.25, 0.1, 0.25, 1)",
                  fill: "both",
                });
                animations.push(animation);
                animation.onfinish = () => {
                  target.style.opacity = "";
                  target.style.transform = "";
                  target.style.willChange = "";
                  pendingTargets.delete(target);
                  animation.cancel();
                };
              });
            }, { threshold: 0, rootMargin: "0px 0px -10% 0px" });
            observer.observe(trigger);
            observers.push(observer);
          };
          const revealSiblings = (nodes: Element[], kind: "text" | "media" | "card" | "row" | "panel", trigger?: Element) => {
            const groups = new Map<Element, Element[]>();
            nodes.forEach((node) => {
              const parent = node.parentElement;
              if (!parent) return;
              const group = groups.get(parent) ?? [];
              group.push(node);
              groups.set(parent, group);
            });
            groups.forEach((group, parent) => reveal(group, trigger ?? parent, kind));
          };
          sections.forEach((section) => {
            if (section.id === "newborn-hero") return; // CareServiceHero owns the hero entrance.
            const container = section.querySelector<HTMLElement>(".container-birthwave");
            if (!container) return;

            if (section.id === "enquiry") {
              const panelGrid = container.querySelector<HTMLElement>(".grid");
              if (panelGrid) Array.from(panelGrid.children).forEach((panel) => reveal([panel], section, "panel"));
              return; // Keep every form control steady while it is used.
            }

            const cardSelector = "[data-service-motion-card], article";
            const cards = Array.from(section.querySelectorAll<HTMLElement>(cardSelector));
            const rows = Array.from(section.querySelectorAll<HTMLElement>("dl > div, ol > li, ul > li, details:not([hidden])"))
              .filter((node) => !node.closest(cardSelector) && !node.closest("form"));

            const media = Array.from(section.querySelectorAll<HTMLElement>("figure, [role='img'], [data-service-motion-image]"))
              .filter((node) => !node.closest(cardSelector));
            const mediaSet = new Set(media);
            const text = Array.from(section.querySelectorAll<HTMLElement>(".eyebrow, h2, h3, p"))
              .filter((node) => !node.closest(cardSelector) && !node.closest("li, dl > div, details, figure, form") && !mediaSet.has(node));
            const textSet = new Set(text);
            const actions = Array.from(section.querySelectorAll<HTMLElement>("a, button"))
              .filter((node) => !node.closest(cardSelector) && !node.closest("form") && !node.closest("details") && !textSet.has(node));

            revealSiblings(text, "text");
            revealSiblings(media, "media");
            revealSiblings(rows, "row");
            revealSiblings(cards, "card");
            revealSiblings(actions, "text");
          });
        });
        return () => {
          observers.forEach((observer) => observer.disconnect());
          animations.forEach((animation) => animation.cancel());
          // React Strict Mode runs setup → cleanup → setup in development.
          // Reset unfinished targets so the fresh setup can observe and reveal them.
          pendingTargets.forEach((node) => {
            node.style.opacity = "";
            node.style.transform = "";
            node.style.willChange = "";
            delete node.dataset.newbornMotionDone;
          });
          pendingTargets.clear();
          responsive.revert();
        };
      }
      if (page !== "natural-birth") return;
      const tweens: gsap.core.Tween[] = [];
      const naturalResponsive = gsap.matchMedia();
      naturalResponsive.add({ isMobile: "(max-width: 767px)", isDesktop: "(min-width: 768px)" }, (context) => {
        const mobile = Boolean(context.conditions?.isMobile);
        const distance = mobile ? 14 : 22;
        const stagger = mobile ? 0.07 : 0.11;
        const sections = Array.from(root.querySelectorAll<HTMLElement>(`section:not(#${hero})`));
        const reveal = (targets: Element[], vars: gsap.TweenVars = {}, trigger?: Element) => {
          const visibleTargets = targets.filter((target) => target instanceof HTMLElement && target.getBoundingClientRect().bottom >= 0);
          if (!visibleTargets.length) return;
          tweens.push(gsap.fromTo(visibleTargets, { autoAlpha: 0, y: distance, ...vars }, {
            autoAlpha: 1, x: 0, y: 0, scale: 1, duration: 0.68, stagger,
            ease: "power2.out", clearProps: "transform,opacity,visibility",
            scrollTrigger: { trigger: trigger ?? visibleTargets[0], start: "top 82%", once: true },
          }));
        };
        sections.forEach((section) => {
          const wrap = section.querySelector<HTMLElement>(".natural-birth-reveal");
          if (wrap) gsap.set(wrap, { clearProps: "transform,opacity,visibility" });
          const heading = section.querySelector<HTMLElement>("h2");
          const isEditorial = true;
          const image = section.querySelector<HTMLElement>("[data-service-motion-image], [data-nbd-image], [data-hero-figure]");
          const intro = section.querySelector<HTMLElement>("[data-hero-copy]");
          const readingColumn = image?.closest("[data-hero-figure]")
            ? intro
            : image && wrap ? Array.from(wrap.querySelectorAll<HTMLElement>(".grid > div, .grid > figure")).find((el) => el !== image && !el.contains(image)) : null;

          if (isEditorial && image && readingColumn) {
            const copyItems = Array.from(readingColumn.children).filter((el) => !el.contains(image));
            reveal(copyItems, { x: mobile ? 0 : -distance, y: mobile ? distance : 8 }, section);
            reveal([image], { x: mobile ? 0 : distance, y: mobile ? distance : 8, scale: 0.99 }, section);
          } else if (heading && isEditorial) {
            const header = heading.closest("header") ?? heading.parentElement;
            if (header) reveal(Array.from(header.children), { y: 12 }, header);
          } else if (heading) reveal([heading], { y: 12 }, heading);

          const listCards = page === "natural-birth" ? Array.from(section.querySelectorAll<HTMLElement>(
            "[data-service-motion-card], .natural-birth-reveal article, .natural-birth-reveal ol > li, .normal-birth-reveal article, .normal-birth-reveal ol > li, #nbd-options ol > li, #nbd-preparation article, #nbd-labour ol > li, #nbd-comfort article, #nbd-medical-support article, #nbd-delivery-plan ul > li, #nbd-warning-signs article, #nbd-first-hours article, [data-service-faq] details:not([hidden]), [data-service-related-care] li",
          )) : [];
          if (listCards.length) reveal(listCards, { y: 18, scale: 0.985 }, listCards[0].parentElement ?? section);

          if (isEditorial && !image && !heading) {
            const content = wrap ? Array.from(wrap.children) : [];
            if (content.length) reveal(content, { y: 16 }, section);
          }

        });
        const enquiry = root.querySelector<HTMLElement>("#enquiry");
        const enquiryWrap = enquiry?.querySelector<HTMLElement>(".natural-birth-reveal");
        const panels = enquiryWrap ? Array.from(enquiryWrap.querySelectorAll<HTMLElement>(":scope > div > div")) : [];
        if (panels.length) reveal(panels, { y: 16 }, enquiry!);
      });
      return () => {
        tweens.forEach((tween) => tween.kill());
        naturalResponsive.revert();
      };
    });
    return () => mm.revert();
  }, [page, hero, enabled]);
>>>>>>> Stashed changes
  return null;
}
