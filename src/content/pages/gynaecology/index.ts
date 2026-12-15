/**
 * Gynaecology & Women's Wellness — landing page content & placeholder imagery.
 *
 * Single source of truth for all 12 sections on `/services/gynaecology`.
 * All visual slots intentionally use built gradient placeholders (`src: null`)
 * until approved clinic photography is added later.
 */

import { portraitGradient } from "@/components/ui/portrait-gradient";

export interface GynaecologyPlaceholderMedia {
  src: string | null;
  alt: string;
  placeholderLabel: string;
  gradient: string;
  objectPosition?: string;
}

export const gynaecologyImagery: Record<
  "hero" | "understanding" | "conditions" | "firstConsultation" | "visit" | "closing",
  GynaecologyPlaceholderMedia
> = {
  hero: {
    src: "/images/services/EXP04619-200kb.jpg",
    alt: "A clinician speaking with patients during a group health consultation.",
    placeholderLabel: "Hero visual placeholder — photography pending",
    gradient:
      "linear-gradient(145deg, color-mix(in srgb, var(--color-paper-dim) 78%, var(--color-terracotta) 22%), color-mix(in srgb, var(--color-terracotta) 55%, var(--color-paper) 45%))",
  },
  understanding: {
    src: "/images/clinic/writing.webp",
    alt: "A Birthwave doctor listening to a visitor during a women's health consultation",
    placeholderLabel: "Editorial detail — photography pending",
    gradient: portraitGradient(0),
  },
  conditions: {
    src: "/images/services/EXP07540-200kb.jpeg",
    alt: "A gynaecologist reviewing a patient's notes during a consultation.",
    objectPosition: "50% 40%",
    placeholderLabel: "Consultation space — photography pending",
    gradient: portraitGradient(1),
  },
  firstConsultation: {
    src: "/images/clinic/explaining.webp",
    alt: "A gynaecologist explaining care information to a patient.",
    objectPosition: "50% 48%",
    placeholderLabel: "First consultation — photography pending",
    gradient: portraitGradient(2),
  },
  visit: {
    src: "/images/about/section1/frame_0030_2.90s.jpg",
    alt: "The Birthwave clinic exterior and front entrance",
    placeholderLabel: "The Birthwave clinic entrance",
    gradient: portraitGradient(0),
  },
  closing: {
    src: "/images/web-ready/contactus.jpg",
    alt: "The Birthwave clinic lounge with curved seating and warm lighting",
    placeholderLabel: "Closing visual — photography pending",
    gradient:
      "linear-gradient(145deg, color-mix(in srgb, var(--color-paper-dim) 72%, var(--color-sky) 28%), color-mix(in srgb, var(--color-terracotta) 48%, var(--color-paper-dim) 52%))",
  },
};

export const gynaecologyHero = {
  eyebrow: "GYNAECOLOGY & WOMEN'S WELLNESS",
  heading: "Gynaecologist in Nungambakkam, Chennai",
  headingLead: "Your health deserves",
  headingEmphasis: "answers, care and",
  headingTail: "attention.",
  subheadline: "Gynaecology consultations in Nungambakkam, Chennai.",
  body: [
    "Your health is about more than your periods or your plans for pregnancy. From menstrual and hormonal concerns to pelvic health, preventive care and menopause, every stage brings different questions.",
    "At The Birthwave, we provide gynaecological consultations that begin with understanding your symptoms, medical history, concerns and individual health needs.",
    "Whether you're visiting a gynaecologist for the first time, managing an ongoing condition or simply looking for clarity, we're here to help you understand your health and the care options available.",
  ],
  primaryCta: { label: "BOOK A GYNAECOLOGY CONSULTATION", href: "/contact?service=gynaecology#contact-form" },
  secondaryCta: { label: "EXPLORE AREAS OF CARE", href: "#gynaecology-care-areas" },
  location: "The Birthwave · Nungambakkam, Chennai · By appointment",
} as const;

