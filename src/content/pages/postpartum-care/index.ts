/**
 * Postpartum Recovery & Care — landing page content & placeholder imagery.
 *
 * Brand spelling uses "The Birthwave" consistently throughout.
 * Imagery slots with `src: null` use gradient placeholders.
 */

export interface PostpartumPlaceholderMedia {
  src: string | null;
  alt: string;
  placeholderLabel: string;
  gradient: string;
  objectPosition?: string;
}

export const postpartumImagery = {
  hero: {
    src: "/images/clinic/postpartum-consultation.webp",
    alt: "A Birthwave clinician speaking with two visitors during a postpartum consultation.",
    placeholderLabel: "Hero photography — placeholder",
    gradient:
      "radial-gradient(circle at 24% 24%, color-mix(in srgb, var(--color-terracotta) 28%, var(--color-paper)), color-mix(in srgb, var(--color-sky) 16%, var(--color-paper-dim)) 72%, color-mix(in srgb, var(--color-coral) 14%, var(--color-paper-dim)))",
  },
  understanding: {
    src: "/images/clinic/consultation.webp",
    alt: "A Birthwave clinician speaking with a visitor during a consultation.",
    placeholderLabel: "Postpartum recovery — placeholder",
    gradient:
      "linear-gradient(155deg, color-mix(in srgb, var(--color-terracotta) 20%, var(--color-paper)), color-mix(in srgb, var(--color-paper-dim) 90%, var(--color-sky) 10%))",
  },
  faq: {
    src: "/images/about/section1/frame_0030_2.90s.jpg",
    alt: "The Birthwave clinic exterior and front entrance.",
    placeholderLabel: "The Birthwave clinic entrance",
    gradient: "var(--color-paper-dim)",
  },
  pelvicFloor: {
    src: "/images/services/EXP07538-200kb.jpeg",
    alt: "A clinician reviewing a patient's file during a postpartum health assessment.",
    placeholderLabel: "Pelvic-floor care — placeholder",
    gradient:
      "linear-gradient(140deg, color-mix(in srgb, var(--color-sky) 20%, var(--color-paper)), color-mix(in srgb, var(--color-terracotta) 18%, var(--color-paper-dim)))",
  },
  breastfeeding: {
    src: "/images/clinic/birthwave-workshop-facilitator.png",
    alt: "A Birthwave workshop facilitator demonstrating with an infant doll.",
    objectPosition: "center",
    placeholderLabel: "Lactation support — placeholder",
    gradient:
      "linear-gradient(145deg, color-mix(in srgb, var(--color-terracotta) 22%, var(--color-paper)), color-mix(in srgb, var(--color-coral) 14%, var(--color-paper-dim)))",
  },
  feedingSupport: {
    src: "/images/services/postpartum-feeding-support.webp",
    alt: "A newborn's hand curled around a parent's finger.",
    placeholderLabel: "Feeding support",
    gradient: "var(--color-paper-dim)",
  },
  firstConsultation: {
    src: "/images/services/EXP01034-200kb.jpg",
    alt: "A clinician speaking with a patient during a hospital consultation.",
    placeholderLabel: "Postnatal consultation — placeholder",
    gradient:
      "linear-gradient(160deg, color-mix(in srgb, var(--color-terracotta) 22%, var(--color-paper)), color-mix(in srgb, var(--color-paper-dim) 88%, white))",
  },
  closing: {
    src: "/images/web-ready/contactus.jpg",
    alt: "The Birthwave clinic lounge with curved seating and warm lighting.",
    placeholderLabel: "Postpartum care — placeholder",
    gradient:
      "linear-gradient(135deg, color-mix(in srgb, var(--color-terracotta) 26%, var(--color-paper)), color-mix(in srgb, var(--color-coral) 16%, var(--color-paper-dim)))",
  },
} satisfies Record<string, PostpartumPlaceholderMedia>;

export type PostpartumImageKey = keyof typeof postpartumImagery;

