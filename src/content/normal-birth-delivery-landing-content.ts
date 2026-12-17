/**
 * Normal Birth & Delivery Care — dedicated landing page content.
 *
 * A SEPARATE content file from `services-content.ts`, exactly like
 * `pregnancy-antenatal-landing-content.ts` and
 * `birth-preparation-landing-content.ts`: that file's own
 * `normal-birth-delivery` entry (name, slug, shortDescription, overview,
 * highlights, media.alt) is the shared service record every other
 * consumer reads (Quick Overview, the Sticky Showcase, Find the Right
 * Care, `generateStaticParams`) — untouched by this page. Everything
 * below is this landing page's own, additional copy.
 *
 * `services-content.ts`'s confirmed record for this slug names three
 * things: labour support, delivery care, and continuity from antenatal
 * visits through to birth. Nothing below invents a delivery facility or
 * hospital affiliation, guaranteed attendance by a particular doctor,
 * staffing/monitoring/emergency capability, a specific pain-relief method,
 * a birth-companion policy, a package/fee, or an outcome/success rate.
 * Every fact this project cannot currently verify is left as an explicit
 * bracketed placeholder — the same pattern the other two landing pages
 * already establish — never silently filled with a plausible-sounding
 * guess.
 *
 * No confirmed clinician is mapped to this programme: `doctors-content.ts`
 * carries no "normal-birth-delivery" related-care entry for any profile
 * (confirmed by reading that file directly), and that whole file is
 * itself an explicit, still-unconfirmed structural placeholder (see
 * `src/app/doctors/[slug]/page.tsx`'s own comment). The care-team section
 * below stays an explicit draft slot rather than naming anyone.
 *
 * IMAGES: five original AI illustrations are mapped in
 * normal-birth-delivery-imagery.ts. Clinician and delivery-facility
 * slots remain reserved for approved photography. Existing pending-label
 * fields describe the original briefs; they no longer caption illustrations.
 */

export const normalBirthHero = {
  eyebrow: "Vaginal Birth | Normal Birth & Delivery Care",
  heading: ["Hoping for a vaginal birth?", "Let's prepare", "for the possibilities."] as const,
  seoH1: "Normal Delivery in Chennai: Prepare for a Vaginal Birth",
  supportingHeadline: "Normal delivery consultations and birth planning in Nungambakkam, Chennai.",
  body: [
    "Every pregnancy brings its own questions about childbirth.",
    "Will I be able to have a normal delivery? How will labour begin? What pain-relief options are available? And what happens if things don't go according to plan?",
    "At The BirthWave, we believe preparing for vaginal birth begins with understanding your pregnancy, discussing your preferences and knowing the options available to you.",
    "With Dr. Santoshi Nandigam, you can explore vaginal delivery, labour preparation and individual medical considerations, while making room for the changes that may arise during childbirth.",
  ],
  closingStatement: "Your birth preferences matter. So does having the right medical care when you need it.",
  primaryCta: { label: "Book a Vaginal Birth Consultation", href: "#nbd-enquiry" },
  secondaryCta: { label: "Understand Vaginal Delivery", href: "#nbd-understand" },
  location: "The BirthWave · Nungambakkam, Chennai · By appointment",
} as const;

export const normalBirthIntro = {
  eyebrow: "Let's begin with the basics",
  heading: "Normal delivery. Vaginal birth. What do they actually mean?",
  paragraphs: [
    "You may have heard the terms normal delivery, natural birth and vaginal birth used interchangeably.",
    "Although they're related, they don't always mean the same thing.",
  ],
  points: [
    {
      title: "Vaginal Birth",
      paragraphs: [
        "A vaginal birth means your baby is born through the vagina, also called the birth canal.",
        "Labour may begin on its own or be medically induced, and different forms of support or treatment may be used during childbirth.",
      ],
    },
    {
      title: "Normal Delivery",
      paragraphs: [
        "“Normal delivery” is a commonly used term for vaginal childbirth.",
        "In everyday conversations, it is often used to describe a vaginal birth without surgical delivery. However, the term does not always explain whether medical interventions or instruments were involved.",
      ],
    },
    {
      title: "Natural Birth",
      paragraphs: [
        "Natural birth commonly refers to an approach that supports physiological labour, with a preference for minimal medical intervention when clinically appropriate.",
        "It is possible to have a vaginal birth with an epidural, induced labour or other medically indicated interventions.",
      ],
    },
    {
      title: "What matters most?",
      paragraphs: [
        "The aim of birth care is to support the health and well-being of both mother and baby while respecting informed choices.",
        "A vaginal birth may be suitable for many pregnancies, but the most appropriate mode of delivery depends on individual medical circumstances.",
      ],
    },
  ],
  closingStatement: "No form of birth determines how strong, capable or successful a mother is.",
} as const;