export const gynaecologyWho = {
  eyebrow: "A PLACE TO BEGIN",
  heading: "You don't need to wait until something feels serious.",
  intro: [
    "Changes in your periods, pelvic discomfort, hormonal symptoms or questions about your reproductive health can sometimes be difficult to understand.",
    "You might wonder whether what you're experiencing is normal, whether it needs medical attention or whether you should simply wait and see.",
    "A gynaecology consultation gives you an opportunity to discuss those questions, understand possible causes and decide what to do next.",
  ],
  listHeading: "A consultation may be helpful if:",
  points: [
    { icon: "calendar", text: "Your periods have become irregular, unusually heavy or painful." },
    { icon: "droplet", text: "You have missed periods and are unsure why." },
    { icon: "activity", text: "You have been diagnosed with PCOS or have concerns about hormonal or metabolic health." },
    { icon: "heartPulse", text: "You're experiencing pelvic pain, unusual discharge or recurring vaginal discomfort." },
    { icon: "shield", text: "You have questions about contraception or reproductive health." },
    { icon: "sparkles", text: "You're noticing changes associated with perimenopause or menopause." },
    { icon: "stethoscope", text: "You want to understand which preventive health checks may be appropriate for you." },
    { icon: "fileText", text: "You have an existing diagnosis, such as fibroids or ovarian cysts, and want to discuss your care options." },
  ] as const,
  reassurance: "You don't have to identify the cause of your symptoms before seeking guidance.",
  cta: { label: "TALK TO A GYNAECOLOGIST", href: "#gynaecology-enquiry" },
} as const;