export const postpartumHero = {
  eyebrow: "POSTPARTUM RECOVERY & CARE",
  headingLead: "Your baby has arrived.",
  headingEmphasis: "Your care",
  headingTail: "matters just as much.",
  subheadline: "Postpartum and postnatal care in Nungambakkam, Chennai.",
  body: [
    "Bringing your baby into the world is a significant moment. But your own journey doesn't end with childbirth.",
    "Your body is recovering, your emotions may be changing, and your everyday life is adjusting to a new rhythm. Whether you've had a vaginal birth or a Caesarean, you deserve time, attention and appropriate care for your recovery.",
    "At The Birthwave, postpartum care brings together medical follow-up and relevant support for physical healing, pelvic health, breastfeeding and emotional well-being.",
    "Because caring for your baby and caring for yourself are both important.",
  ],
  primaryCta: { label: "BOOK A POSTNATAL CONSULTATION", href: "/contact?service=postpartum-care#contact-form" },
  secondaryCta: { label: "EXPLORE POSTPARTUM CARE", href: "#postpartum-covers" },
  location: "The Birthwave · Nungambakkam, Chennai · By appointment",
} as const;

export const postpartumUnderstanding = {
  eyebrow: "AFTER CHILDBIRTH",
  heading: "Recovery isn't a deadline. It's a journey that deserves attention.",
  intro: [
    "The days and weeks after childbirth can bring many changes.",
    "You may be healing from stitches or a Caesarean incision, adjusting to feeding your baby, managing interrupted sleep or noticing changes in your pelvic floor.",
    "Some experiences are expected during recovery. Others may need medical assessment.",
  ],
  questionsHeading: "You might find yourself asking:",
  questions: [
    {
      icon: "bleeding",
      question: "“Is this bleeding normal?”",
      answer:
        "Some vaginal bleeding and discharge are expected after childbirth. However, the amount, pattern and associated symptoms matter. Heavy or worsening bleeding needs medical attention.",
    },
    {
      icon: "physicalRecovery",
      question: "“Why does my body still feel different?”",
      answer:
        "Pregnancy and childbirth affect muscles, tissues and everyday physical comfort. Recovery varies, and some symptoms may benefit from further evaluation.",
    },
    {
      icon: "activity",
      question: "“When will I feel ready for my usual activities?”",
      answer:
        "There isn't one timeline that suits everyone. Healing, energy levels, delivery type and any complications all influence your return to everyday activities.",
    },
    {
      icon: "emotionalSupport",
      question: "“What if I'm struggling emotionally?”",
      answer:
        "Emotional changes can occur after birth. If sadness, anxiety or distress persists or affects your daily life, professional support is important.",
    },
  ] as const,
  reassurance: [
    "You don't need to decide on your own whether a symptom is part of recovery or needs attention.",
    "A postnatal consultation can help you understand what you're experiencing.",
  ],
  cta: { label: "DISCUSS YOUR RECOVERY", href: "/contact?service=postpartum-care#contact-form" },
} as const;