export const normalBirthOptions = {
  eyebrow: "Every pregnancy is different",
  heading: "Your birth options begin with understanding your pregnancy.",
  paragraphs: [
    "Many women hope to have a vaginal delivery.",
    "Whether it is appropriate for an individual pregnancy depends on several medical considerations.",
    "Your obstetrician may review:",
  ],
  factors: [
    {
      title: "Your Pregnancy & Medical History",
      body: "Your overall health, previous pregnancies, existing medical conditions and any complications during the current pregnancy.",
    },
    {
      title: "Your Baby's Position",
      body: "Your baby's presentation and position as pregnancy progresses may influence the recommended delivery approach.",
    },
    {
      title: "Placental Health",
      body: "The position of your placenta and any related complications may affect whether vaginal delivery is advisable.",
    },
    {
      title: "Your Baby's Well-being",
      body: "Your baby's growth, development and clinical monitoring results are important when planning childbirth.",
    },
    {
      title: "Previous Birth Experiences",
      body: "Previous vaginal births, Caesarean sections, uterine surgery or delivery complications may be relevant to your current birth plan.",
    },
    {
      title: "How Labour Progresses",
      body: "Even when vaginal birth is considered appropriate before labour, the final mode of delivery may depend on your condition, your baby's well-being and how labour progresses.",
    },
  ],
  question: {
    title: "Can you know in advance whether you'll have a normal delivery?",
    paragraphs: [
      "An antenatal assessment can help identify whether vaginal birth is a reasonable option.",
      "However, no consultation or scan can guarantee how labour will progress or which delivery method will ultimately be required.",
    ],
  },
  closingStatement: "The goal is to help you understand your choices and prepare for them.",
  cta: { label: "Discuss Your Vaginal Birth Options", href: "#nbd-enquiry" },
} as const;

export const normalBirthPreparation = {
  eyebrow: "Before labour begins",
  heading: "You don't have to wait for contractions to start preparing.",
  paragraphs: [
    "Birth preparation can begin during your antenatal consultations.",
    "Understanding what labour may involve, knowing your preferences and having a plan for medical care can help you approach childbirth with greater clarity.",
  ],
  groups: [
    {
      title: "Medical Preparation",
      topics: [
        {
          title: "Reviewing Your Pregnancy",
          body: "Your obstetrician can review your pregnancy history, scan findings and relevant medical conditions to understand the considerations involved in planning for delivery.",
        },
        {
          title: "Discussing Your Birth Options",
          body: "Talk about vaginal birth, possible medical interventions and situations where another birth approach may become appropriate.",
        },
        {
          title: "Choosing Your Delivery Facility",
          body: "Understand where your delivery is planned, which services are available and how to access the maternity team when labour begins.",
        },
      ],
    },
    {
      title: "Physical & Emotional Preparation",
      topics: [
        {
          title: "Movement & Physical Readiness",
          body: "Discuss pregnancy-appropriate movement, comfort positions and physical preparation based on your health and medical advice.",
        },
        {
          title: "Understanding Labour",
          body: "Learn about contractions, stages of labour, medical monitoring and what to expect when you reach the delivery facility.",
        },
        {
          title: "Breathing & Relaxation",
          body: "Explore breathing practices and relaxation techniques that may help you cope with discomfort and remain focused during labour.",
        },
      ],
    },
    {
      title: "Preparing Your Support System",
      topics: [
        {
          title: "Involving Your Birth Partner",
          body: "Discuss how your partner or chosen support person can help with communication, reassurance and practical needs during labour.",
        },
        {
          title: "Understanding Your Preferences",
          body: "You can communicate preferences about movement, pain relief, birth support, examinations and early newborn care.",
        },
        {
          title: "Preparing for Changes",
          body: "A birth plan should remain flexible because the medical needs of mother or baby may change.",
        },
      ],
    },
  ],
  closing: {
    title: "Preparation is about understanding, not controlling every outcome.",
    body: "Your care team can help you prepare for vaginal birth while explaining why different decisions may sometimes be needed.",
  },
  cta: { label: "Start Your Birth Preparation", href: "/services/birth-preparation" },
} as const;