export const gynaecologyCareAreas = {
  eyebrow: "WHAT YOUR CARE MAY INCLUDE",
  heading: "Different concerns. Individual care.",
  intro:
    "Women's health needs change over time. At The Birthwave, gynaecology and women's wellness consultations bring together medical assessment, appropriate treatment guidance and supportive care based on your individual circumstances.",
  items: [
    {
      number: "01",
      icon: "droplet",
      title: "Menstrual Health & Period Concerns",
      paragraphs: [
        "Your menstrual cycle can offer useful information about your health.",
        "If your periods are irregular, unusually heavy, painful, absent or have changed noticeably, a gynaecologist can help assess possible causes.",
        "Your consultation may include reviewing your menstrual history, symptoms, medications and relevant health conditions, followed by investigations or treatment discussions when needed.",
      ],
    },
    {
      number: "02",
      icon: "sprout",
      title: "PCOS / PMOS & Hormonal Health",
      paragraphs: [
        "Irregular periods, acne, increased facial hair, hair thinning and metabolic concerns can sometimes be associated with hormonal conditions.",
        "Polyendocrine Metabolic Ovarian Syndrome (PMOS), previously known as Polycystic Ovary Syndrome (PCOS), is one condition that may affect menstrual cycles, ovulation and metabolic health.",
        "Assessment and care consider your symptoms, health history, metabolic risk factors and individual priorities, including future pregnancy plans where relevant.",
      ],
    },
    {
      number: "03",
      icon: "activity",
      title: "Pelvic Pain, Fibroids & Ovarian Cysts",
      paragraphs: [
        "Pelvic discomfort or painful periods may have several possible causes, including fibroids, ovarian cysts, endometriosis or other gynaecological conditions.",
        "An assessment can help identify what may be contributing to your symptoms and whether monitoring, medication, further investigations or specialist treatment should be considered.",
        "Not every fibroid or ovarian cyst requires surgery.",
      ],
    },
    {
      number: "04",
      icon: "flower",
      title: "Vaginal & Intimate Health Concerns",
      paragraphs: [
        "Vaginal itching, unusual discharge, recurring discomfort or pain during intimacy can affect your physical comfort and emotional well-being.",
        "A gynaecology consultation can help assess possible medical causes and explain appropriate care options.",
        "For concerns involving painful penetration, fear or pelvic-floor difficulties, you can also explore our dedicated Vaginismus & Intimate Wellness service.",
      ],
      relatedLink: { label: "Explore", href: "/services/vaginismus" },
    },
    {
      number: "05",
      icon: "userHeart",
      title: "Adolescent & Young Women's Health",
      paragraphs: [
        "The early years of menstruation can bring questions about cycle changes, period pain, hormonal symptoms and reproductive health.",
        "Young women can seek age-appropriate medical guidance for menstrual concerns, symptoms affecting everyday activities and questions about their changing bodies.",
        "Consultations are approached with sensitivity, clear explanations and respect for privacy and consent.",
      ],
    },
    {
      number: "06",
      icon: "sun",
      title: "Perimenopause & Menopause Care",
      paragraphs: [
        "Perimenopause and menopause can bring changes in menstrual patterns, sleep, mood, temperature regulation, vaginal comfort and overall well-being.",
        "Some women experience few difficulties, while others may find that symptoms affect their daily lives.",
        "A consultation can help distinguish menopause-related changes from other health concerns and discuss suitable symptom-management options, longer-term health considerations and follow-up.",
      ],
    },
    {
      number: "07",
      icon: "shield",
      title: "Preventive Gynaecology & Women's Health",
      paragraphs: [
        "You don't have to wait for symptoms to think about preventive healthcare.",
        "A women's health consultation can include reviewing your medical and family history, discussing reproductive and menstrual health, and understanding recommended preventive assessments.",
        "Your gynaecologist can advise on cervical cancer screening, breast-health awareness, vaccinations and other preventive measures according to your age, history and individual risk.",
      ],
    },
    {
      number: "08",
      icon: "compass",
      title: "Contraception & Reproductive Health",
      paragraphs: [
        "Choosing contraception or discussing your reproductive plans is a personal decision.",
        "A consultation can help you understand available contraceptive methods, relevant benefits, limitations and medical considerations.",
        "Whether you're planning for pregnancy, postponing it or simply want information about your options, guidance can be tailored to your health and preferences.",
      ],
    },
  ] as const,
  supportingNote:
    "The care you need depends on your symptoms and clinical assessment. Not every consultation requires investigations, procedures or ongoing treatment.",
} as const;

export const gynaecologyHormonalHealth = {
  eyebrow: "PCOS / PMOS & METABOLIC WELLNESS",
  heading: "Hormonal health is about more than your periods.",
  intro: [
    "If you've been experiencing irregular cycles, acne, changes in hair growth, difficulty managing weight or concerns about ovulation, you may have questions about PCOS.",
    "PMOS, previously called PCOS, is a condition involving reproductive, hormonal and metabolic health. Its effects and symptoms can vary from person to person.",
    "It is also important to remember that irregular periods do not automatically mean you have PMOS. Other causes may need to be considered.",
  ],
  exploreHeading: "What your consultation may explore",
  exploreItems: [
    {
      number: "01",
      title: "Menstrual & Ovulation Patterns",
      body: "Understand changes in your cycle and whether further evaluation of ovulation may be relevant.",
    },
    {
      number: "02",
      title: "Hormonal & Metabolic Health",
      body: "Discuss symptoms, family history and any clinically appropriate tests or assessments related to metabolic health.",
    },
    {
      number: "03",
      title: "Nutrition, Movement & Lifestyle",
      body: "Explore practical, sustainable approaches to nutrition, physical activity, sleep and well-being as part of your overall care.",
    },
    {
      number: "04",
      title: "Future Fertility Plans",
      body: "If pregnancy is something you're considering, discuss how PMOS may affect ovulation and what reproductive health guidance may be helpful.",
    },
    {
      number: "05",
      title: "Individual Treatment Options",
      body: "Depending on your symptoms and needs, care may involve follow-up, medication, lifestyle support or referral for additional evaluation.",
    },
  ] as const,
  closingTitle: "There isn't one care plan for everyone.",
  closingBody:
    "Your treatment should reflect your symptoms, health goals, medical history and preferences rather than relying on a single approach for every woman.",
  cta: { label: "DISCUSS YOUR HORMONAL HEALTH", href: "#gynaecology-enquiry" },
} as const;