export const postpartumCovers = {
  eyebrow: "CARE FOR THE WEEKS AND MONTHS AFTER BIRTH",
  heading: "Your recovery involves more than one part of your health.",
  intro: [
    "Postpartum care looks at your physical, emotional and practical needs after childbirth.",
    "Depending on your symptoms, delivery history and individual circumstances, your care may include:",
  ],
  items: [
    {
      number: "01",
      icon: "stethoscope",
      title: "Postnatal Medical Review",
      paragraphs: [
        "Your obstetrician can assess your recovery, discuss post-delivery bleeding, pain, blood pressure, healing and any concerns following childbirth.",
        "Women who experienced pregnancy complications, such as gestational diabetes or high blood pressure, may also need specific follow-up.",
      ],
    },
    {
      number: "02",
      icon: "heartPulse",
      title: "Recovery After Vaginal Birth",
      paragraphs: [
        "Discuss perineal discomfort, stitches, tears, bleeding, bowel or bladder symptoms and the gradual return to everyday activities.",
        "Your doctor can assess healing and advise whether additional treatment or specialist support is appropriate.",
      ],
    },
    {
      number: "03",
      icon: "shield",
      title: "Recovery After Caesarean Birth",
      paragraphs: [
        "A Caesarean is a surgical birth and requires appropriate postoperative care.",
        "Postnatal review may include wound healing, pain management, movement, symptoms that need attention and recovery after abdominal surgery.",
      ],
    },
    {
      number: "04",
      icon: "activity",
      title: "Pelvic-Floor & Physical Recovery",
      paragraphs: [
        "Pregnancy and childbirth can affect bladder control, bowel function, pelvic-floor muscles and abdominal strength.",
        "If you're experiencing urine leakage, pelvic discomfort, heaviness or movement-related symptoms, an assessment can help determine whether pelvic-health physiotherapy may be useful.",
      ],
    },
    {
      number: "05",
      icon: "baby",
      title: "Lactation & Breastfeeding Support",
      paragraphs: [
        "Breastfeeding can bring questions about positioning, latching, discomfort, feeding patterns and milk supply.",
        "Relevant lactation guidance can help you understand your concerns and identify whether additional maternal or newborn medical assessment is needed.",
      ],
    },
    {
      number: "06",
      icon: "cloudSun",
      title: "Emotional & Mental Well-being",
      paragraphs: [
        "The postpartum period can bring changes in mood, sleep, relationships and emotional health.",
        "Support may include discussing your experience, recognising symptoms that require professional assessment and identifying appropriate mental health care.",
      ],
    },
    {
      number: "07",
      icon: "utensils",
      title: "Nutrition, Rest & Gentle Movement",
      paragraphs: [
        "Recovery also involves nourishment, hydration, sleep and gradually returning to comfortable movement.",
        "Individual guidance can account for your medical history, feeding choices, activity level and any nutritional concerns.",
      ],
    },
    {
      number: "08",
      icon: "sparkles",
      title: "Reproductive & Intimate Health",
      paragraphs: [
        "Questions about returning to intimacy, discomfort during intercourse, contraception, menstrual changes and future pregnancy planning are also part of postpartum healthcare.",
        "Your gynaecologist can discuss these concerns privately and explain suitable options.",
      ],
    },
  ] as const,
  closingTitle: "Not every mother needs every service.",
  closingBody:
    "Your care should reflect what you've experienced, how you're recovering and what is clinically appropriate.",
} as const;

export const postpartumDeliveryRecovery = {
  eyebrow: "EVERY BIRTH. INDIVIDUAL RECOVERY.",
  heading: "Different birth experiences can bring different recovery needs.",
  intro: "No two recoveries are exactly alike, even when women have had the same type of delivery.",
  vaginal: {
    title: "After a Vaginal Birth",
    intro: "Your body begins recovering from the physical changes of pregnancy, labour and birth.",
    lead: "You may experience:",
    points: [
      "Vaginal bleeding and discharge as the uterus recovers.",
      "Perineal soreness or discomfort, particularly after a tear or stitches.",
      "Afterpains as the uterus contracts.",
      "Temporary changes in bladder or bowel function.",
      "Pelvic-floor weakness or discomfort.",
      "Fatigue and changes in daily movement.",
    ] as const,
    closing: [
      "Some symptoms improve gradually, while others may require further assessment.",
      "A postnatal review can help assess healing, discuss ongoing symptoms and guide your recovery.",
    ],
  },
  caesarean: {
    title: "After a Caesarean Birth",
    intro:
      "A Caesarean involves abdominal and uterine surgery, so recovery includes healing from the operation as well as the physical changes of pregnancy.",
    lead: "You may experience:",
    points: [
      "Discomfort around the incision.",
      "Pain or difficulty with certain movements.",
      "Vaginal bleeding after delivery.",
      "Fatigue and reduced comfort with everyday activities.",
      "Questions about incision care and prescribed medication.",
      "Concerns about feeding positions or returning to exercise.",
    ] as const,
    closing: [
      "Your doctor can explain wound-care instructions, signs of possible complications, pain management and how to increase activity safely.",
    ],
  },
  sharedTitle: "What matters in both types of recovery?",
  sharedBody: [
    "Whether you had a vaginal delivery or a C-section, your postnatal care should consider physical healing, pelvic health, emotional well-being, feeding concerns and appropriate medical follow-up.",
    "There isn't a correct speed at which every woman should recover.",
  ],
  cta: { label: "BOOK A RECOVERY VISIT", href: "/contact?service=postpartum-care#contact-form" },
} as const;