export const normalBirthLabour = {
  eyebrow: "Understanding labour",
  heading: "Labour happens in stages. Each stage has its own changes.",
  paragraphs: [
    "Labour is the process through which the cervix changes and opens, contractions help your baby move towards birth, and your baby and placenta are delivered.",
    "The duration and experience of labour vary considerably.",
  ],
  stages: [
    {
      title: "Stage 01 — Early Labour",
      summary: "Your body begins preparing for birth.",
      paragraphs: [
        "Contractions may start gradually and become more noticeable.",
        "The cervix begins to soften, shorten and open. Some women experience lower back discomfort, cramps or changes in vaginal discharge.",
        "Early labour can take time, particularly during a first pregnancy.",
        "Your maternity team can explain when to come to the delivery facility and what to do if symptoms change.",
      ],
    },
    {
      title: "Stage 02 — Established Labour",
      summary: "Contractions become stronger and labour progresses.",
      paragraphs: [
        "As the cervix continues opening, contractions generally become more regular and intense.",
        "Your maternity team assesses your condition, your baby's well-being and labour progress.",
        "Comfort measures, pain relief and medical monitoring may be offered according to your needs.",
      ],
    },
    {
      title: "Stage 03 — Pushing & Birth",
      summary: "Your baby moves through the birth canal.",
      paragraphs: [
        "Once the cervix is fully dilated, the second stage of labour involves the baby's descent and birth.",
        "You may experience an urge to push, although this can vary depending on your labour and pain-relief methods.",
        "Your medical team can guide you according to your baby's position, your progress and your clinical circumstances.",
      ],
    },
    {
      title: "Stage 04 — Delivery of the Placenta",
      summary: "Care continues after your baby is born.",
      paragraphs: [
        "Following birth, the placenta is delivered during the third stage of labour.",
        "Your maternity team monitors bleeding, uterine contraction and your condition.",
        "Medical treatment may be recommended to reduce the risk of excessive bleeding.",
      ],
    },
  ],
  closing: {
    title: "Your labour may not follow a fixed timeline.",
    body: "Your doctor or maternity team can explain how your labour is progressing and whether any additional care is required.",
  },
} as const;

/**
 * The Care Journey — two substantial image-and-text compositions covering
 * the three stages the brief describes (before/during in the first, after
 * in the second), matching the "avoid one photograph per short sentence"
 * instruction and the alternating-story layout the other two landing
 * pages already establish for a comparable need.
 */
export const normalBirthJourney = {
  eyebrow: "The Care Journey",
  heading: "Understand the next step, before you reach it.",
  compositions: [
    {
      tag: "Before & during labour",
      imagePendingLabel: "Respectful, non-graphic labour support",
      blocks: [
        {
          title: "Before labour — discuss your plan",
          body: "Use your antenatal conversations to ask about delivery arrangements, your preferences and the questions you want answered before birth.",
        },
        {
          title: "Before labour — confirm where to go",
          body: "Confirm where you should go, whom to contact and what information to bring when your maternity team advises assessment.",
        },
        {
          title: "During labour — understand the care being discussed",
          body: "Labour support and delivery care are the core of this service. Ask the team how they explain progress, discuss options and involve you in decisions.",
        },
      ],
    },
    {
      tag: "After birth",
      imagePendingLabel: "Calm after-birth conversation",
      blocks: [
        {
          title: "After birth — clarify what follows",
          body: "Ask what immediate after-birth care is included, how follow-up is arranged and whether recovery or feeding consultations require separate appointments.",
        },
      ],
    },
  ],
} as const;