export const gynaecologyConditions = {
  eyebrow: "UNDERSTANDING YOUR OPTIONS",
  heading: "The right next step begins with understanding the problem.",
  intro: [
    "Conditions such as fibroids, endometriosis, ovarian cysts and abnormal uterine bleeding can affect women differently.",
    "Some concerns may be managed with monitoring or medication. Others may require additional investigations or discussion of a procedure.",
  ],
  explainHeading: "If surgery or laparoscopy is being considered, your gynaecologist can explain:",
  explainPoints: [
    "What the findings may mean for your health.",
    "Whether treatment is necessary at this stage.",
    "Which non-surgical or surgical options may be appropriate.",
    "The possible benefits, limitations and risks of each option.",
    "How your preferences and future reproductive plans may influence decisions.",
    "What follow-up or specialist arrangements may be needed.",
  ],
  laparoscopyTitle: "What is gynaecological laparoscopy?",
  laparoscopyParagraphs: [
    "Laparoscopy is a minimally invasive surgical technique in which a camera and specialised instruments are introduced through small incisions to examine or treat certain conditions.",
    "It may be considered for selected gynaecological problems, depending on the diagnosis and individual clinical circumstances.",
    "Laparoscopy is not required for every gynaecological condition, and suitability must be assessed by a qualified specialist.",
  ],
  closingNote:
    "At The Birthwave, the focus begins with explaining the available options so you can participate in decisions about your care.",
} as const;

export const gynaecologyApproach = {
  eyebrow: "THE BIRTHWAVE APPROACH · HOW WE CARE",
  heading: "We look beyond the symptom to understand you.",
  intro: [
    "Gynaecological health is influenced by several factors, including medical history, reproductive health, metabolism, lifestyle and emotional well-being.",
    "At The Birthwave, the aim is to understand these aspects together while keeping clinical assessment at the centre of care.",
  ],
  steps: [
    {
      number: "01",
      icon: "ear",
      title: "Listen",
      summary: "Your concerns deserve to be heard.",
      body: "Explain what has changed, how your symptoms affect you and what you would like help understanding.",
    },
    {
      number: "02",
      icon: "clipboard",
      title: "Assess",
      summary: "Understand what may be contributing.",
      body: "Your gynaecologist can review your symptoms, history and available records, then discuss whether further examination or investigations may be useful.",
    },
    {
      number: "03",
      icon: "message",
      title: "Explain",
      summary: "Know your options before making decisions.",
      body: "Understand the possible causes, findings and treatment choices, including the benefits and limitations relevant to your situation.",
    },
    {
      number: "04",
      icon: "sprout",
      title: "Personalise",
      summary: "Care that considers your individual needs.",
      body: "Your care plan may involve medical treatment, monitoring, lifestyle guidance or support from other qualified professionals when appropriate.",
    },
    {
      number: "05",
      icon: "refresh",
      title: "Review",
      summary: "Your care can change as your needs change.",
      body: "Follow-up helps you discuss progress, changing symptoms, investigation results and whether any adjustments are needed.",
    },
  ] as const,
  closingNote:
    "Your questions, preferences and informed consent remain important throughout your care.",
} as const;

