/**
 * Lactation & Breastfeeding Support — landing page content & imagery.
 *
 * Brand spelling uses "The Birthwave" consistently throughout.
 */

export interface LactationPlaceholderMedia {
  src: string | null;
  alt: string;
  placeholderLabel: string;
  gradient: string;
  objectPosition?: string;
}

export const lactationImagery = {
  hero: {
    src: "/images/services/EXP044901-200kb.jpeg",
    alt: "A Birthwave workshop facilitator speaking to a group.",
    placeholderLabel: "Hero photography — placeholder",
    gradient:
      "radial-gradient(circle at 24% 24%, color-mix(in srgb, var(--color-terracotta) 28%, var(--color-paper)), color-mix(in srgb, var(--color-sky) 16%, var(--color-paper-dim)) 72%, color-mix(in srgb, var(--color-coral) 14%, var(--color-paper-dim)))",
    objectPosition: "50% 45%",
  },
  understanding: {
    src: "/images/services/lactation-hospital-mother-newborn.jpg",
    alt: "A mother holds her newborn while resting in a hospital bed.",
    placeholderLabel: "Early feeding journey — placeholder",
    gradient:
      "linear-gradient(155deg, color-mix(in srgb, var(--color-terracotta) 20%, var(--color-paper)), color-mix(in srgb, var(--color-paper-dim) 90%, var(--color-sky) 10%))",
    objectPosition: "50% 50%",
  },
  latching: {
    src: "/images/web-ready/exp04665.jpg",
    alt: "Clinicians demonstrating newborn care and feeding positioning during a session at The Birthwave.",
    placeholderLabel: "Latching & positioning — placeholder",
    gradient:
      "linear-gradient(145deg, color-mix(in srgb, var(--color-terracotta) 22%, var(--color-paper)), color-mix(in srgb, var(--color-coral) 14%, var(--color-paper-dim)))",
    objectPosition: "50% 35%",
  },
  pumping: {
    src: "/images/services/service5.jpg",
    alt: "A Birthwave clinician discussing feeding routines and practical questions with parents.",
    placeholderLabel: "Pumping & milk storage — placeholder",
    gradient:
      "linear-gradient(140deg, color-mix(in srgb, var(--color-sky) 20%, var(--color-paper)), color-mix(in srgb, var(--color-terracotta) 18%, var(--color-paper-dim)))",
    objectPosition: "50% 30%",
  },
  firstConsultation: {
    src: "/images/clinic/consultation3.webp",
    alt: "A clinician meeting with visitors in a Birthwave consultation room.",
    placeholderLabel: "Lactation consultation — placeholder",
    gradient:
      "linear-gradient(160deg, color-mix(in srgb, var(--color-terracotta) 22%, var(--color-paper)), color-mix(in srgb, var(--color-paper-dim) 88%, white))",
    objectPosition: "50% 35%",
  },
  closing: {
    src: "/images/clinic/observation.webp",
    alt: "A Birthwave clinician listening to a visitor during a consultation.",
    placeholderLabel: "Feeding support — placeholder",
    gradient:
      "linear-gradient(135deg, color-mix(in srgb, var(--color-terracotta) 26%, var(--color-paper)), color-mix(in srgb, var(--color-coral) 16%, var(--color-paper-dim)))",
    objectPosition: "50% 35%",
  },
  faq: {
    src: "/images/services/afterbirth.jpg",
    alt: "A Birthwave clinician speaking across her desk with a parent cradling a newborn baby.",
    placeholderLabel: "Lactation FAQ — placeholder",
    gradient:
      "linear-gradient(145deg, color-mix(in srgb, var(--color-terracotta) 22%, var(--color-paper)), color-mix(in srgb, var(--color-paper-dim) 88%, white))",
    objectPosition: "50% 50%",
  },
} satisfies Record<string, LactationPlaceholderMedia>;

export type LactationImageKey = keyof typeof lactationImagery;