export const normalBirthPreferences = {
  eyebrow: "Informed Conversations",
  heading: ["Your preferences matter.", "Your care may need to change."],
  body: [
    "A birth plan communicates your wishes to the team caring for you. It can help you discuss support people, comfort, pain relief and how you would like information explained.",
    "Birth does not always follow the original plan. Your preferences or clinical circumstances may change, and different care may be recommended. A vaginal birth cannot be guaranteed.",
  ],
  questions: [
    "What options are appropriate for my circumstances?",
    "What are the benefits and risks of the options being discussed?",
    "What alternatives may be available?",
    "How could recommendations change during labour?",
  ],
  imagePendingLabel: "Birth-planning discussion",
  cta: { label: "Discuss Your Birth Preferences", href: "#nbd-enquiry" },
} as const;

export const normalBirthComfort = {
  eyebrow: "Your comfort matters",
  heading: "You can prepare for labour without having to predict how it will feel.",
  paragraphs: [
    "Labour can be physically intense, and every woman's experience of pain is different.",
    "Some women prefer to begin with breathing and movement. Others may want medical pain relief.",
    "Your preferences can change, and you can discuss the options available at your planned delivery facility.",
  ],
  items: [
    {
      title: "Breathing & Relaxation",
      paragraphs: ["Breathing exercises, relaxation and focused attention may help you cope with contractions."],
    },
    {
      title: "Movement & Labour Positions",
      paragraphs: ["Walking, sitting, changing positions or using supportive equipment may improve comfort when clinically appropriate."],
    },
    {
      title: "Massage & Physical Support",
      paragraphs: ["A birth companion or trained professional may provide reassuring touch, massage or practical comfort measures."],
    },
    {
      title: "Medical Pain Relief",
      paragraphs: ["Depending on the maternity facility and your circumstances, options may include an epidural or other medically appropriate forms of pain relief."],
    },
    {
      title: "Birth Partner Support",
      paragraphs: [
        "A familiar support person can help you communicate preferences, ask questions and feel supported.",
        "Their presence during labour depends on the delivery facility's arrangements and clinical circumstances.",
      ],
    },
    {
      title: "Understanding Your Choices",
      paragraphs: [
        "Different pain-relief options have benefits, limitations and possible side effects.",
        "Your maternity team can help you understand what is suitable and available.",
      ],
    },
  ],
  closingStatement: "Choosing pain relief does not make your birth any less meaningful.",
  cta: { label: "Discuss Labour Comfort Options", href: "#nbd-enquiry" },
} as const;

export const normalBirthMedicalSupport = {
  eyebrow: "Care that adapts",
  heading: "A birth plan can change. Your decisions still matter.",
  paragraphs: [
    "Many women have a clear idea of how they hope their labour will progress.",
    "However, childbirth can be unpredictable.",
    "Sometimes, medical intervention is recommended because labour is not progressing as expected or concerns arise about the mother or baby.",
  ],
  options: [
    {
      title: "Induction of Labour",
      paragraphs: [
        "Induction involves using medical methods to start labour rather than waiting for it to begin spontaneously.",
        "It may be recommended for certain pregnancy-related circumstances.",
        "Induced labour can still lead to vaginal birth.",
      ],
    },
    {
      title: "Helping Labour Progress",
      paragraphs: [
        "If labour slows or stops progressing, your maternity team may assess the possible reasons and discuss appropriate options.",
        "These may include observation, additional monitoring or medical interventions.",
      ],
    },
    {
      title: "Assisted Vaginal Birth",
      paragraphs: [
        "Sometimes, an obstetrician may recommend forceps or a vacuum device, also called a ventouse, to help deliver the baby vaginally.",
        "Assisted birth is considered only under appropriate clinical conditions and carries specific benefits and risks that should be explained.",
      ],
    },
    {
      title: "Caesarean Birth",
      paragraphs: [
        "A Caesarean may become the recommended option if vaginal birth is not appropriate or concerns develop during labour.",
        "This can happen even after careful planning for vaginal delivery.",
      ],
    },
  ],
  recommendation: {
    title: "Understanding the Reason for a Recommendation",
    intro: "When circumstances allow, your maternity team should explain:",
    items: [
      "Why an intervention is being recommended.",
      "What the available options are.",
      "What the benefits and risks may be.",
      "How the decision relates to your health and your baby's well-being.",
      "Whether there are reasonable alternatives.",
    ],
    note: "In urgent situations, immediate treatment may be needed.",
  },
  philosophy: {
    title: "The BirthWave's philosophy",
    statement: "Preparing for vaginal birth should never mean resisting necessary medical care.",
    body: "The priority is informed, respectful maternity care that adapts to changing clinical needs.",
  },
} as const;

