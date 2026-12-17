/**
 * Newborn & Pediatric Care — landing page content & imagery.
 *
 * All content (text) and imagery (image paths/positions) for the Newborn &
 * Pediatric Care service page live here.
 */

// ─── IMAGERY ──────────────────────────────────────────────────────────────────

import { portraitGradient } from "@/components/ui/portrait-gradient";

/**
 * The hero uses a BirthWave consultation photograph.
 *
 * The other four conceptual spots have no dedicated approved image yet. They
 * render the site's established "built visual placeholder". Full generation
 * briefs live in `docs/newborn-pediatric-care-ai-imagery.md`.
 */
export const newbornImagery = {
  hero: {
    src: "/images/banner/image3.jpg.jpeg",
    alt: "A clinician and mother care for a newborn baby during a hospital consultation.",
    focalPoint: { mobile: "50% 50%", desktop: "50% 50%" },
  },
  introduction: {
    alt: "A parent noticing and interacting with their baby in a warm everyday environment.",
    gradient: portraitGradient(1),
  },
  consultation: {
    alt: "A paediatrician speaking with a parent while their baby is present.",
    gradient: portraitGradient(2),
  },
  "daily-care": {
    alt: "A natural parent-and-baby daily routine moment.",
    gradient: portraitGradient(0),
  },
  "first-visit": {
    src: "/images/blog/png-exports/image-1-baby-holding-finger-web.png",
    alt: "A newborn gently holds a parent's finger.",
    gradient: portraitGradient(1),
  },
} as const;

export type NewbornImageKey = keyof typeof newbornImagery;

// ─── CONTENT ──────────────────────────────────────────────────────────────────

export const newbornHero = {
  eyebrow: "NEWBORN & PAEDIATRIC CARE",
  heading: ["Your baby's health deserves", "clear answers", "from the very beginning."] as const,
  supportingHeadline: "Newborn and paediatric consultations in Nungambakkam, Chennai.",
  body: [
    "The first days with your baby can bring so many new experiences, little discoveries and unexpected questions.",
    "Is my baby feeding enough? Is this crying normal? How do I know if my baby is growing well? When should I schedule the next check-up?",
    "At The BirthWave, newborn and paediatric care focuses on understanding your child's health, supporting healthy growth and development, and helping you make informed decisions as a parent.",
    "From newborn health assessments and vaccination guidance to feeding concerns and childhood illnesses, our paediatric care is here for the questions and health needs that arise as your child grows.",
  ],
  primaryCta: { label: "Book a Paediatric Consultation", href: "/contact#contact-form" },
  secondaryCta: { label: "Explore Newborn Care", href: "#what-we-cover" },
  location: "The BirthWave · Nungambakkam, Chennai · By appointment",
} as const;

export const newbornIntro = {
  eyebrow: "EVERY LITTLE QUESTION MATTERS",
  heading: "Your baby is new to the world. You're getting to know each other.",
  paragraphs: [
    "Bringing your baby home can be both exciting and unfamiliar.",
    "You begin learning their feeding cues, sleep patterns, movements and ways of communicating. Along the way, you may notice things you're unsure about.",
    "A yellowish colour in the skin. Changes in feeding. A different crying pattern. Questions about weight gain or whether your baby is sleeping too much.",
    "Some newborn changes are expected, while others need medical attention.",
  ],
  questionsHeading: "You may find yourself asking...",
  questions: [
    {
      question: "“Is my baby getting enough milk?”",
      answer: "Feeding patterns, wet nappies and weight changes can help your paediatrician assess whether your baby is receiving enough nutrition.",
    },
    {
      question: "“Why does my baby's skin look yellow?”",
      answer: "Jaundice can occur in newborn babies, but the timing, severity and your baby's overall health determine whether medical assessment or treatment is needed.",
    },
    {
      question: "“How much should my baby be sleeping?”",
      answer: "Newborns sleep and wake frequently. A paediatrician can help you understand age-appropriate sleep patterns and safe sleeping practices.",
    },
    {
      question: "“When should I book my baby's first check-up?”",
      answer: "Newborns need medical assessments after birth and follow-up according to their discharge plan, feeding, weight and any health concerns.",
    },
  ],
  closingHeading: "You don't need to know what's normal before asking.",
  closingBody: "A newborn consultation gives you space to discuss your baby's health, ask questions and understand what may need attention.",
  cta: { label: "Discuss Your Newborn's Health", href: "#enquiry" },
} as const;