export const lactationHero = {
  eyebrow: "LACTATION & BREASTFEEDING SUPPORT",
  headingLead: "Breastfeeding is natural.",
  headingEmphasis: "Finding your rhythm",
  headingTail: "can take time.",
  subheadline: "Lactation and breastfeeding support in Nungambakkam, Chennai.",
  body: [
    "Breastfeeding is a new experience for both you and your baby. Sometimes, feeding feels comfortable from the beginning. At other times, you may have questions about latching, milk supply, feeding positions or whether your baby is getting enough milk.",
    "You don't have to work through these concerns alone.",
    "At The Birthwave, our lactation support focuses on understanding your feeding experience, addressing practical difficulties and helping you make informed decisions about feeding your baby.",
    "Whether you're preparing to breastfeed, finding the early days challenging or adjusting to a new feeding routine, you can reach out for guidance suited to your needs.",
  ],
  primaryCta: { label: "BOOK A LACTATION CONSULTATION", href: "/contact?service=lactation#contact-form" },
  secondaryCta: { label: "EXPLORE BREASTFEEDING SUPPORT", href: "#lactation-covers" },
  location: "The Birthwave · Nungambakkam, Chennai · By appointment",
} as const;

export const lactationUnderstanding = {
  eyebrow: "EVERY FEEDING JOURNEY IS DIFFERENT",
  heading: "You and your baby are learning together.",
  intro: [
    "Breastfeeding is often described as something that should happen instinctively.",
    "But even when breastfeeding is going well, it can take time to understand your baby's feeding cues, find comfortable positions and recognise what is working.",
    "You may wonder whether your baby is feeding often enough, why feeding feels uncomfortable or whether your milk supply is sufficient.",
    "These are reasonable questions, especially when you're recovering from childbirth and adapting to a new routine.",
  ],
  questionsHeading: "You might be asking...",
  questions: [
    {
      icon: "latch",
      question: "“Why is my baby struggling to latch?”",
      answer:
        "Attachment difficulties can affect feeding comfort and milk transfer. Reviewing positioning and attachment may help identify what needs attention.",
    },
    {
      icon: "discomfort",
      question: "“Is breastfeeding supposed to hurt?”",
      answer:
        "Some initial sensitivity may occur, but persistent pain or damaged nipples should be assessed rather than ignored.",
    },
    {
      icon: "milkSupply",
      question: "“How do I know my baby is getting enough milk?”",
      answer:
        "Feeding behaviour, swallowing, wet nappies and appropriate weight changes can help assess intake. No single sign tells the whole story.",
    },
    {
      icon: "bottleSupport",
      question: "“Can I get help even if I've already started formula or bottle-feeding?”",
      answer:
        "Yes. Support can include discussing your current feeding pattern, your preferences and what options may be appropriate for your baby.",
    },
  ] as const,
  reassurance: [
    "Your questions deserve more than a quick answer.",
    "Lactation counselling offers an opportunity to understand feeding concerns in the context of both your health and your baby's needs.",
  ],
  cta: { label: "TALK TO OUR LACTATION TEAM", href: "/contact?service=lactation#contact-form" },
} as const;