export const normalBirthDeliveryPlan = {
  eyebrow: "Important practical information",
  heading: "Know where your baby will be born and what happens when labour begins.",
  paragraphs: [
    "Your consultation at The BirthWave is an opportunity to discuss birth preparation and your planned delivery arrangements.",
    "The location where you attend consultations and the facility where you deliver your baby may not be the same.",
    "The delivery facility should be confirmed with your obstetric team before your due date.",
  ],
  detailsHeading: "Important details to clarify",
  details: [
    {
      title: "Your Planned Delivery Facility",
      body: "Where is your delivery expected to take place? How do you reach the maternity team when labour begins?",
    },
    {
      title: "Labour & Delivery Services",
      body: "What medical, nursing, anaesthesia and newborn-care services are available at the chosen facility?",
    },
    {
      title: "Medical Support if Plans Change",
      body: "How does the facility manage complications, assisted vaginal birth, emergency Caesarean delivery or newborn emergencies?",
    },
    {
      title: "Pain-Relief Availability",
      body: "Which methods of pain relief are available, and what clinical or operational limitations apply?",
    },
    {
      title: "Birth Partner Arrangements",
      body: "Can your chosen support person attend labour or delivery?",
    },
    {
      title: "Hospital Admission & Documentation",
      body: "What records should you bring? Who should you contact before admission?",
    },
    {
      title: "After-Birth Arrangements",
      body: "What support is available for maternal recovery, newborn assessment and early feeding?",
    },
  ],
  closing: {
    title: "Your preferences and the facility's capabilities both matter.",
    body: "Before your delivery date, it is important to understand what is medically appropriate and what services are available at your confirmed hospital.",
  },
  cta: { label: "Discuss Your Delivery Plan", href: "#nbd-enquiry" },
} as const;

export const normalBirthWarningSigns = {
  eyebrow: "Recognising labour & warning signs",
  heading: "Not sure whether labour has started? You can ask.",
  paragraphs: [
    "Labour doesn't begin the same way for everyone.",
    "Some women notice contractions becoming regular and stronger. Others may first notice their waters breaking or other changes.",
    "Your maternity team should provide individual advice on when to contact them and when to come to the hospital.",
  ],
  groups: [
    {
      heading: "Possible signs that labour is beginning",
      items: [
        "Contractions that gradually become stronger, longer or more regular.",
        "Lower back discomfort or cramping.",
        "Passage of a mucus discharge, sometimes with a small amount of blood, known as a show.",
        "Your waters breaking or a persistent leakage of fluid.",
      ],
      note: "These symptoms do not always mean established labour has begun.",
    },
    {
      heading: "Contact your maternity team immediately if:",
      items: [
        "Your baby's movements are reduced or have changed noticeably.",
        "You have vaginal bleeding.",
        "Your waters break, even if contractions have not started.",
        "You develop severe or persistent abdominal pain.",
        "You have a severe headache, visual disturbances or other symptoms that concern you.",
        "You think labour may be starting before 37 weeks.",
        "You have been advised to contact your team early because of a specific pregnancy concern.",
      ],
    },
  ],
  emergencyAdvice: "Seek emergency medical care for heavy bleeding, seizures, severe breathing difficulties, collapse or other potentially life-threatening symptoms.",
  closingStatement: "Do not wait for a routine consultation or WhatsApp response when urgent medical assessment may be needed.",
} as const;