export const newbornCovers = {
  eyebrow: "CARE AS YOUR CHILD GROWS",
  heading: "Little beginnings. Changing needs. Continued care.",
  paragraphs: [
    "Every stage of childhood brings different health and developmental needs.",
    "At The BirthWave, paediatric consultations can support families with routine assessments, preventive guidance and common childhood health concerns.",
  ],
  areas: [
    {
      title: "Newborn Health Assessments",
      paragraphs: [
        "Early newborn consultations can review feeding, weight changes, jaundice, hydration and other relevant aspects of your baby's health.",
        "Your paediatrician can also review hospital discharge information and explain when further monitoring or investigations may be necessary.",
      ],
    },
    {
      title: "Growth & Weight Monitoring",
      paragraphs: [
        "Babies grow at different rates.",
        "Weight, length and head circumference, assessed over time using appropriate growth charts, can help your paediatrician understand your child's growth pattern.",
        "A single measurement does not tell the complete story.",
      ],
    },
    {
      title: "Vaccination & Immunisation Guidance",
      paragraphs: [
        "Childhood vaccinations help protect against several serious infectious diseases.",
        "Your paediatrician can review your baby's immunisation records, explain recommended vaccines and discuss the appropriate schedule, including missed or delayed doses.",
      ],
    },
    {
      title: "Feeding & Infant Nutrition",
      paragraphs: [
        "From breastfeeding and formula-feeding questions to beginning complementary foods, your child's nutritional needs change with age.",
        "A paediatric consultation can help assess feeding concerns, growth and age-appropriate nutritional needs.",
      ],
    },
    {
      title: "Developmental Milestones",
      paragraphs: [
        "As children grow, they develop new ways of moving, communicating, learning and interacting.",
        "Routine developmental monitoring can help identify whether a child is progressing as expected or may benefit from further assessment.",
      ],
    },
    {
      title: "Common Childhood Illnesses",
      paragraphs: [
        "Fever, cough, cold, vomiting, diarrhoea, constipation and other common health concerns can worry parents.",
        "A paediatric consultation helps assess symptoms, identify possible causes and determine whether treatment, monitoring or further care is required.",
      ],
    },
    {
      title: "Sleep, Behaviour & Everyday Care",
      paragraphs: [
        "Questions about sleeping patterns, crying, soothing, everyday routines and changing behaviour are common during infancy.",
        "Your paediatrician can offer age-appropriate guidance and help determine whether a concern requires further assessment.",
      ],
    },
    {
      title: "Preventive Child Health",
      paragraphs: [
        "Routine check-ups are valuable even when a child appears healthy.",
        "They provide opportunities to review growth, development, feeding, immunisations and age-appropriate preventive health needs.",
      ],
    },
  ],
  note: "Care is guided by your child's age, medical history, symptoms and individual needs.",
} as const;