export const lactationCovers = {
  eyebrow: "HOW WE CAN HELP",
  heading: "From the first latch to changing feeding routines.",
  intro: [
    "Breastfeeding concerns can arise at different stages. Some involve small adjustments, while others require closer assessment or medical support.",
    "At The Birthwave, lactation counselling can help you discuss the following areas.",
  ],
  items: [
    {
      number: "01",
      icon: "baby",
      title: "Latching & Positioning",
      paragraphs: [
        "If your baby has difficulty attaching to the breast, frequently loses the latch or feeding feels uncomfortable, a review of feeding positions and attachment may be useful.",
        "Guidance can focus on finding approaches suited to your baby's feeding behaviour and your physical comfort.",
      ],
    },
    {
      number: "02",
      icon: "heartPulse",
      title: "Painful Breastfeeding & Nipple Discomfort",
      paragraphs: [
        "Persistent nipple pain, soreness or damaged nipples can make breastfeeding difficult.",
        "A feeding assessment may help explore possible causes, including attachment difficulties, while medical review may be needed for infection or other breast concerns.",
      ],
    },
    {
      number: "03",
      icon: "droplet",
      title: "Breast Milk Supply Concerns",
      paragraphs: [
        "You may be worried about having too little milk, changes in supply or whether your baby is feeding effectively.",
        "Support can include reviewing feeding frequency, milk transfer, pumping patterns and your baby's growth, with medical assessment when needed.",
      ],
    },
    {
      number: "04",
      icon: "sparkles",
      title: "Breast Fullness & Engorgement",
      paragraphs: [
        "Breast fullness and engorgement can occur as milk production changes, particularly in the early days.",
        "Guidance can help you understand feeding comfort and safe milk-removal practices, while persistent pain, fever or signs of inflammation require appropriate medical attention.",
      ],
    },
    {
      number: "05",
      icon: "shield",
      title: "Breastfeeding After a C-section",
      paragraphs: [
        "Recovering from a Caesarean can make some feeding positions uncomfortable.",
        "You may benefit from guidance on positioning, reducing pressure around the incision and adapting feeding routines while you recover.",
      ],
    },
    {
      number: "06",
      icon: "clock",
      title: "Expressing & Breast Pumping",
      paragraphs: [
        "If you're expressing milk by hand or using a breast pump, you may have questions about technique, pumping frequency, hygiene and storing expressed breast milk safely.",
        "Support can help you understand the information relevant to your circumstances.",
      ],
    },
    {
      number: "07",
      icon: "briefcase",
      title: "Returning to Work & Feeding Transitions",
      paragraphs: [
        "Returning to work, introducing expressed milk or changing your feeding routine may involve practical planning.",
        "Guidance can cover pumping arrangements, feeding transitions and safe handling of expressed milk.",
      ],
    },
    {
      number: "08",
      icon: "sprout",
      title: "Continuing Breastfeeding & Weaning",
      paragraphs: [
        "As your baby grows, your feeding needs and preferences may change.",
        "You can discuss continued breastfeeding, introducing complementary foods at an appropriate age and gradual weaning when you're ready.",
      ],
    },
  ] as const,
  closingNote:
    "The right guidance depends on your baby's age, feeding history, health and your individual circumstances.",
} as const;

export const lactationLatching = {
  eyebrow: "THE EARLY FEEDING EXPERIENCE",
  heading: "A comfortable feed begins with understanding how your baby attaches.",
  intro: [
    "A baby's position and attachment to the breast can affect both feeding comfort and how effectively milk is transferred.",
    "If breastfeeding is painful, your baby repeatedly comes off the breast or feeds seem unusually difficult, observing a feed may help identify possible problems.",
  ],
  assessedHeading: "What might be assessed?",
  assessedItems: [
    {
      icon: "move",
      title: "Positioning",
      body: "How you support your baby and whether the position feels comfortable for both of you.",
    },
    {
      icon: "baby",
      title: "Attachment",
      body: "How your baby opens their mouth, attaches to the breast and maintains the latch during feeding.",
    },
    {
      icon: "droplet",
      title: "Sucking & Swallowing",
      body: "Whether feeding movements and swallowing suggest effective milk transfer.",
    },
    {
      icon: "heartPulse",
      title: "Feeding Comfort",
      body: "Any nipple pain, discomfort, repeated repositioning or physical difficulties you're experiencing.",
    },
  ] as const,
  findingTitle: "Finding what works for you",
  findingBody: [
    "Different feeding positions may suit different circumstances, including recovery after a vaginal birth or a C-section.",
    "Your lactation professional can explain relevant positioning options and help you understand when a different approach or further medical assessment is needed.",
  ],
  difficultTitle: "What if latching remains difficult?",
  difficultBody: [
    "Persistent feeding difficulties may require assessment of your baby's mouth, feeding function, growth or health.",
    "If a possible tongue-tie or another medical concern is suspected, an appropriately qualified clinician can assess whether further investigation or treatment is indicated.",
  ],
  closingNote: "Breastfeeding should not mean enduring ongoing pain without help.",
  cta: { label: "GET HELP WITH LATCHING & POSITIONING", href: "/contact?service=lactation#contact-form" },
} as const;