export const gynaecologyFirstConsultation = {
  eyebrow: "START WITH A CONVERSATION",
  heading: "You can bring your questions. You don't need all the answers.",
  intro: [
    "Visiting a gynaecologist for the first time, or discussing a personal health concern, may feel unfamiliar.",
    "Your initial consultation is an opportunity to talk about what you've been experiencing and understand what care may be appropriate.",
  ],
  steps: [
    {
      number: "01",
      title: "Tell us what's concerning you",
      body: "Discuss your symptoms, menstrual history, relevant medical conditions, medications, previous treatments and anything you would like your doctor to understand.",
    },
    {
      number: "02",
      title: "Review your health history",
      body: "Your gynaecologist may review previous prescriptions, blood tests, ultrasound results or other medical records when relevant.",
    },
    {
      number: "03",
      title: "Discuss assessment options",
      body: "Depending on your symptoms, your doctor may recommend an examination, investigation or further consultation. Any intimate examination should be explained beforehand and performed only with your informed consent.",
    },
    {
      number: "04",
      title: "Understand the next steps",
      body: "Your doctor can explain the findings, answer questions and discuss whether treatment, monitoring, further tests or follow-up may be appropriate.",
    },
  ] as const,
  importantNoteTitle: "An important thing to know",
  importantNoteBody:
    "Not every gynaecology appointment requires an internal examination. You can ask why an examination is recommended, discuss your concerns and make decisions about your care with appropriate information and consent.",
  cta: { label: "BOOK YOUR FIRST CONSULTATION", href: "/contact?service=gynaecology#contact-form" },
} as const;

export const gynaecologyClinicians = {
  eyebrow: "THE PEOPLE BEHIND YOUR CARE",
  heading: "Doctor-led women's healthcare. Know who you can speak with.",
  clinicians: [
    {
      id: "dr-santoshi-nandigam",
      name: "Dr. Santoshi Nandigam",
      role: "Founder · Obstetrician & Gynaecologist",
      credentials: "MBBS, DNB — Obstetrics & Gynaecology",
      bio: [
        "Dr. Santoshi Nandigam's approach to women's healthcare considers medical needs alongside individual concerns, reproductive choices and long-term well-being.",
        "As Founder of The Birthwave, she supports a model of care built around clear communication, informed decisions and continuity across women's health, fertility, pregnancy and recovery.",
      ],
      photo: {
        src: "/images/web-ready/founder.jpg",
        alt: "Portrait of Dr. Santoshi Nandigam",
        placeholderLabel: "Dr. Santoshi Nandigam — portrait placeholder",
      },
      cta: { label: "EXPLORE OUR CARE TEAM", href: "/doctors" },
    },
  ] as const,
  note: "Appointments with individual clinicians depend on their consultation schedules and the service required.",
} as const;

export const gynaecologyConnectedWellness = {
  eyebrow: "BEYOND THE CONSULTATION",
  heading: "Your health doesn't exist in separate compartments.",
  intro: [
    "Sometimes, managing a gynaecological concern involves more than a single treatment or appointment.",
    "Depending on your needs, your gynaecologist may discuss support relating to nutrition, physical activity, pelvic health or emotional well-being, alongside appropriate medical care.",
    "At The Birthwave, relevant care professionals may contribute to different parts of your health journey.",
  ],
  items: [
    {
      title: "Nutrition & Metabolic Well-being",
      icon: "nutrition",
      body: "Guidance on nutrition and lifestyle factors that may be relevant to menstrual, hormonal or metabolic health.",
      href: "/services/weight-metabolic-wellness",
      linkLabel: "Explore metabolic wellness",
    },
    {
      title: "Pelvic Health & Physiotherapy",
      icon: "physiotherapy",
      body: "Assessment and physiotherapy support for selected pelvic-floor concerns, where clinically appropriate.",
      href: "/services/vaginismus",
      linkLabel: "Explore pelvic health & intimate wellness",
    },
    {
      title: "Emotional Well-being",
      icon: "emotional",
      body: "Support for emotional concerns that may accompany reproductive health conditions, persistent symptoms or life-stage changes.",
      href: "/services/mental-emotional-wellbeing",
      linkLabel: "Explore emotional well-being",
    },
    {
      title: "Fertility & Preconception",
      icon: "fertility",
      body: "If you're planning a pregnancy or have reproductive concerns, you can explore a dedicated fertility consultation and preconception care pathway.",
      href: "/services/fertility-preconception",
      linkLabel: "Explore fertility & preconception",
    },
  ] as const,
  disclaimer:
    "Supportive wellness services complement medical assessment and treatment. They are recommended according to individual needs, not as a substitute for necessary healthcare.",
} as const;