export const newbornHealthChecks = {
  eyebrow: "NEWBORN CARE",
  heading: "The first few weeks deserve careful attention.",
  paragraphs: [
    "Your baby's earliest medical assessments help identify health concerns, monitor adjustment after birth and guide follow-up care.",
    "Every newborn has different needs depending on birth history, gestational age, feeding and overall health.",
  ],
  reviewHeading: "What may be reviewed during a newborn consultation?",
  topics: [
    { title: "Birth & Discharge History", body: "Your doctor may review birth weight, gestational age, delivery details, hospital findings and any recommended follow-up." },
    { title: "Weight & Growth", body: "Early weight changes are assessed alongside feeding, hydration and the baby's health." },
    { title: "Jaundice", body: "Your paediatrician may assess yellowing of the skin or eyes and determine whether bilirubin testing or further treatment is necessary." },
    { title: "Feeding & Hydration", body: "Feeding frequency, milk intake concerns, wet nappies and weight patterns can help assess whether your baby is feeding adequately." },
    { title: "Physical Health", body: "A paediatric assessment may review the baby's general condition, breathing, heart, abdomen, skin and other relevant findings." },
    { title: "Newborn Screening & Follow-up", body: "Your doctor can review hospital screening records and discuss whether any recommended newborn screening, investigations or specialist follow-up remain pending." },
  ],
  prematureHeading: "What if my baby was born prematurely?",
  prematureParagraphs: [
    "Babies born prematurely or with medical complications may need an individual follow-up plan.",
    "Their neonatal or paediatric team should guide specialised care, growth monitoring and any necessary referrals.",
  ],
  closingHeading: "Early check-ups are not only for babies who are unwell.",
  closingBody: "They are also an opportunity to understand your baby's needs and address your questions.",
  cta: { label: "Book a Newborn Check-up", href: "/contact#contact-form" },
} as const;

export const newbornFeeding = {
  eyebrow: "GROWING THROUGH EVERY FEED",
  heading: "Feeding is about more than how much your baby drinks.",
  paragraphs: [
    "Feeding is one of the first ways parents learn about their baby's needs.",
    "But it can also bring questions about milk intake, feeding frequency, spit-up, weight changes and when to introduce different foods.",
  ],
  topics: [
    {
      title: "Breastfeeding & Milk Intake",
      paragraphs: [
        "If you're concerned about whether your baby is receiving enough milk, your paediatrician can assess growth, hydration and relevant feeding patterns.",
        "Where appropriate, lactation counselling may provide additional support with positioning, attachment or milk-transfer concerns.",
      ],
    },
    {
      title: "Formula Feeding",
      paragraphs: [
        "Families using infant formula can discuss age-appropriate formula feeding, safe preparation, storage and whether a feeding concern needs medical assessment.",
      ],
    },
    {
      title: "Spit-up, Reflux & Digestive Concerns",
      paragraphs: [
        "Some babies spit up milk after feeding. However, frequent or forceful vomiting, poor weight gain, distress or other concerning symptoms may need further evaluation.",
      ],
    },
    {
      title: "Constipation & Bowel Changes",
      paragraphs: [
        "Bowel patterns can vary with age and feeding method.",
        "If your baby seems uncomfortable, has persistent difficulty passing stools or develops unusual bowel symptoms, a paediatric consultation can help assess possible causes.",
      ],
    },
    {
      title: "Starting Complementary Foods",
      paragraphs: [
        "Around six months of age, babies generally begin age-appropriate complementary foods while continuing breast milk or appropriate milk feeding.",
        "Your paediatrician can guide you on suitable textures, nutritional needs, food safety and introducing different foods.",
      ],
    },
  ],
  closingHeading: "Feeding should be assessed with your baby's overall health in mind.",
  closingBody: "A baby's growth, medical history and developmental stage all matter when making feeding recommendations.",
  cta: { label: "Discuss Your Baby's Feeding", href: "#enquiry" },
} as const;