export const lactationSupply = {
  eyebrow: "MILK SUPPLY & BABY'S INTAKE",
  heading: "“Is my baby getting enough milk?” is an important question.",
  intro: [
    "Many mothers worry about whether they're producing enough breast milk.",
    "Your baby may want to feed frequently, become unsettled after a feed or seem more interested in feeding on some days than others.",
    "These experiences do not automatically mean your milk supply is low.",
    "However, difficulties with milk transfer or insufficient intake do need appropriate assessment.",
  ],
  assessedHeading: "How can milk intake be assessed?",
  assessedItems: [
    {
      number: "01",
      title: "Feeding Patterns",
      body: "How often your baby feeds, whether feeding is effective and how feeding behaviour changes with age.",
    },
    {
      number: "02",
      title: "Wet Nappies & Output",
      body: "The number of wet nappies, alongside other relevant observations, can offer information about hydration and intake. Expected patterns vary in the first days.",
    },
    {
      number: "03",
      title: "Weight & Growth",
      body: "Your baby's weight changes and growth pattern, interpreted by a qualified healthcare professional, are important indicators.",
    },
    {
      number: "04",
      title: "Attachment & Milk Transfer",
      body: "Observing feeding and swallowing may help identify whether milk is being transferred effectively.",
    },
    {
      number: "05",
      title: "Maternal Factors",
      body: "Your health, previous medical conditions, breast concerns, medication and feeding or expressing routine may also be relevant.",
    },
  ] as const,
  lowTitle: "What if my supply really is low?",
  lowBody: [
    "The next step is to understand why.",
    "Depending on the findings, guidance may involve reviewing latch and feeding frequency, expressing milk or arranging further medical assessment.",
    "If your baby is not receiving enough milk, your paediatrician can advise on necessary feeding support or supplementation while the underlying concern is addressed.",
  ],
  quickFixTitle: "Avoid quick fixes without assessment.",
  quickFixBody: [
    "There is no single food, drink, supplement or technique that reliably resolves every low milk-supply concern.",
    "A suitable plan should consider both the mother's health and the baby's nutritional needs.",
  ],
  cta: { label: "DISCUSS MILK SUPPLY CONCERNS", href: "/contact?service=lactation#contact-form" },
} as const;

export const lactationBirthExperiences = {
  eyebrow: "YOUR BIRTH EXPERIENCE MATTERS",
  heading: "Feeding support should consider how you and your baby are recovering.",
  intro:
    "The first days after childbirth can feel different depending on your delivery experience, recovery and your baby's health.",
  items: [
    {
      number: "01",
      title: "After a Vaginal Birth",
      paragraphs: [
        "You may be adjusting to feeding while recovering from tiredness, perineal discomfort or other effects of labour.",
        "Finding a comfortable position, recognising early feeding cues and understanding the first days of milk production can be useful.",
      ],
    },
    {
      number: "02",
      title: "After a Caesarean Birth",
      paragraphs: [
        "Postoperative discomfort, limited movement and difficulty finding comfortable positions can affect the early feeding experience.",
        "A lactation consultation can help you explore positions that reduce pressure on your incision and discuss practical feeding concerns alongside your medical recovery.",
      ],
    },
    {
      number: "03",
      title: "If Your Baby Needed Additional Medical Care",
      paragraphs: [
        "Babies who are premature, unwell or receiving specialised newborn care may have different feeding needs.",
        "A paediatric or neonatal team should guide medical and nutritional decisions, including how breast milk can be provided safely. Lactation counselling may complement this care when appropriate.",
      ],
    },
    {
      number: "04",
      title: "If Feeding Didn't Begin as Planned",
      paragraphs: [
        "You may have started expressing, introduced supplementary feeds or experienced a period of separation from your baby.",
        "You can still seek guidance about your current feeding situation and discuss which options may be appropriate.",
      ],
    },
  ] as const,
  closingNote:
    "The aim is not to compare your experience with anyone else's. It is to understand what your baby needs and what is workable for you.",
} as const;