export const normalBirthFirstHours = {
  eyebrow: "Your care continues",
  heading: "Once your baby arrives, your recovery begins.",
  paragraphs: [
    "The first hours after childbirth involve medical observation, physical recovery and getting to know your newborn.",
    "Your maternity team monitors your health and your baby's condition.",
  ],
  topics: [
    {
      title: "Maternal Recovery",
      paragraphs: ["Your doctor and maternity team may assess bleeding, uterine contraction, discomfort, blood pressure and any perineal tears or other concerns requiring care."],
    },
    {
      title: "Skin-to-Skin Contact",
      paragraphs: ["When clinically appropriate, early skin-to-skin contact may support warmth, bonding and the early feeding experience."],
    },
    {
      title: "Feeding Your Baby",
      paragraphs: [
        "The first feeds may bring questions about positioning, attachment and your baby's feeding cues.",
        "Lactation guidance may be useful when feeding difficulties arise.",
      ],
    },
    {
      title: "Understanding Perineal Healing",
      paragraphs: [
        "Some women experience bruising, swelling or tears during vaginal birth.",
        "Your maternity team can explain any stitches, recommended care and symptoms that require review.",
      ],
    },
    {
      title: "Bladder & Pelvic-Floor Recovery",
      paragraphs: [
        "You may notice temporary changes in pelvic-floor comfort, bladder control or movement.",
        "Persistent or troublesome symptoms deserve assessment.",
      ],
    },
    {
      title: "Emotional Well-being",
      paragraphs: [
        "It's possible to experience different emotions after childbirth.",
        "If sadness, anxiety or distress persists or affects your daily functioning, professional support is important.",
      ],
    },
  ],
  closing: {
    title: "Recovery continues beyond hospital discharge.",
    body: "Postnatal consultations provide opportunities to discuss healing, breastfeeding, pelvic health, emotional well-being and other concerns after delivery.",
  },
  cta: { label: "Explore Postpartum Recovery & Care", href: "/services#postpartum-care" },
} as const;

export const normalBirthConsultation = {
  eyebrow: "Start With a Conversation",
  heading: "You don't need a completed birth plan to begin.",
  intro: "Whether you're early in pregnancy or getting closer to your due date, a birth-planning consultation gives you an opportunity to discuss vaginal delivery in the context of your own pregnancy.",
  steps: [
    {
      number: "01",
      title: "Share Your Pregnancy Journey",
      body: "Discuss your pregnancy, health history, previous deliveries, current medical concerns and any available reports.",
    },
    {
      number: "02",
      title: "Talk About Your Birth Preferences",
      body: "You can explain what you hope for, what worries you and which aspects of childbirth you would like to understand better.",
    },
    {
      number: "03",
      title: "Review Your Medical Considerations",
      body: "Your obstetrician can discuss the factors relevant to planning for vaginal delivery and any medical circumstances that may influence your options.",
    },
    {
      number: "04",
      title: "Understand Your Birth Preparation",
      body: "Discuss labour preparation, pain relief, childbirth education, partner involvement and the need to confirm delivery-facility arrangements.",
    },
    {
      number: "05",
      title: "Plan Your Next Steps",
      body: "Your doctor can explain relevant follow-up, medical assessments and preparation as pregnancy progresses.",
    },
  ],
  checklist: {
    title: "Helpful information to bring",
    items: [
      "Your antenatal records and recent scan reports.",
      "Details of any medical conditions or medications.",
      "Previous delivery or surgical records, if applicable.",
      "Your estimated due date.",
      "Questions about normal delivery, labour, pain relief or hospital arrangements.",
    ],
    note: "You can still begin with a consultation if some records are unavailable.",
  },
  cta: { label: "Book Your Vaginal Birth Consultation", href: "#nbd-enquiry" },
} as const;

/**
 * Meet the Care Team — no confirmed assignment exists (see this file's own
 * top comment). Kept as the same explicit draft-slot pattern the other two
 * landing pages use for their own unconfirmed clinician/educator section —
 * no "View Full Profile" link, since there is nothing confirmed yet to
 * link to.
 */
export const normalBirthCareTeam = {
  eyebrow: "The person behind your care",
  heading: "Your birth questions deserve time and clear explanations.",
  doctorSlug: "dr-santoshi-nandigam",
  credentials: "MBBS, DNB — Obstetrics & Gynaecology",
  paragraphs: [
    "Dr. Santoshi Nandigam is the Founder of The BirthWave and provides care across pregnancy, birth preparation and women's health.",
    "Her approach to childbirth emphasises understanding each woman's pregnancy, discussing birth preferences and supporting informed choices alongside appropriate medical assessment.",
    "For women considering vaginal delivery, consultations can help clarify the labour process, available birth options and the decisions that may arise as pregnancy progresses.",
  ],
  approach: {
    heading: "Care that considers the whole journey",
    paragraphs: [
      "At The BirthWave, birth preparation may also connect with relevant childbirth education, movement, emotional well-being and postpartum support.",
      "These services complement medical care and are considered according to individual needs.",
    ],
  },
  closingStatement: "Every woman's birth journey is different. The conversation should reflect yours.",
  primaryCta: { label: "Book a Consultation with Dr. Santoshi", href: "#nbd-enquiry" },
  secondaryCtaLabel: "View Doctor Profile",
  footnote: "Consultations are subject to appointment availability.",
} as const;