export const newbornGrowth = {
  eyebrow: "EVERY NEW MILESTONE",
  heading: "Every child grows and develops in their own way.",
  paragraphs: [
    "The first smile, reaching for a toy, sitting, crawling, first steps and early words are meaningful moments in your child's development.",
    "While children develop at different rates, there are recognised milestones that help healthcare professionals monitor progress.",
  ],
  groups: [
    {
      heading: "Understanding growth",
      topics: [
        { title: "Weight", body: "Changes in weight over time can help assess growth and nutritional health." },
        { title: "Length or Height", body: "Measuring length or height provides information about physical growth across childhood." },
        { title: "Head Circumference", body: "During infancy and early childhood, head circumference is another useful growth measurement." },
        { title: "Growth Patterns", body: "Your paediatrician considers measurements over time rather than relying on a single value." },
      ],
    },
    {
      heading: "Understanding developmental milestones",
      topics: [
        { title: "Movement & Physical Skills", body: "Rolling, sitting, reaching, standing and walking are examples of developing motor skills." },
        { title: "Communication & Language", body: "Early sounds, gestures, understanding words and speech are part of communication development." },
        { title: "Social & Emotional Development", body: "Smiling, interacting, responding to familiar people and engaging in play are important developmental behaviours." },
        { title: "Learning & Exploration", body: "Play, curiosity, attention and problem-solving offer information about how a child is learning." },
      ],
    },
  ],
  concernsHeading: "When should parents discuss developmental concerns?",
  concernsParagraphs: [
    "If your child is not reaching expected milestones, has lost a previously acquired skill or you have concerns about movement, communication, hearing, vision or interaction, speak with your paediatrician.",
    "Further developmental assessment or referral may be appropriate.",
  ],
  note: "Milestones are guides for monitoring development, not a competition between children.",
  cta: { label: "Enquire About Growth & Development", href: "#enquiry" },
} as const;

export const newbornVaccination = {
  eyebrow: "PROTECTING YOUR CHILD'S HEALTH",
  heading: "Small appointments. Important protection.",
  paragraphs: [
    "Vaccination is an important part of preventive healthcare.",
    "Recommended childhood immunisations help protect babies and children against several serious infectious diseases.",
    "Your paediatrician can help you understand your child's vaccination schedule, review previous doses and discuss any concerns you may have.",
  ],
  topicsHeading: "What can you discuss during a vaccination consultation?",
  topics: [
    { title: "Recommended Immunisations", body: "Understand which vaccines are recommended for your child's age according to applicable Indian immunisation guidance." },
    { title: "Vaccination Records", body: "Review the vaccines your baby has already received, including doses given at birth." },
    { title: "Missed or Delayed Doses", body: "Discuss what to do if your child has missed a scheduled vaccine and whether a catch-up schedule is needed." },
    { title: "Common Reactions", body: "Understand which short-term symptoms may occur after vaccination and when medical attention should be sought." },
    { title: "Individual Medical Considerations", body: "Discuss allergies, previous vaccine reactions, medical conditions or other factors relevant to vaccination decisions." },
  ],
  scheduleHeading: "Understanding the early vaccination schedule",
  scheduleIntro: [
    "In India, routine childhood immunisation begins at birth.",
    "Important early milestones include:",
  ],
  milestones: [
    { age: "At Birth", body: "The national schedule includes BCG, the oral polio birth dose and the hepatitis B birth dose." },
    { age: "6 Weeks", body: "The next stage includes several routine childhood vaccines." },
    { age: "10 Weeks", body: "Additional doses are scheduled as part of the primary immunisation series." },
    { age: "14 Weeks", body: "Further routine primary-series doses are due." },
    { age: "As Your Child Grows", body: "Additional vaccines and booster doses are recommended at later ages." },
  ],
  scheduleNote: "The exact vaccination plan should be reviewed using the current applicable schedule, your child's vaccination records and individual medical circumstances.",
  closingHeading: "Have your baby's vaccination card ready.",
  closingBody: "Your paediatrician can explain the appropriate next steps and help you understand any questions about immunisation.",
  availabilityNote: "Please confirm vaccine administration and availability with The BirthWave team before booking an appointment specifically for vaccination.",
  cta: { label: "Enquire About Vaccination Guidance", href: "#enquiry" },
} as const;