export const postpartumPelvicRehab = {
  eyebrow: "UNDERSTANDING YOUR BODY AFTER BIRTH",
  heading: "Some changes deserve more than a “wait and see”.",
  intro: [
    "Pregnancy and childbirth place changing demands on the pelvic floor, abdominal muscles and surrounding tissues.",
    "After birth, you may notice differences in bladder control, pelvic comfort or how your body responds to movement.",
    "These concerns can be discussed during postpartum care.",
  ],
  items: [
    {
      number: "01",
      title: "Pelvic-floor concerns",
      body: "Urine leakage when coughing, laughing or exercising, difficulty controlling bowel movements, or a feeling of heaviness in the pelvis may indicate a need for assessment.",
    },
    {
      number: "02",
      title: "Abdominal Muscle Changes",
      body: "Some women experience separation of the abdominal muscles, known as diastasis recti, after pregnancy. A physical assessment can help determine whether specific exercise guidance or rehabilitation may be appropriate.",
    },
    {
      number: "03",
      title: "Back, Hip & Pelvic Discomfort",
      body: "Changes in posture, lifting, feeding positions and recovery from childbirth can contribute to musculoskeletal discomfort. Persistent symptoms may benefit from evaluation and personalised physiotherapy.",
    },
    {
      number: "04",
      title: "Discomfort During Intimacy",
      body: "Pain, dryness, pelvic-floor tension or fear of penetration can affect intimacy after childbirth. A consultation can help explore possible causes and identify suitable care options.",
    },
    {
      number: "05",
      title: "Returning to Movement",
      body: "Gentle activity can form part of recovery when medically appropriate. The timing and type of exercise should consider delivery type, healing, symptoms and any complications.",
    },
  ] as const,
  howTitle: "How pelvic-health support may help",
  howParagraphs: [
    "A qualified professional can assess relevant symptoms, discuss pelvic-floor function and recommend exercises, rehabilitation or further medical evaluation where appropriate.",
    "Pelvic-floor recovery is not always about strengthening alone.",
    "Some women may need help with muscle coordination, relaxation, pain management or other concerns. An individual assessment is important before deciding on a rehabilitation programme.",
  ],
  cta: { label: "ENQUIRE ABOUT PELVIC HEALTH SUPPORT", href: "/contact?service=postpartum-care#contact-form" },
} as const;

export const postpartumBreastfeeding = {
  eyebrow: "FEEDING YOUR BABY",
  heading: "Feeding questions are part of your postpartum journey.",
  intro: [
    "Breastfeeding is often described as natural, but that doesn't mean it always feels easy from the beginning.",
    "You may be learning how to position your baby, wondering whether feeding is going well or experiencing discomfort that makes feeds difficult.",
  ],
  listHeading: "You can seek guidance for concerns such as:",
  concerns: [
    {
      title: "Latching & Positioning",
      body: "Discuss how your baby attaches to the breast and whether changes in positioning may help with feeding comfort.",
    },
    {
      title: "Breastfeeding Pain",
      body: "Persistent nipple pain, breast discomfort or painful feeding should be assessed rather than simply endured.",
    },
    {
      title: "Milk-Supply Concerns",
      body: "If you're worried about supply, feeding frequency or whether your baby is receiving enough milk, appropriate feeding and newborn assessment can help.",
    },
    {
      title: "Feeding After a C-section",
      body: "Finding comfortable feeding positions after abdominal surgery can take adjustment. Lactation guidance may help you explore positions suited to your recovery.",
    },
    {
      title: "Feeding & Newborn Health",
      body: "A baby's feeding pattern, weight gain and overall health are important parts of assessing feeding concerns. If there are questions about your baby's health or growth, a paediatric consultation may be appropriate.",
    },
  ] as const,
  supportTitle: "Support for your feeding journey",
  supportParagraphs: [
    "The Birthwave's care team includes lactation and paediatric professionals who can support relevant feeding and newborn-care concerns according to individual needs.",
    "Your recovery and your baby's well-being are connected, but each deserves appropriate attention.",
  ],
  cta: { label: "EXPLORE LACTATION & BREASTFEEDING SUPPORT", href: "/contact?service=postpartum-care#contact-form" },
} as const;