export const lactationPumping = {
  eyebrow: "WHEN FEEDING ROUTINES CHANGE",
  heading: "Your feeding journey may need to fit a changing routine.",
  intro: [
    "Breastfeeding and expressing milk can be part of different family routines.",
    "You may be returning to work, spending time away from your baby, recovering from a medical procedure or simply learning how to express milk.",
    "Understanding your options can make planning easier.",
  ],
  items: [
    {
      number: "01",
      title: "Expressing Breast Milk",
      body: "Learn about hand expression and breast-pump use, including practical questions about technique, comfort and frequency.",
    },
    {
      number: "02",
      title: "Using a Breast Pump",
      body: "Discuss choosing suitable equipment, pump fit and hygiene considerations relevant to your needs.",
    },
    {
      number: "03",
      title: "Storing Expressed Milk",
      body: "Understand safe collection, storage, labelling, refrigeration, freezing and preparation of expressed breast milk.",
    },
    {
      number: "04",
      title: "Introducing Expressed Milk",
      body: "Explore age-appropriate feeding approaches when your baby receives expressed milk from a caregiver or another feeding method.",
    },
    {
      number: "05",
      title: "Returning to Work",
      body: "Consider your working hours, pumping opportunities, storage arrangements and your baby's feeding routine.",
    },
    {
      number: "06",
      title: "Adjusting or Reducing Feeds",
      body: "If you wish to change the frequency of feeds or begin gradual weaning, discuss an approach suited to your preferences and your baby's age.",
    },
  ] as const,
  practicalTitle: "Practical guidance, not a rigid schedule.",
  practicalBody: [
    "A feeding routine should take account of your baby's nutritional needs, your health and the circumstances of your day.",
    "Milk storage and pump-cleaning recommendations should follow current, reliable guidance.",
  ],
  cta: { label: "ENQUIRE ABOUT PUMPING & FEEDING GUIDANCE", href: "/contact?service=lactation#contact-form" },
} as const;

export const lactationTimeline = {
  eyebrow: "BEFORE & AFTER YOUR BABY ARRIVES · SUPPORT AS YOUR NEEDS CHANGE",
  heading: "Breastfeeding questions can begin before childbirth.",
  intro: [
    "You don't need to experience a feeding problem to start learning about breastfeeding.",
    "Your questions may change throughout pregnancy and the months after your baby arrives.",
  ],
  stages: [
    {
      number: "01",
      stage: "During Pregnancy",
      subtitle: "Preparing for the first feeds",
      paragraphs: [
        "You may want to understand early breastfeeding, skin-to-skin contact, colostrum, positioning, feeding cues and what to expect after delivery.",
        "Breastfeeding education can form part of birth preparation.",
      ],
    },
    {
      number: "02",
      stage: "The First Days After Birth",
      subtitle: "Getting to know your baby's feeding cues",
      paragraphs: [
        "Early feeding involves learning how your baby signals hunger, attaches to the breast and takes milk.",
        "Questions about feeding frequency, comfort or milk intake may arise during this period.",
      ],
    },
    {
      number: "03",
      stage: "The First Weeks",
      subtitle: "Understanding how feeding is progressing",
      paragraphs: [
        "You may be learning about your baby's growth, changes in milk production, feeding patterns, expressing and comfortable positioning.",
        "Persistent discomfort or feeding concerns should be assessed.",
      ],
    },
    {
      number: "04",
      stage: "As Your Baby Grows",
      subtitle: "Adapting to new feeding needs",
      paragraphs: [
        "Your baby's feeding behaviour will change with development.",
        "You may have questions about pumping, returning to work, complementary feeding or continuing breastfeeding.",
      ],
    },
  ] as const,
  closingTitle: "Every stage can bring different questions.",
  closingBody:
    "Your lactation professional can help you identify whether education, practical feeding guidance or medical review is the appropriate next step.",
} as const;