export const childhoodHealthConcerns = {
  eyebrow: "WHEN YOUR CHILD ISN'T FEELING WELL",
  heading: "Not every symptom means something serious. Every concern deserves attention.",
  paragraphs: [
    "Children can experience a range of health concerns as their immune systems and bodies develop.",
    "Some illnesses can be managed with appropriate medical guidance and follow-up. Others require urgent assessment.",
  ],
  topics: [
    {
      title: "Fever",
      paragraphs: [
        "A fever can have several causes, including infections.",
        "The child's age, temperature, associated symptoms and overall condition influence the urgency of assessment.",
      ],
      urgentNote: "A temperature of 38°C or above in a baby younger than three months requires urgent medical evaluation.",
    },
    {
      title: "Cough, Cold & Breathing Concerns",
      paragraphs: [
        "Respiratory symptoms can range from mild illnesses to conditions that need prompt treatment.",
        "Breathing difficulty, unusually fast breathing or significant changes in a child's condition should not be ignored.",
      ],
    },
    {
      title: "Vomiting & Diarrhoea",
      paragraphs: [
        "Gastrointestinal symptoms can affect hydration, especially in younger children.",
        "Medical assessment may be needed when symptoms are persistent, severe or associated with poor feeding or dehydration.",
      ],
    },
    {
      title: "Skin Concerns",
      paragraphs: [
        "Rashes, skin irritation and other changes may require assessment depending on appearance and associated symptoms.",
      ],
    },
    {
      title: "Constipation & Abdominal Discomfort",
      paragraphs: [
        "Bowel changes and abdominal symptoms can have several possible causes.",
        "A consultation can help determine whether dietary guidance, medical treatment or further investigation is appropriate.",
      ],
    },
    {
      title: "Recurrent Health Concerns",
      paragraphs: [
        "If your child experiences recurring symptoms, your paediatrician can review the history, examine your child and discuss whether additional evaluation is needed.",
      ],
    },
  ],
  closingHeading: "Avoid self-medicating infants.",
  closingBody: "Medicines, including antibiotics and cough preparations, should not be given without age-appropriate medical advice.",
  cta: { label: "Book a Child Health Consultation", href: "/contact#contact-form" },
} as const;

export const newbornEverydayCare = {
  eyebrow: "CARE BEYOND THE CHECK-UP",
  heading: "The little everyday things bring questions, too.",
  paragraphs: [
    "New parents receive plenty of advice from family, friends and the internet.",
    "While much of it may be well-intentioned, not every suggestion is suitable or safe for a newborn.",
    "Your paediatrician can help you understand evidence-based everyday care.",
  ],
  safeSleep: {
    title: "Safe Sleeping",
    paragraphs: [
      "For routine sleep, place your baby on their back on a firm, flat sleep surface without pillows, soft toys or loose bedding.",
      "Room-sharing without bed-sharing is recommended, particularly in the early months.",
    ],
  },
  topics: [
    {
      title: "Umbilical Cord Care",
      paragraphs: [
        "The remaining umbilical cord stump needs appropriate care while it heals.",
        "Your baby's healthcare team can explain routine cord care and signs of possible infection.",
      ],
    },
    {
      title: "Crying & Soothing",
      paragraphs: [
        "Crying is one way babies communicate.",
        "You may have questions about feeding cues, comfort, sleep, overstimulation or changes in crying patterns.",
      ],
    },
    {
      title: "Bathing & Skin Care",
      paragraphs: ["Newborn skin can be sensitive. Ask about bathing practices, skin products, temperature and any concerns about rashes or irritation."],
    },
    {
      title: "Sleep & Feeding Routines",
      paragraphs: [
        "Newborns do not follow fixed adult-like schedules.",
        "Age-appropriate guidance can help you understand feeding and sleep patterns without imposing unrealistic routines.",
      ],
    },
    {
      title: "Understanding Your Baby's Cues",
      paragraphs: ["Observing how your baby communicates hunger, tiredness, discomfort and interest can help parents respond to their changing needs."],
    },
    {
      title: "Conscious & Responsive Parenting",
      paragraphs: [
        "Responsive parenting involves noticing your child's needs, offering comfort, communicating with warmth and supporting development in age-appropriate ways.",
        "The BirthWave encourages informed, respectful parenting choices alongside appropriate medical care.",
      ],
    },
  ],
  note: "A good question is always worth asking, even if it seems small.",
} as const;