export const postpartumEmotional = {
  eyebrow: "EMOTIONAL WELL-BEING AFTER CHILDBIRTH · HOW YOU FEEL MATTERS",
  heading: "You can love your baby and still find this transition difficult.",
  intro: [
    "The arrival of a baby can bring joy, uncertainty, exhaustion and a wide range of emotions.",
    "You may feel connected to your new role while also missing familiar routines, experiencing worry or struggling with interrupted sleep.",
    "These experiences deserve space for honest conversation.",
  ],
  cardsHeading: "Understanding emotional changes",
  items: [
    {
      number: "01",
      title: "Baby Blues",
      body: "Some women experience temporary tearfulness, irritability or emotional changes in the first days after childbirth. These symptoms usually settle within about two weeks.",
    },
    {
      number: "02",
      title: "Postpartum Anxiety",
      body: "Persistent worry, racing thoughts, panic or fears that interfere with sleep or everyday life may need professional assessment.",
    },
    {
      number: "03",
      title: "Postpartum Depression",
      body: "Ongoing sadness, hopelessness, loss of interest, anxiety or difficulty functioning can be symptoms of postnatal depression. Postpartum depression can begin after childbirth and may require psychological or medical treatment.",
    },
    {
      number: "04",
      title: "Birth-Related Emotional Distress",
      body: "A difficult, unexpected or frightening birth experience may continue to affect how you feel afterwards. Talking about your experience and seeking appropriate assessment can be an important part of your care.",
    },
    {
      number: "05",
      title: "Changes in Relationships & Identity",
      body: "Adjusting to new responsibilities, physical changes and family expectations can influence emotional well-being. You may want help understanding your feelings and discussing your need for support.",
    },
  ] as const,
  reachOutTitle: "When should you reach out?",
  reachOutParagraphs: [
    "If emotional symptoms persist, intensify or affect your daily functioning, speak with your obstetrician or a qualified mental health professional.",
    "You don't need to wait for symptoms to become severe.",
    "Postpartum mental health conditions are treatable, and appropriate professional care is available.",
  ],
  importantNote:
    "Important: Thoughts of harming yourself or your baby, hallucinations, severe confusion or rapidly changing behaviour require immediate emergency medical assessment.",
  cta: { label: "Enquire about emotional support", href: "/contact?service=postpartum-care#contact-form" },
} as const;

export const postpartumSafety = {
  eyebrow: "KNOWING WHEN TO SEEK MEDICAL HELP · YOUR SAFETY MATTERS",
  heading: "Some symptoms should never wait for a routine appointment.",
  intro:
    "Recovery can involve discomfort and unfamiliar changes, but certain symptoms may indicate a serious postpartum complication.",
  emergencyHeading: "Seek emergency medical care if you experience:",
  emergencyPoints: [
    "Heavy vaginal bleeding, such as soaking a pad in an hour, passing very large clots or bleeding accompanied by faintness.",
    "Chest pain, difficulty breathing or a racing heartbeat with concerning symptoms.",
    "A severe headache that does not settle, particularly with blurred vision or other visual changes.",
    "Fainting, seizures or severe confusion.",
    "Severe abdominal pain that does not improve.",
    "Significant pain, redness or swelling in one leg.",
    "Thoughts of harming yourself or your baby, hallucinations or severe behavioural changes.",
  ] as const,
  promptHeading: "Contact a healthcare professional promptly for:",
  promptPoints: [
    "Fever of 38°C or higher.",
    "Increasing pain, redness, swelling or discharge around a Caesarean incision or perineal wound.",
    "Foul-smelling vaginal discharge.",
    "Increasing breast pain, redness or swelling, particularly with fever or feeling unwell.",
    "Persistent urinary or bowel difficulties.",
    "Emotional symptoms that continue, worsen or interfere with everyday life.",
  ] as const,
  notes: [
    "These examples are not a complete list of possible complications.",
    "If something feels seriously wrong, seek immediate medical care.",
    "Tell the healthcare team that you have recently given birth, even if several months have passed.",
    "The Birthwave's routine appointment form and WhatsApp enquiry service are not emergency-response channels.",
  ] as const,
} as const;