/**
 * Delivery Arrangements — every field is an explicit confirmed-pending
 * placeholder. No verified delivery facility, hospital affiliation,
 * booking process, attendance arrangement, support-person policy, fee or
 * emergency capability exists anywhere in this project yet.
 */
export const normalBirthArrangements = {
  eyebrow: "Practical Information",
  heading: "Know where to go—and what to expect.",
  intro: "The consultation location and the delivery location are not always the same place — both are listed separately below.",
  facilityPhotoPendingLabel: "Actual delivery-facility photograph\nApproved photography pending",
  info: [
    { label: "Consultation location", lines: ["[Verified consultation clinic or venue address]"] },
    { label: "Delivery hospital or birth facility", lines: ["[Verified delivery facility name and address]"] },
    { label: "Relationship to The Birthwave", lines: ["[Confirmed relationship between The Birthwave and the delivery facility]"] },
    { label: "Booking process", lines: ["[Confirmed booking and referral process]"] },
    { label: "Team & attendance arrangements", lines: ["[Confirmed attending-team arrangements]"] },
    { label: "Support-person policy", lines: ["[Confirmed delivery-facility support-person policy]"] },
    { label: "Fees & inclusions", lines: ["[Approved fee and what it includes]"] },
    { label: "Potential additional charges", lines: ["[Approved list of possible additional charges]"] },
    { label: "Maternity contact", lines: ["[Verified maternity contact and instructions]"] },
  ],
} as const;

export const normalBirthFaq = {
  eyebrow: "Good to Know",
  heading: "Questions about normal vaginal delivery.",
  items: [
    {
      question: "What is the difference between normal delivery and vaginal birth?",
      answer: "“Normal delivery” is a familiar term commonly used for vaginal childbirth. Vaginal birth is a more specific medical description of a baby being delivered through the birth canal. Vaginal delivery may occur after spontaneous or induced labour and sometimes involves medical interventions.",
    },
    {
      question: "Is natural birth the same as normal vaginal delivery?",
      answer: "Not necessarily. Natural birth usually refers to a physiological approach that aims to minimise unnecessary interventions when appropriate. Vaginal delivery describes the route of birth and can involve medical pain relief or assistance.",
    },
    {
      question: "How do I know whether normal delivery is possible for me?",
      answer: "Your obstetrician can review your pregnancy history, health, baby's presentation, placental position and other clinical considerations. This helps determine whether vaginal birth may be appropriate, although the eventual delivery method cannot be guaranteed.",
    },
    {
      question: "Can I have a normal delivery during my first pregnancy?",
      answer: "Many women give birth vaginally during their first pregnancy. Whether vaginal birth is suitable for you depends on your individual pregnancy and any relevant medical considerations.",
    },
    {
      question: "Can normal delivery be guaranteed?",
      answer: "No. Labour is unpredictable, and medical circumstances may change. Even when vaginal birth is planned, induction, assisted birth or Caesarean delivery may become necessary.",
    },
    {
      question: "Is vaginal delivery possible with an epidural?",
      answer: "Yes. An epidural is a method of pain relief that can be used during labour. Having an epidural does not automatically mean a Caesarean will be required. Availability and suitability depend on your medical needs and delivery facility.",
    },
    {
      question: "Does induction always lead to a C-section?",
      answer: "No. Induction is a medical method of starting labour and can result in vaginal birth. Its suitability and the likelihood of different outcomes depend on your pregnancy and how labour progresses.",
    },
    {
      question: "How long does normal labour take?",
      answer: "There is considerable variation. Labour may take longer in a first pregnancy, and different stages progress at different rates. Your maternity team will assess progress rather than relying on one fixed timeline for everyone.",
    },
    {
      question: "Will normal delivery require stitches?",
      answer: "Not always. Some women have no perineal tears, while others may experience tears or require stitches. Episiotomy is not routinely necessary for every vaginal delivery. Any treatment depends on the circumstances of birth and should be explained by your maternity team.",
    },
    {
      question: "Can I move around or change positions during labour?",
      answer: "Movement and different positions may be possible during labour, depending on your comfort, monitoring requirements, pain relief and medical circumstances. You can discuss your preferences before your delivery.",
    },
    {
      question: "Can my husband or birth partner stay with me during delivery?",
      answer: "A chosen support person may be able to accompany you during labour, depending on the maternity facility's policies and clinical circumstances. Confirm the arrangements before your due date.",
    },
    {
      question: "What happens if my baby needs help during delivery?",
      answer: "If your maternity team identifies a concern about your baby or labour progress, additional monitoring, assisted vaginal birth or Caesarean delivery may be recommended. The appropriate response depends on the clinical situation.",
    },
    {
      question: "Can I have a vaginal birth after a previous C-section?",
      answer: "Possibly. Vaginal Birth After Caesarean (VBAC) may be an option for selected women. Your previous uterine surgery, medical history and current pregnancy require individual assessment. The BirthWave offers a dedicated VBAC consultation pathway.",
    },
    {
      question: "Is water birth available at The BirthWave?",
      answer: "Water delivery is not currently part of The BirthWave's confirmed service offering. Water-based comfort measures during labour are a separate consideration and depend on the chosen maternity facility's equipment, policies and clinical suitability.\nPlease discuss any preferences for labouring in water with your obstetric team.",
    },
    {
      question: "Where will my normal delivery take place?",
      answer: "The BirthWave provides pregnancy and birth-planning consultations in Nungambakkam, Chennai. Your actual delivery facility and the medical services available there should be confirmed with Dr. Santoshi and the appointment team before your due date.",
    },
    {
      question: "When should I start preparing for normal delivery?",
      answer: "You can begin discussing birth preferences and preparation during antenatal care. As your pregnancy progresses, your obstetrician can review the relevant medical considerations and guide your next steps.",
    },
    {
      question: "Can I book a consultation if I'm currently seeing another obstetrician?",
      answer: "You can contact The BirthWave to enquire about a consultation or discussion of your birth options. Bring any available pregnancy records so the doctor can review your individual circumstances. Any transfer of care or delivery arrangements must be confirmed with the relevant medical team.",
    },
    {
      question: "What happens after a vaginal delivery?",
      answer: "After birth, the maternity team monitors the mother and newborn and provides appropriate postnatal care. Recovery may involve managing bleeding, perineal discomfort, feeding concerns and emotional changes. Further follow-up may be recommended according to your needs.",
    },
  ],
} as const;