export const newbornFirstConsultation = {
  eyebrow: "WHAT TO EXPECT",
  heading: "Come with your baby. Bring your questions.",
  intro: "Your first paediatric visit is an opportunity to discuss your child's health and understand the care or follow-up that may be needed.",
  steps: [
    { title: "Understanding Your Baby's History", body: "Your paediatrician may ask about pregnancy and birth history, gestational age, delivery, birth weight, any hospital treatment and previous health concerns." },
    { title: "Reviewing Growth & Everyday Health", body: "Depending on age and reason for the visit, the consultation may involve assessing growth, feeding, hydration, sleep, symptoms and developmental progress." },
    { title: "Examination & Medical Guidance", body: "Your doctor may conduct an age-appropriate physical examination, explain the findings and discuss whether additional investigations or specialist referrals are needed." },
    { title: "Planning the Next Steps", body: "You can discuss any treatment recommendations, vaccination guidance, preventive care and future check-ups relevant to your child." },
  ],
  checklistHeading: "Helpful things to bring",
  checklist: [
    "Hospital birth and discharge records, if available.",
    "Your baby's vaccination or immunisation card.",
    "Previous weight and growth records.",
    "Relevant medical reports or prescriptions.",
    "Details of feeding patterns or symptoms you've noticed.",
    "Any questions you would like to discuss.",
  ],
  checklistNote: "You can still request a consultation if some records are unavailable.",
  otherHospitalHeading: "What if my baby was delivered at another hospital?",
  otherHospitalParagraphs: [
    "You can contact The BirthWave to enquire about a paediatric consultation, even if your baby was born elsewhere.",
    "The team can clarify available appointments and any records needed.",
  ],
  cta: { label: "Book Your Baby's Consultation", href: "/contact#contact-form" },
} as const;

export const newbornClinician = {
  eyebrow: "THE PERSON BEHIND YOUR BABY'S CARE",
  heading: "A doctor for your child's health. Space for your questions.",
  doctorSlug: "dr-deepika-sivathanu",
  paragraphs: [
    "Dr. Deepika Sivathanu is part of The BirthWave's medical team, providing a paediatric perspective on newborn and childhood healthcare.",
    "Newborn and paediatric consultations can help parents discuss their child's health, feeding concerns, growth, developmental milestones, immunisation requirements and common childhood illnesses.",
    "Her role also connects with The BirthWave's wider maternity and birth-preparation journey, helping expectant and new parents understand the health considerations that arise when caring for a baby.",
  ],
  careHeading: "Care based on your child's individual needs",
  careParagraphs: [
    "Every child has a different medical history and developmental journey.",
    "A paediatric consultation helps you understand relevant health findings, available care options and when additional follow-up or specialist assessment may be necessary.",
  ],
  profileLabel: "View Full Profile",
  bookLabel: "Book a Consultation with Dr. Deepika",
  bookHref: "/contact#contact-form",
  availabilityNote: "Consultations are subject to the doctor's availability.",
} as const;

export const newbornUrgentCare = {
  eyebrow: "IMPORTANT FOR PARENTS",
  heading: "Some symptoms should not wait for a routine appointment.",
  intro: "Newborns and young infants can become unwell quickly, and some serious illnesses may begin with subtle symptoms.",
  immediateHeading: "Seek immediate medical care if your baby:",
  immediateSigns: [
    "Is struggling to breathe, has blue or grey lips, or shows signs of significant breathing difficulty.",
    "Is unusually difficult to wake, extremely floppy or unresponsive.",
    "Has a seizure.",
    "Is younger than three months and has a temperature of 38°C or higher.",
    "Has green vomit.",
    "Shows signs of severe dehydration or is too unwell to feed.",
    "Appears seriously unwell or is deteriorating rapidly.",
  ],
  promptHeading: "Seek prompt medical assessment if:",
  promptSigns: [
    "Your newborn has poor feeding or substantially fewer wet nappies than expected.",
    "Yellowing of the skin or eyes develops within the first 24 hours after birth.",
    "Jaundice is worsening or is accompanied by poor feeding or unusual sleepiness.",
    "Your child develops persistent fever, concerning vomiting or diarrhoea.",
    "You notice a significant change in your child's usual behaviour, activity or feeding.",
  ],
  note: "These are examples, not a complete list of possible warning signs.",
  emergencyInstruction: "If your baby appears seriously unwell, go to an appropriate emergency department rather than waiting for a routine clinic appointment.",
  contactNote: "The BirthWave's regular appointment form and WhatsApp service are not emergency-response channels.",
} as const;