export const postpartumTimeline = {
  eyebrow: "RECOVERY THROUGH THE POSTPARTUM PERIOD · CARE AS YOUR NEEDS CHANGE",
  heading: "Your needs may change from week to week.",
  intro: [
    "Postpartum care is not limited to one appointment or a single recovery milestone.",
    "The right follow-up schedule depends on your medical history, delivery experience and current health.",
  ],
  phases: [
    {
      number: "01",
      stage: "The First Days",
      subtitle: "Early recovery and medical observation",
      paragraphs: [
        "Initial postnatal care focuses on monitoring bleeding, pain, blood pressure and other relevant health signs, supporting feeding and identifying early complications.",
        "Your delivery team will guide immediate post-birth care and discharge planning.",
      ],
    },
    {
      number: "02",
      stage: "The First Weeks",
      subtitle: "Healing and adjustment",
      paragraphs: [
        "As you settle at home, questions may arise about bleeding, stitches, wound care, fatigue, breastfeeding, bladder symptoms and emotional well-being.",
        "Early follow-up helps address these concerns and identify whether further assessment is necessary.",
      ],
    },
    {
      number: "03",
      stage: "Around Six Weeks and Beyond",
      subtitle: "Reviewing your recovery",
      paragraphs: [
        "A comprehensive postnatal review can consider physical healing, pelvic health, emotional well-being, reproductive health, feeding concerns and any ongoing medical conditions.",
        "Some women need additional review sooner or more frequently.",
      ],
    },
    {
      number: "04",
      stage: "The Following Months",
      subtitle: "Support as your body and routine change",
      paragraphs: [
        "Persistent pelvic-floor symptoms, pain, emotional concerns or difficulty returning to everyday activities may still deserve attention.",
        "Postpartum recovery and related health needs do not always end at six weeks.",
      ],
    },
  ] as const,
  individualTitle: "Your follow-up should be individual",
  individualBody:
    "Regular postnatal check-ups are important. Your obstetrician or treating team can explain the timing of appointments, including any early reviews required because of your delivery or medical history.",
  cta: { label: "DISCUSS YOUR POSTNATAL FOLLOW-UP", href: "/contact?service=postpartum-care#contact-form" },
} as const;

export const postpartumFirstConsultation = {
  eyebrow: "YOUR FIRST POSTNATAL CONSULTATION · START WITH YOUR QUESTIONS",
  heading: "You don't have to know what's normal before asking.",
  intro:
    "A postpartum consultation provides an opportunity to discuss how you're recovering physically and emotionally.",
  steps: [
    {
      number: "01",
      title: "Tell Us About Your Birth",
      body: "Your doctor may ask about your delivery type, hospital stay, medical history, medications, any complications and the recovery advice you received.",
    },
    {
      number: "02",
      title: "Talk About Your Current Concerns",
      body: "Discuss bleeding, pain, healing, feeding, bladder or bowel symptoms, sleep, mood and any difficulties with everyday activities. You can prioritise the questions that matter most to you.",
    },
    {
      number: "03",
      title: "Understand Whether an Assessment Is Needed",
      body: "Depending on your symptoms, your doctor may recommend an examination, blood pressure check, investigation or review by another qualified professional. Any intimate examination should be explained and performed only with informed consent.",
    },
    {
      number: "04",
      title: "Plan Your Next Steps",
      body: "Your consultation may result in reassurance, medical treatment, follow-up, rehabilitation guidance or referral to an appropriate professional.",
    },
  ] as const,
  bringTitle: "What can you bring?",
  bringItems: [
    "Your hospital discharge summary, if available.",
    "Details of prescribed medicines.",
    "Any relevant reports or follow-up instructions.",
    "A note of symptoms or changes you've noticed.",
    "Questions about recovery, feeding, pelvic health, intimacy or contraception.",
  ] as const,
  bringNote: "You can still begin with a consultation if you do not have every document.",
  cta: { label: "BOOK YOUR POSTNATAL CONSULTATION", href: "/contact?service=postpartum-care#contact-form" },
} as const;