export const lactationFirstConsultation = {
  eyebrow: "YOUR LACTATION CONSULTATION · WHAT TO EXPECT",
  heading: "Start with your concerns. We'll understand the feeding experience together.",
  intro:
    "A lactation consultation is an opportunity to discuss feeding difficulties, ask questions and understand what guidance may be appropriate for you and your baby.",
  steps: [
    {
      number: "01",
      title: "Tell Us About Your Feeding Experience",
      body: "Discuss your baby's age, birth history, current feeding routine and the specific concerns bringing you to the consultation. You may also discuss your recovery, previous breastfeeding experiences or current feeding preferences.",
    },
    {
      number: "02",
      title: "Review the Relevant Details",
      body: "Your lactation professional may ask about feeding frequency, comfort, your baby's weight and growth, wet nappies, expressed milk or supplementary feeds. Depending on the consultation arrangements, observing a feed may be helpful and should occur with your agreement.",
    },
    {
      number: "03",
      title: "Understand Possible Changes",
      body: "You may receive practical guidance about positioning, attachment, feeding cues or expressing milk. If symptoms suggest a medical concern, further assessment by an appropriate doctor or paediatrician may be recommended.",
    },
    {
      number: "04",
      title: "Plan the Next Steps",
      body: "Discuss whether additional support, follow-up or a medical review is needed. Your feeding preferences and your baby's nutritional needs should both inform the plan.",
    },
  ] as const,
  bringTitle: "What can you bring?",
  bringItems: [
    "Your baby's discharge summary or recent weight records, if available.",
    "Details of your current feeding routine.",
    "Information about expressed milk or supplementary feeds, if relevant.",
    "Your breast pump or feeding equipment, if the clinic recommends bringing it.",
    "Questions about latching, pain, milk supply, pumping or weaning.",
  ] as const,
  bringNote: "You can begin with a consultation even if you don't have all these details.",
  cta: { label: "BOOK A LACTATION CONSULTATION", href: "/contact?service=lactation#contact-form" },
} as const;

export const lactationClinicians = {
  eyebrow: "MEET YOUR LACTATION CARE PROFESSIONAL · THE PERSON BEHIND YOUR CARE",
  heading: "Practical guidance, with space for your questions.",
  lead: {
    id: "sheethal-sathya",
    name: "Sheethal Sathya",
    role: "Lactation Counsellor · Childbirth Educator · DONA-Certified Birth Doula",
    credentials: "Allied-Care Team · Lactation & Birth Education",
    bio: [
      "Sheethal Sathya is part of The Birthwave's allied-care team, bringing lactation counselling and childbirth education into the wider pregnancy and postpartum support journey.",
      "Breastfeeding support focuses on understanding your experience and discussing practical concerns related to feeding, positioning, attachment, milk-supply questions and adjusting to feeding routines.",
      "When a concern requires medical evaluation, care can be coordinated with the appropriate healthcare professional.",
    ],
    photo: {
      src: "/images/doctors/sheethal-sathya-clinic.webp",
      alt: "Portrait of Sheethal Sathya",
      placeholderLabel: "Sheethal Sathya",
    },
    profileHref: "/doctors/sheethal-sathya",
    cta: { label: "REQUEST A LACTATION CONSULTATION", href: "/contact?service=lactation#contact-form" },
  },
  medicalSupportHeading: "Medical Support When Needed",
  medicalSupport: [
    {
      id: "dr-deepika-sivathanu",
      name: "Dr. Deepika Sivathanu",
      role: "Paediatrician",
      credentials: "MBBS, MD — Paediatrics",
      bio: [
        "Breastfeeding difficulties can sometimes involve questions about a baby's weight, hydration, jaundice, feeding function or general health.",
        "A paediatric consultation can help assess relevant medical concerns and determine appropriate management.",
      ],
      photo: {
        src: "/images/doctors/dr-deepika-sivathanu.jpg",
        alt: "Portrait of Dr. Deepika Sivathanu",
        placeholderLabel: "Dr. Deepika Sivathanu",
      },
      profileHref: "/doctors/dr-deepika-sivathanu",
      pathwayHref: "/services/newborn-pediatric-care",
      pathwayLabel: "Explore Newborn & Paediatric Care",
    },
    {
      id: "dr-santoshi-nandigam",
      name: "Dr. Santoshi Nandigam",
      role: "Founder · Obstetrician & Gynaecologist",
      credentials: "MBBS, DNB — Obstetrics & Gynaecology",
      bio: [
        "Maternal recovery, breast-health concerns and other postpartum medical needs may require obstetric or gynaecological assessment.",
      ],
      photo: {
        src: "/images/web-ready/founder-clinician-portrait.webp",
        alt: "Portrait of Dr. Santoshi Nandigam",
        placeholderLabel: "Dr. Santoshi Nandigam",
      },
      profileHref: "/doctors/dr-santoshi-nandigam",
      pathwayHref: "/services/postpartum-care",
      pathwayLabel: "Explore Postpartum Recovery & Care",
    },
  ] as const,
  disclaimer:
    "Lactation counselling supports feeding; it does not replace medical diagnosis or treatment when these are required.",
  note: "Appointments and professional availability are subject to confirmation.",
} as const;