export const gynaecologyVisit = {
  eyebrow: "A LITTLE PREPARATION CAN HELP",
  heading: "Come as you are. Bring what you have.",
  intro: [
    "You do not need to prepare a complete medical history before booking your appointment.",
    "However, some information may help your doctor understand your concerns.",
  ],
  checklistHeading: "Helpful information to bring",
  items: [
    {
      label: "Menstrual details",
      body: "Recent period dates, cycle changes, bleeding patterns or symptoms you've noticed.",
    },
    {
      label: "Previous medical reports",
      body: "Available blood-test results, ultrasound reports, prescriptions or records from earlier consultations.",
    },
    {
      label: "Current medications",
      body: "Details of medicines, supplements or hormonal treatments you're currently using.",
    },
    {
      label: "Relevant health history",
      body: "Existing diagnoses, surgeries, pregnancy history or previous treatments, if applicable.",
    },
    {
      label: "Your questions",
      body: "Any concerns about symptoms, examinations, treatment options, fertility, preventive health or menopause.",
    },
  ] as const,
  closing: "If you don't have these details, you can still begin with a consultation.",
  locationHeading: "Consultation location",
  clinicName: "The Birthwave",
  addressLines: [
    "No. 8/15, Mahalingapuram Main Road,",
    "Nungambakkam, Chennai – 600034.",
  ],
  note: "Consultations are available by appointment.",
  cta: { label: "REQUEST AN APPOINTMENT", href: "/contact?service=gynaecology#contact-form" },
} as const;