export const postpartumClinicians = {
  eyebrow: "THE PEOPLE BEHIND YOUR CARE · DOCTOR-LED, CONNECTED SUPPORT",
  heading: "Different concerns may need different kinds of care.",
  intro:
    "At The Birthwave, postpartum support begins with understanding your needs and identifying the appropriate professional.",
  leadClinician: {
    id: "dr-santoshi-nandigam",
    name: "Dr. Santoshi Nandigam",
    role: "Founder · Obstetrician & Gynaecologist",
    credentials: "MBBS, DNB — Obstetrics & Gynaecology",
    bio: [
      "Dr. Santoshi Nandigam provides obstetric and gynaecological care across pregnancy, childbirth and recovery.",
      "Postnatal consultations can help women discuss medical recovery, symptoms following childbirth, healing concerns and relevant reproductive health questions.",
      "Her approach considers the mother's individual experience and the need for appropriate follow-up beyond delivery.",
    ],
    profileHref: "/doctors/dr-santoshi-nandigam",
    cta: { label: "BOOK A POSTNATAL VISIT", href: "/contact?service=postpartum-care#contact-form" },
  },
  teamMembers: [
    {
      id: "dr-adithi-nair",
      name: "Dr. Adithi Nair",
      role: "Pelvic Floor Therapy · Vaginismus Coach",
      credentials: "Pelvic-Health Care Team",
      bio: [
        "Dr. Adithi Nair is part of The Birthwave's pelvic-health care team.",
        "Women experiencing relevant pelvic-floor difficulties, discomfort or intimacy-related concerns after childbirth may enquire about an appropriate pelvic-health assessment and support pathway.",
      ],
      profileHref: "/doctors/dr-adithi-nair",
    },
    {
      id: "sheethal-sathya",
      name: "Sheethal Sathya",
      role: "Childbirth Educator · Lactation Consultant",
      credentials: "DONA-certified Birth Doula · Lactation Counsellor",
      bio: [
        "Sheethal brings lactation and childbirth education experience to The Birthwave's supportive-care team.",
        "Mothers with breastfeeding concerns can enquire about guidance related to latching, positioning, feeding comfort and early feeding experiences.",
      ],
      profileHref: "/doctors/sheethal-sathya",
    },
    {
      id: "deepa",
      name: "Deepa",
      role: "Mental Health Team",
      credentials: "M.Sc Psychology",
      bio: [
        "Deepa is part of The Birthwave's emotional well-being team.",
        "Women experiencing emotional adjustment concerns can discuss the appropriate support pathway with the clinic, including whether assessment or treatment by another qualified mental health professional is needed.",
      ],
      profileHref: "/doctors/deepa",
    },
    {
      id: "dr-deepika-sivathanu",
      name: "Dr. Deepika Sivathanu",
      role: "Newborn & Paediatric Care · Paediatrician",
      credentials: "MBBS, MD — Paediatrics",
      bio: [
        "For questions about your baby's health, feeding, growth and early development, The Birthwave also offers a dedicated newborn and paediatric care pathway.",
      ],
      profileHref: "/doctors/dr-deepika-sivathanu",
      pathwayHref: "/services/newborn-pediatric-care",
      pathwayLabel: "Explore Newborn & Paediatric Care",
    },
  ] as const,
  note: "Consultation availability, individual professional scope and any required referrals should be confirmed when booking.",
} as const;