export const lactationSafety = {
  eyebrow: "WHEN TO SEEK MEDICAL ATTENTION · KNOWING WHEN MORE HELP IS NEEDED",
  heading: "Some feeding concerns need prompt medical care.",
  intro: [
    "Many breastfeeding difficulties can be addressed through appropriate guidance.",
    "However, changes in your baby's health or significant breast symptoms should not be managed through routine lactation advice alone.",
  ],
  babyHeading: "Seek urgent medical assessment for your baby if:",
  babyPoints: [
    "Your baby is very sleepy, unusually difficult to wake or too weak to feed.",
    "Your baby is repeatedly refusing feeds or appears unable to feed adequately.",
    "You notice substantially fewer wet nappies than expected, particularly with other signs of dehydration.",
    "Your baby has breathing difficulties or appears seriously unwell.",
    "Your baby is under three months old and has a temperature of 38°C or higher.",
  ] as const,
  motherHeading: "Seek prompt medical assessment for yourself if:",
  motherPoints: [
    "You have a painful, red or swollen area of the breast, particularly with fever or flu-like symptoms.",
    "Breast or nipple pain is persistent, severe or worsening.",
    "You have concerning breast changes or a suspected infection.",
    "You feel significantly unwell while breastfeeding.",
  ] as const,
  uncertainTitle: "When feeding intake is uncertain",
  uncertainBody: [
    "If your baby may not be receiving enough milk, contact a qualified healthcare professional promptly.",
    "A feeding assessment may be needed alongside weight monitoring and an individual feeding plan.",
  ],
  closingNotes: [
    "Do not delay necessary medical care while waiting for a routine lactation appointment.",
    "The Birthwave's appointment and WhatsApp enquiry channels are not emergency services.",
  ] as const,
} as const;