export const gynaecologyFaq = {
  eyebrow: "GOOD TO KNOW",
  heading: "Questions you may already have.",
  media: {
    src: "/images/clinic/consultation3.webp",
    alt: "A Birthwave clinician speaking with a patient during a consultation.",
    objectPosition: "50% 42%",
  },
  items: [
    {
      question: "1. When should I consult a gynaecologist?",
      answer:
        "You can consult a gynaecologist for menstrual changes, pelvic pain, abnormal bleeding, vaginal discomfort, hormonal concerns, contraception, menopause-related symptoms or preventive health guidance. You don't need to be pregnant or planning a pregnancy to seek gynaecological care.",
    },
    {
      question: "2. Are irregular periods always a sign of PCOS?",
      answer:
        "No. Irregular periods can have several causes, including hormonal changes, thyroid disorders, certain medications, significant lifestyle changes and other medical conditions. A consultation can help determine whether further assessment is needed.",
    },
    {
      question: "3. What is the difference between PCOS and PMOS?",
      answer:
        "Polyendocrine Metabolic Ovarian Syndrome (PMOS) is the updated name for the condition previously called Polycystic Ovary Syndrome (PCOS). The terminology emphasises that the condition can affect hormonal and metabolic health as well as reproductive function. The familiar term PCOS remains widely used during this transition.",
    },
    {
      question: "4. Can PCOS/PMOS affect fertility?",
      answer:
        "PMOS can affect ovulation and may make conception more difficult for some women. However, not everyone with the condition experiences infertility. A gynaecologist can discuss your individual circumstances and whether fertility assessment or treatment may be helpful.",
    },
    {
      question: "5. Should I be concerned about painful or heavy periods?",
      answer:
        "Period discomfort and changes in menstrual flow can have different causes. If pain affects your daily activities, bleeding is unusually heavy or symptoms have changed significantly, it is advisable to seek medical assessment. Conditions such as fibroids, adenomyosis or endometriosis may need to be considered.",
    },
    {
      question: "6. Will I need an internal examination during my first visit?",
      answer:
        "Not necessarily. The need for an examination depends on your symptoms and the purpose of your consultation. Your doctor should explain any recommended examination, discuss alternatives where appropriate and obtain your informed consent before proceeding.",
    },
    {
      question: "7. Do all fibroids or ovarian cysts require surgery?",
      answer:
        "No. Many fibroids and ovarian cysts can be monitored or managed without surgery. Treatment depends on factors such as symptoms, size, imaging findings, age, medical history and reproductive plans. Your gynaecologist can explain the options relevant to your situation.",
    },
    {
      question: "8. What can I do about menopause symptoms?",
      answer:
        "If hot flushes, sleep difficulties, mood changes, vaginal dryness or other symptoms are affecting your well-being, a gynaecologist can assess your symptoms and discuss appropriate management options. Treatment depends on your medical history, preferences and individual risk factors.",
    },
    {
      question: "9. Do I need a Pap smear or HPV test at every gynaecology visit?",
      answer:
        "No. Cervical cancer screening is recommended according to age, medical history, previous results and applicable screening guidance. Your doctor can explain whether HPV testing, a Pap smear or another assessment is appropriate and when it should be performed.",
    },
    {
      question: "10. Can I consult a gynaecologist for pain during intercourse?",
      answer:
        "Yes. Pain during intercourse can have several possible causes, including gynaecological and pelvic-floor conditions. A consultation can help identify what may need assessment. The Birthwave also has a dedicated Vaginismus & Intimate Wellness care pathway for relevant concerns.",
    },
    {
      question: "11. When should unusual vaginal bleeding be checked?",
      answer:
        "Bleeding between periods, after intercourse or after menopause should be medically assessed. Even a small amount of bleeding after menopause deserves evaluation. Sudden severe pelvic pain, particularly with possible pregnancy, or very heavy bleeding accompanied by faintness requires urgent medical attention.",
    },
    {
      question: "12. Can I visit for a general women's health check-up even if I have no symptoms?",
      answer:
        "Yes. A consultation can provide an opportunity to review your health history, discuss reproductive or hormonal concerns, understand appropriate screening recommendations and ask questions about your long-term well-being. The tests you need depend on your age and individual health risks.",
    },
  ],
} as const;

export const gynaecologyEnquiry = {
  eyebrow: "YOUR HEALTH, YOUR NEXT STEP",
  heading: "Whatever your concern, we can begin with a conversation.",
  body: [
    "Whether you're looking for answers about your periods, managing a hormonal condition, navigating menopause or seeking preventive gynaecological guidance, The Birthwave offers a place to discuss your health and understand your options.",
    "You don't need to know exactly which treatment or investigation you may need before reaching out.",
  ],
  primaryCta: { label: "BOOK A GYNAECOLOGY CONSULTATION", href: "/contact?service=gynaecology#contact-form" },
  secondaryCta: { label: "CHAT WITH OUR TEAM", href: "https://wa.me/917904251378" },
  clinicName: "The Birthwave",
  address: "No. 8/15, Mahalingapuram Main Road, Nungambakkam, Chennai – 600034",
  phone: "+91 79042 51378",
  tagline: "Care that meets you where you are.",
  fields: {
    name: "Full name",
    contact: "Phone number or email",
    message: "What would you like to discuss at your consultation? (optional)",
  },
  submitLabel: "BOOK A GYNAECOLOGY CONSULTATION",
  urgentNote:
    "This form is for appointment information and non-urgent enquiries. For urgent medical concerns, contact your healthcare provider or local emergency service.",
} as const;

export const gynaecologyMobileCta = {
  label: "Book a Gynaecology Consultation",
  href: "/contact?service=gynaecology#contact-form",
} as const;