export const postpartumFaq = {
  eyebrow: "FREQUENTLY ASKED QUESTIONS · GOOD TO KNOW",
  heading: "Questions about recovery after childbirth.",
  items: [
    {
      question: "1. What is postpartum care, and why is it important?",
      answer:
        "Postpartum care, also called postnatal care, includes medical follow-up and relevant support after childbirth. It helps assess physical recovery, emotional well-being, feeding concerns, pelvic health and any medical conditions requiring continued attention.",
    },
    {
      question: "2. When should I have a postpartum check-up?",
      answer:
        "Postnatal checks begin soon after birth, with further follow-up during the first weeks. ACOG recommends early contact with a maternity-care professional and a comprehensive assessment no later than 12 weeks after delivery. Your own schedule may differ based on your needs and your treating doctor's advice.",
    },
    {
      question: "3. How long does postpartum recovery take?",
      answer:
        "Recovery differs from person to person. Initial healing often occurs over several weeks, but some physical or emotional changes continue for months. Delivery type, complications, health conditions and individual circumstances all influence recovery.",
    },
    {
      question: "4. Is recovery after a C-section different from recovery after vaginal delivery?",
      answer:
        "Yes. Both involve recovery from pregnancy and childbirth, but a C-section also requires healing after abdominal surgery. Your doctor can advise on incision care, pain relief, movement and appropriate follow-up. Vaginal birth may involve different concerns, including perineal healing or pelvic-floor symptoms.",
    },
    {
      question: "5. How long is bleeding normal after childbirth?",
      answer:
        "Postpartum bleeding, known as lochia, generally decreases over time and may continue for several weeks. The duration and pattern vary. Seek urgent medical attention for unusually heavy bleeding, large clots, faintness or other concerning symptoms.",
    },
    {
      question: "6. Is urine leakage after childbirth normal?",
      answer:
        "Urinary leakage can occur after pregnancy or childbirth, but you do not have to accept persistent leakage as something you must live with. A postnatal assessment can help determine whether pelvic-floor physiotherapy, further medical evaluation or other treatment is appropriate.",
    },
    {
      question: "7. What is diastasis recti?",
      answer:
        "Diastasis recti refers to separation of the abdominal muscles along the midline. It can occur during pregnancy. If you have concerns about abdominal function or symptoms that persist after birth, an appropriately qualified professional can assess your needs and recommend suitable rehabilitation.",
    },
    {
      question: "8. When can I start exercising after delivery?",
      answer:
        "The right time depends on your delivery, recovery, symptoms and medical history. Gentle movement may be possible relatively early, but higher-impact or strenuous activities often require a more gradual return. Seek individual guidance, particularly after a C-section, complicated delivery or significant pelvic-floor symptoms.",
    },
    {
      question: "9. Can I get help with breastfeeding after a C-section?",
      answer:
        "Yes. Breastfeeding after a Caesarean may involve finding comfortable feeding positions and managing pain or movement limitations during recovery. Lactation guidance can help you explore feeding options and identify concerns requiring medical assessment.",
    },
    {
      question: "10. How do I know if I have postpartum depression?",
      answer:
        "Persistent sadness, anxiety, hopelessness, loss of interest or difficulty coping may indicate a mental health concern. These symptoms deserve professional assessment, especially when they last beyond the early days or interfere with everyday life. Do not wait for a routine appointment if symptoms are severe.",
    },
    {
      question: "11. When is it safe to resume sexual intimacy after childbirth?",
      answer:
        "There is no single date that is right for everyone. Physical healing, comfort, emotional readiness and any complications matter. If you experience pain, dryness, fear or pelvic-floor symptoms, discuss them with your healthcare professional. Contraception is important if pregnancy is not desired because fertility may return before regular periods resume.",
    },
    {
      question: "12. Can postpartum care include nutrition and emotional support?",
      answer:
        "Yes. Nutrition and emotional well-being can be important parts of postpartum recovery. The appropriate support depends on your individual needs and should complement, rather than replace, necessary medical assessment or treatment.",
    },
    {
      question: "13. Can I book a postnatal consultation if my delivery was at another hospital?",
      answer:
        "You may contact The Birthwave to enquire about an appointment. The team can clarify available postnatal services, relevant medical records and whether your concern requires review by your delivery hospital or another specialist.",
    },
    {
      question: "14. Do I need a separate appointment for my baby's health?",
      answer:
        "Maternal postpartum care and newborn medical care address different needs. Depending on your concerns, a separate paediatric consultation may be recommended for your baby.",
    },
    {
      question: "15. What symptoms should I never ignore after childbirth?",
      answer:
        "Heavy bleeding, chest pain, difficulty breathing, severe headache with visual changes, fainting, fever with significant illness, severe abdominal pain, one-sided leg swelling or thoughts of self-harm require urgent medical attention. Do not use a routine appointment request for emergencies.",
    },
  ] as const,
} as const;

export const postpartumEnquiry = {
  eyebrow: "CARE DOESN'T END AT CHILDBIRTH",
  heading: "You've been caring for your baby. Your recovery deserves care too.",
  body: [
    "Whether you're healing from a vaginal delivery or a C-section, navigating breastfeeding, managing pelvic-floor symptoms or finding the transition emotionally difficult, your questions deserve attention.",
    "At The Birthwave, postpartum care begins by understanding how you're recovering and what kind of support may be appropriate for you.",
    "You don't need to have everything figured out before reaching out.",
  ],
  primaryCta: { label: "BOOK POSTNATAL VISIT", href: "/contact?service=postpartum-care#contact-form" },
  secondaryCta: { label: "CHAT WITH OUR TEAM", href: "https://wa.me/917904251378" },
  clinicName: "The Birthwave",
  address: "No. 8/15, Mahalingapuram Main Road, Nungambakkam, Chennai – 600034",
  phone: "+91 79042 51378",
  tagline: "Care that meets you where you are.",
  urgentNote:
    "For urgent symptoms, seek emergency medical care rather than submitting an appointment enquiry.",
} as const;

export const postpartumMobileCta = {
  label: "BOOK A POSTNATAL CONSULTATION",
  href: "/contact?service=postpartum-care#contact-form",
} as const;