export const lactationFaq = {
  eyebrow: "FREQUENTLY ASKED QUESTIONS · GOOD TO KNOW",
  heading: "Questions about lactation and breastfeeding.",
  items: [
    {
      question: "1. When should I consult a lactation counsellor?",
      answer:
        "You can seek lactation support during pregnancy for breastfeeding preparation, soon after childbirth or at any stage when feeding becomes difficult. Common reasons include latching concerns, nipple pain, milk-supply questions, pumping and adjusting feeding routines.",
    },
    {
      question: "2. What happens during a lactation consultation?",
      answer:
        "Your lactation professional may discuss your feeding history, your baby's age, feeding frequency, any discomfort and relevant weight or growth information. Depending on the consultation format and your consent, observing a feed may help identify possible positioning or attachment difficulties.",
    },
    {
      question: "3. Is breastfeeding supposed to be painful?",
      answer:
        "You may experience some sensitivity in the early days, but persistent pain, cracked nipples or worsening discomfort should be assessed. Attachment difficulties are one possible cause, although other medical concerns may also need consideration.",
    },
    {
      question: "4. How do I know whether my baby is getting enough milk?",
      answer:
        "Healthcare professionals assess several signs together, including feeding effectiveness, swallowing, wet nappies, weight changes and growth. If your baby seems unusually sleepy, feeds poorly or has fewer wet nappies than expected, seek appropriate medical advice.",
    },
    {
      question: "5. Does frequent feeding mean I have a low milk supply?",
      answer:
        "Not necessarily. Babies may feed frequently, particularly during certain developmental stages. Feeding frequency alone cannot determine whether your milk supply is sufficient. Your baby's intake and growth need to be considered.",
    },
    {
      question: "6. Can lactation counselling help after a C-section?",
      answer:
        "Yes. Breastfeeding after a Caesarean may involve additional positioning and comfort concerns during surgical recovery. Lactation guidance can help you explore suitable feeding positions and identify when medical or feeding-related assessment is needed.",
    },
    {
      question: "7. Can I seek support if my baby doesn't latch properly?",
      answer:
        "Yes. A feeding review can explore positioning, attachment and other relevant concerns. If your baby has a possible medical or anatomical difficulty affecting feeding, an appropriate clinician may need to assess it.",
    },
    {
      question: "8. Can I breastfeed if I've already introduced formula?",
      answer:
        "You can discuss breastfeeding and your baby's current feeding routine even if formula has been introduced. The appropriate approach depends on your milk supply, your baby's nutritional needs and your preferences. Do not stop medically recommended supplementary feeds without a suitable feeding assessment and plan.",
    },
    {
      question: "9. How can I increase my breast milk supply?",
      answer:
        "The appropriate approach depends on why supply is low or appears low. Support may involve checking milk transfer, feeding frequency, expressing and relevant maternal or infant health factors. There is no single supplement or home remedy that reliably works for everyone.",
    },
    {
      question: "10. Can I receive help with pumping and storing breast milk?",
      answer:
        "Yes. You can enquire about expressing, pumping and milk-storage guidance. Safe handling, storage temperatures, cleaning procedures and preparation should follow current recommendations, especially for premature or medically vulnerable babies.",
    },
    {
      question: "11. Can I continue breastfeeding after returning to work?",
      answer:
        "Many mothers continue breastfeeding or providing expressed breast milk after returning to work. Planning may involve pumping arrangements, safe storage, feeding routines and support from caregivers. Your approach can be adapted to your circumstances.",
    },
    {
      question: "12. How long should I breastfeed my baby?",
      answer:
        "WHO and UNICEF recommend exclusive breastfeeding for the first six months, followed by appropriate complementary foods from around six months while breastfeeding continues for up to two years or beyond. Individual medical circumstances and feeding needs may require tailored guidance.",
    },
    {
      question: "13. What if my baby was born prematurely?",
      answer:
        "Premature babies may have additional feeding and nutritional needs. Their paediatric or neonatal team should guide the feeding plan, and lactation support may complement that care where appropriate.",
    },
    {
      question: "14. Can I prepare for breastfeeding before delivery?",
      answer:
        "Yes. Antenatal breastfeeding education can help you understand early feeds, feeding cues, positioning and common concerns. You can discuss relevant preparation during your childbirth education journey or enquire about available individual guidance.",
    },
    {
      question: "15. Can my partner join a lactation consultation?",
      answer:
        "A partner or chosen support person may be involved if you wish and the consultation arrangements allow it. They may benefit from understanding feeding cues, practical support and ways to help during the early postpartum period.",
    },
    {
      question: "16. Where can I find breastfeeding support in Chennai?",
      answer:
        "The Birthwave is located in Nungambakkam, Chennai. You can contact the team to enquire about lactation counselling, appointment availability and the appropriate next steps for your feeding concerns.",
    },
  ] as const,
} as const;

export const lactationEnquiry = {
  eyebrow: "YOUR FEEDING JOURNEY MATTERS",
  heading: "Every feed brings questions. You deserve support and clear answers.",
  body: [
    "Whether your baby is struggling to latch, breastfeeding feels painful, you're worried about milk supply or you're preparing for a new feeding routine, you can seek guidance suited to your situation.",
    "At The Birthwave, lactation and breastfeeding support begins with understanding both your experience and your baby's needs.",
    "You don't need to have all the answers before reaching out.",
  ],
  primaryCta: { label: "BOOK A LACTATION CONSULTATION", href: "/contact?service=lactation#contact-form" },
  secondaryCta: { label: "CHAT WITH OUR TEAM", href: "https://wa.me/917904251378" },
  clinicName: "The Birthwave",
  address: "No. 8/15, Mahalingapuram Main Road, Nungambakkam, Chennai – 600034",
  phone: "+91 79042 51378",
  tagline: "Care that meets you where you are.",
  urgentNote:
    "For urgent medical concerns affecting you or your baby, seek appropriate medical care rather than using a routine appointment enquiry.",
} as const;

export const lactationMobileCta = {
  label: "BOOK A LACTATION CONSULTATION",
  href: "/contact?service=lactation#contact-form",
} as const;