export const newbornPractical = {
  eyebrow: "BEFORE YOUR VISIT",
  heading: "A few practical details before you book.",
  intro: "Some details are still being confirmed. Where that's the case, we say so plainly below rather than guessing.",
  facilityPhotoPendingLabel: "Actual consultation-space photograph\nApproved photography pending",
  info: [
    { label: "Consultation location", lines: ["[The Birthwave confirmation needed: pediatric consultation location]"] },
    { label: "Age range", lines: ["[The Birthwave confirmation needed: age range accepted by this service]"] },
    { label: "Consultation format", lines: ["[The Birthwave confirmation needed: in-person / online availability]"] },
    { label: "What to bring", lines: ["[The Birthwave confirmation needed: records or items to bring]"] },
    { label: "Vaccinations", lines: ["[The Birthwave confirmation needed: whether vaccination services are offered]"] },
    { label: "Consultation duration", lines: ["[The Birthwave confirmation needed: duration]"] },
    { label: "Fee", lines: ["[The Birthwave confirmation needed: consultation fee]"] },
    { label: "Follow-up", lines: ["[The Birthwave confirmation needed: follow-up process]"] },
    { label: "Booking", lines: ["[The Birthwave confirmation needed: booking method / phone / WhatsApp]"] },
    { label: "Urgent concerns", lines: ["[The Birthwave confirmation needed: clinic-specific urgent-care instructions]"] },
  ],
} as const;