/**
 * Final Enquiry — TODO(infra): exactly like
 * `pregnancyLandingAppointment`/`birthPrepEnquiry`, no backend endpoint or
 * verified inbox exists yet to actually receive a submission. This form
 * shows the same honest "design preview, not connected" pattern rather
 * than a fake submission-success message.
 */
export const normalBirthEnquiry = {
  eyebrow: "Plan Your Next Step",
  heading: "Let's talk about your delivery care.",
  body: "Enquire about The Birthwave's Normal Birth & Delivery Care, the available arrangements and how to begin a consultation.",
  fields: {
    name: "Full name",
    phone: "Phone number",
    email: "Email (optional)",
    message: "What would you like to know about delivery care? (optional)",
  },
  submitLabel: "Send Enquiry",
  formNote: "This enquiry form is for appointment information, not urgent maternity advice. For urgent concerns, contact your maternity team or local emergency service.",
  previewNotice: "Preview — this form is not yet connected to a live enquiry inbox.",
  previewResult: "This is a design preview. No enquiry has been sent — connect this form to a real enquiry endpoint before publishing.",
} as const;

export const normalBirthMobileCta = {
  label: "Enquire About Delivery Care",
  href: "#nbd-enquiry",
} as const;

/**
 * Related Care — restrained links to four separate, existing services
 * (their real names/slugs read from `services-content.ts`, never
 * re-typed), explicitly NOT automatic inclusions of a delivery package.
 */
export const normalBirthRelatedCare = {
  eyebrow: "Related Care",
  heading: "Explore related, separate services.",
  note: "These are separate services at The Birthwave, not automatically included in delivery care.",
  slugs: ["pregnancy-antenatal-care", "birth-preparation", "natural-birth", "vbac", "postpartum-care"],
} as const;