export const newbornFaq = {
  eyebrow: "GOOD TO KNOW",
  heading: "Questions parents often ask.",
  description: "Find answers about newborn check-ups, feeding, sleep, vaccinations and when to seek medical care.",
  media: {
    src: "/images/clinic/postpartum-consultation.webp",
    alt: "A clinician speaking with two visitors at The BirthWave.",
    objectPosition: "50% 55%",
  },
  items: [
    {
      question: "When should my newborn have the first paediatric check-up?",
      answer: "Newborns should have medical assessments after birth and follow-up according to their discharge plan. Early follow-up is especially important for reviewing feeding, weight, jaundice and any identified health concerns. Your baby's treating team can recommend the appropriate timing based on their individual needs.",
    },
    {
      question: "Can I consult a paediatrician even if my baby was born at another hospital?",
      answer: "Yes, you can enquire about a paediatric consultation at The BirthWave. Your baby's discharge summary, birth information and available medical records may help the doctor understand the birth and early health history.",
    },
    {
      question: "What happens during a newborn check-up?",
      answer: "A newborn consultation may include reviewing birth history, feeding, growth, hydration, jaundice and general physical health. Your paediatrician may also discuss vaccination records, screening results and any questions you have about everyday baby care.",
    },
    {
      question: "How do I know whether my newborn is getting enough milk?",
      answer: "Your baby's feeding behaviour, swallowing, wet nappies, hydration and weight changes can help assess intake. If your baby is not feeding well, has fewer wet nappies than expected or is unusually sleepy, seek medical assessment promptly.",
    },
    {
      question: "Is newborn jaundice normal?",
      answer: "Jaundice is common in newborns, but not every case is harmless. The timing, severity and your baby's condition determine whether assessment or treatment is needed. Jaundice appearing in the first 24 hours requires urgent medical evaluation.",
    },
    {
      question: "When do baby vaccinations begin in India?",
      answer: "Routine childhood vaccination begins at birth, followed by further immunisations during infancy and childhood. The Indian National Immunisation Schedule includes important appointments at birth, 6 weeks, 10 weeks and 14 weeks, followed by later doses. Your paediatrician can review the current recommended schedule for your child.",
    },
    {
      question: "What if my baby has missed a vaccination?",
      answer: "Do not assume that the entire vaccination series needs to be restarted. Your paediatrician can review the vaccines already received and recommend an appropriate catch-up plan based on the child's age, medical history and current guidance.",
    },
    {
      question: "How frequently should I bring my baby for routine check-ups?",
      answer: "Routine check-ups are more frequent during infancy because growth, development and immunisation needs change rapidly. The recommended timing depends on your child's age, health, vaccination schedule and any conditions requiring follow-up.",
    },
    {
      question: "How can I tell if my baby is growing well?",
      answer: "Growth is assessed using measurements such as weight, length and head circumference over time. Your paediatrician interprets these alongside feeding, medical history and developmental progress using appropriate growth references.",
    },
    {
      question: "What should I do if my baby is not reaching developmental milestones?",
      answer: "Children develop at different rates, but concerns about delayed milestones or loss of previously acquired skills should be discussed with a paediatrician. Developmental monitoring and, when appropriate, formal screening or referral can help identify the next steps.",
    },
    {
      question: "When can I introduce solid foods to my baby?",
      answer: "Complementary foods are generally introduced at around six months of age, alongside continued breastfeeding or other appropriate milk feeding. Your paediatrician can explain age-appropriate textures, nutrition and food safety.",
    },
    {
      question: "Is it safe for my newborn to sleep on their side or stomach?",
      answer: "Babies should be placed on their backs for every sleep on a firm, flat surface, unless an appropriately qualified clinician has given specific advice for a medical condition. Soft bedding, pillows and loose items should be kept out of the sleep space.",
    },
    {
      question: "What should I do if my newborn has a fever?",
      answer: "A baby younger than three months with a temperature of 38°C or higher needs urgent medical evaluation. Do not delay assessment while waiting for a routine consultation. The urgency of fever in older children depends on age, associated symptoms and their overall condition.",
    },
    {
      question: "Can I consult a paediatrician for feeding and sleep concerns even if my baby is otherwise healthy?",
      answer: "Yes. A routine paediatric consultation provides an opportunity to discuss feeding, sleep, growth, development and age-appropriate care. The doctor can help distinguish expected patterns from concerns requiring further assessment.",
    },
    {
      question: "Are vaccinations administered at The BirthWave?",
      answer: "The BirthWave provides vaccination-related guidance as part of paediatric care. Please confirm the current availability of vaccine administration, specific vaccines and appointment arrangements directly with the team.",
    },
    {
      question: "Where is The BirthWave located?",
      answer: "The BirthWave is located at No. 8/15, Mahalingapuram Main Road, Nungambakkam, Chennai – 600034.\n\nYou can contact the team to enquire about paediatric appointments and newborn-care consultations.",
    },
  ],
} as const;

export const newbornEnquiry = {
  eyebrow: "FROM THE FIRST DAYS TO THE YEARS AHEAD",
  heading: "Your child is growing. Your questions will grow too.",
  paragraphs: [
    "Whether you're preparing for your baby's first check-up, worried about feeding or weight gain, seeking vaccination guidance or looking for a paediatrician in Chennai, we're here to help you understand the next steps.",
    "At The BirthWave, newborn and paediatric care is part of a connected approach to women's and children's health.",
  ],
  primaryCta: { label: "Book a Paediatric Consultation", href: "#newborn-enquiry-form" },
  chatLabel: "Chat with Our Team",
  clinicName: "The BirthWave",
  addressLines: ["No. 8/15, Mahalingapuram Main Road,", "Nungambakkam, Chennai – 600034"],
  tagline: "Care that meets you where you are.",
  fields: {
    name: "Full name",
    phone: "Phone number",
    email: "Email (optional)",
    message: "What would you like to discuss about your baby or child? (optional)",
  },
  submitLabel: "Send Enquiry",
  formNote: "This form is for appointment information and non-urgent enquiries. It is not an emergency medical service.",
  urgentNote: "For urgent or potentially serious symptoms, seek emergency medical care rather than using a routine appointment enquiry.",
  previewNotice: "Preview — enquiry integration pending.",
  previewResult: "This is a design preview. No enquiry has been sent — connect this form to a real enquiry endpoint before publishing.",
} as const;

export const newbornMobileCta = {
  ...newbornHero.primaryCta,
} as const;
