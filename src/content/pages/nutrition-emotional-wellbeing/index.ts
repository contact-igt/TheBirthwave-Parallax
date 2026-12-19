/**
 * Nutrition & Emotional Well-being — landing page content & placeholder imagery.
 *
 * Brand spelling uses "The Birthwave" consistently throughout.
 * Imagery slots with `src: null` show placeholders.
 */

export interface NutritionPlaceholderMedia {
  src: string | null;
  alt: string;
  placeholderLabel: string;
  gradient: string;
  objectPosition?: string;
}

export const nutritionImagery = {
  hero: {
    src: "/images/services/screen (4).png",
    alt: "A clinician leading a pregnancy nutrition education session.",
    objectPosition: "center",
    placeholderLabel: "Hero photography — placeholder",
    gradient:
      "radial-gradient(circle at 24% 24%, color-mix(in srgb, var(--color-terracotta) 28%, var(--color-paper)), color-mix(in srgb, var(--color-sky) 16%, var(--color-paper-dim)) 72%, color-mix(in srgb, var(--color-coral) 14%, var(--color-paper-dim)))",
  },
  wellbeing: {
    src: "/images/clinic/consultation.webp",
    alt: "A clinician smiles at a visitor during a consultation at The Birthwave.",
    placeholderLabel: "Understanding your well-being — placeholder",
    gradient:
      "linear-gradient(155deg, color-mix(in srgb, var(--color-terracotta) 20%, var(--color-paper)), color-mix(in srgb, var(--color-paper-dim) 90%, var(--color-sky) 10%))",
  },
  emotional: {
    src: "/images/web-ready/EXP00902.JPG",
    alt: "A clinician offers support to a mother holding her newborn.",
    objectPosition: "50% 48%",
    placeholderLabel: "Emotional well-being space — placeholder",
    gradient:
      "linear-gradient(145deg, color-mix(in srgb, var(--color-coral) 18%, var(--color-paper)), color-mix(in srgb, var(--color-terracotta) 16%, var(--color-paper-dim)))",
  },
  nutrition: {
    src: "/images/services/screen (3).png",
    alt: "A clinician leading a pregnancy nutrition education session.",
    objectPosition: "center 50%",
    placeholderLabel: "Everyday pregnancy nutrition — placeholder",
    gradient:
      "linear-gradient(140deg, color-mix(in srgb, var(--color-sky) 20%, var(--color-paper)), color-mix(in srgb, var(--color-terracotta) 18%, var(--color-paper-dim)))",
  },
  firstStep: {
    src: "/images/clinic/consultation2.webp",
    alt: "A Birthwave clinician talks with a patient during a consultation.",
    objectPosition: "center 42%",
    placeholderLabel: "First consultation — placeholder",
    gradient:
      "linear-gradient(160deg, color-mix(in srgb, var(--color-terracotta) 22%, var(--color-paper)), color-mix(in srgb, var(--color-paper-dim) 88%, white))",
  },
  closing: {
    src: "/images/web-ready/contactus.jpg",
    alt: "The Birthwave clinic lounge with curved seating and warm lighting.",
    objectPosition: "50% 45%",
    placeholderLabel: "Well-being support — placeholder",
    gradient:
      "linear-gradient(135deg, color-mix(in srgb, var(--color-terracotta) 26%, var(--color-paper)), color-mix(in srgb, var(--color-coral) 16%, var(--color-paper-dim)))",
  },
} satisfies Record<string, NutritionPlaceholderMedia>;

export type NutritionImageKey = keyof typeof nutritionImagery;

export const nutritionHero = {
  eyebrow: "NUTRITION & EMOTIONAL WELL-BEING",
  headingLead: "Pregnancy changes a lot.",
  headingEmphasis: "Your well-being",
  headingTail: "matters through it all.",
  subheadline:
    "Pregnancy nutrition guidance and emotional well-being support in Nungambakkam, Chennai.",
  body: [
    "Pregnancy brings changes to your body, emotions, routines and everyday life. Some days, you may feel excited. On others, you might have questions about what to eat, how you're feeling or whether you're doing enough to look after yourself.",
    "At The Birthwave, we believe your physical health and emotional well-being both deserve attention.",
    "Our approach brings together individual nutrition guidance, emotional well-being support and appropriate medical care to help you navigate pregnancy with greater understanding of your needs.",
    "Whether you're looking for help with pregnancy nutrition, experiencing anxiety or feeling emotionally overwhelmed, you can begin with a conversation.",
  ],
  primaryCta: {
    label: "BOOK A WELL-BEING CONSULTATION",
    href: "/contact?service=nutrition-emotional-wellbeing#contact-form",
  },
  secondaryCta: {
    label: "EXPLORE HOW WE CAN HELP",
    href: "#nutrition-emotional",
  },
  location: "The Birthwave · Nungambakkam, Chennai · By appointment",
} as const;

export const nutritionUnderstanding = {
  eyebrow: "MORE THAN PHYSICAL CHANGES",
  heading: "How you're feeling matters, too.",
  intro: [
    "Pregnancy is often spoken about as a time of happiness and anticipation. But the reality can be more complicated.",
    "You may feel excited about meeting your baby while also worrying about your health, childbirth, relationships or the changes ahead.",
    "You may also find that your appetite, sleep, energy levels or everyday food habits are changing.",
    "These experiences can be different for every woman, and not every change means something is wrong.",
    "However, when a concern is affecting your comfort, health or daily life, it's worth discussing.",
  ],
  questionsHeading: "You might be wondering...",
  questions: [
    {
      icon: "anxiety",
      question: "“Why am I feeling anxious when everything seems fine?”",
      answer:
        "Pregnancy-related worry can happen even when medical check-ups are reassuring. Persistent or difficult-to-manage anxiety deserves attention.",
    },
    {
      icon: "nutrition",
      question: "“Am I eating the right foods for my pregnancy?”",
      answer:
        "Nutritional needs change during pregnancy. Individual advice can help you make informed choices without following unnecessarily restrictive diets.",
    },
    {
      icon: "overwhelm",
      question: "“Why am I feeling overwhelmed so often?”",
      answer:
        "Physical changes, interrupted sleep, work, relationships and uncertainty about the future can all contribute to emotional strain.",
    },
    {
      icon: "support",
      question: "“Can I ask for help even if I don't have a diagnosis?”",
      answer:
        "Yes. You don't need to know whether a concern is medical, nutritional or emotional before seeking professional guidance.",
    },
  ] as const,
  reassurance: "Your well-being is part of your pregnancy care, not something separate from it.",
} as const;

export const nutritionEmotionalSupport = {
  eyebrow: "MENTAL & EMOTIONAL WELL-BEING DURING PREGNANCY · SPACE FOR HOW YOU FEEL",
  heading: "You can be looking forward to your baby and still find pregnancy difficult.",
  intro: [
    "There isn't one correct way to feel during pregnancy.",
    "Hormonal changes, previous experiences, physical discomfort, uncertainty and changing responsibilities may influence your emotional well-being.",
    "For some women, these feelings come and go. For others, worry, sadness or fear may become persistent and affect everyday life.",
    "Talking about your experience can help you understand whether additional support or professional assessment may be useful.",
  ],
  cardsHeading: "Areas you can seek support for",
  items: [
    {
      number: "01",
      icon: "heartPulse",
      title: "Pregnancy Anxiety & Persistent Worry",
      paragraphs: [
        "Feeling worried about your health, your baby's well-being or the future can become exhausting when the thoughts are difficult to manage.",
        "Support may include discussing how anxiety affects you, identifying helpful coping strategies and arranging further mental health assessment when appropriate.",
      ],
    },
    {
      number: "02",
      icon: "cloudSun",
      title: "Emotional Changes & Low Mood",
      paragraphs: [
        "You might notice changes in motivation, interest, energy or the way you feel about yourself.",
        "If sadness, hopelessness or a loss of interest persists, it is important to discuss these symptoms with a qualified healthcare professional. Depression can occur during pregnancy and is treatable.",
      ],
    },
    {
      number: "03",
      icon: "shield",
      title: "Fear of Labour & Childbirth",
      paragraphs: [
        "Concerns about pain, medical procedures, birth outcomes or previous childbirth experiences can influence how you feel about an upcoming delivery.",
        "Emotional support and childbirth education can help you explore your concerns, understand your options and discuss whether specialist support would be useful.",
      ],
    },
    {
      number: "04",
      icon: "moon",
      title: "Stress, Sleep & Everyday Pressures",
      paragraphs: [
        "Work responsibilities, family expectations, changing routines and sleep difficulties can affect your emotional well-being.",
        "A consultation can help you explore what is contributing to your stress and whether changes in support or professional treatment may be needed.",
      ],
    },
    {
      number: "05",
      icon: "sparkles",
      title: "Body Image & Changing Identity",
      paragraphs: [
        "Pregnancy can bring changes in weight, appearance, independence and the way you relate to your body.",
        "These feelings deserve respectful discussion without assumptions about how you should look or feel.",
      ],
    },
    {
      number: "06",
      icon: "users",
      title: "Relationships & Family Adjustments",
      paragraphs: [
        "Pregnancy can change routines, expectations and relationships.",
        "You may want guidance on communicating your needs, discussing boundaries or involving your partner or chosen support person.",
      ],
    },
  ] as const,
  closingNote: "You don't have to wait until your concerns become overwhelming to talk about them.",
  cta: {
    label: "ENQUIRE ABOUT EMOTIONAL WELL‑BEING SUPPORT",
    href: "/contact?service=nutrition-emotional-wellbeing#contact-form",
  },
} as const;

export const nutritionCovers = {
  eyebrow: "NUTRITION DURING PREGNANCY · NOURISHMENT THAT FITS YOUR LIFE",
  heading: "Eating well during pregnancy shouldn't feel like solving a puzzle.",
  intro: [
    "Pregnancy can bring plenty of food-related questions.",
    "Should you eat more? What if you feel nauseated? Are certain foods unsafe? How can you manage your appetite when it changes from one day to another?",
    "General pregnancy advice can be helpful, but your nutritional needs also depend on your health, pregnancy stage, dietary habits and medical history.",
    "At The Birthwave, nutrition guidance focuses on helping you understand your needs and make practical choices that fit your everyday life.",
  ],
  gridHeading: "Your nutrition consultation may cover",
  items: [
    {
      number: "01",
      icon: "utensils",
      title: "Balanced Everyday Nutrition",
      body: "Understand how to include suitable sources of protein, carbohydrates, healthy fats, fibre, vitamins and minerals in your meals.",
    },
    {
      number: "02",
      icon: "calendar",
      title: "Nutrition Across Pregnancy",
      body: "Discuss how your nutritional needs and eating patterns may change through different stages of pregnancy.",
    },
    {
      number: "03",
      icon: "apple",
      title: "Nausea, Food Aversions & Appetite Changes",
      body: "Explore practical meal and snack adjustments when nausea, changing appetite or food aversions make eating difficult.",
    },
    {
      number: "04",
      icon: "droplet",
      title: "Iron, Calcium & Other Nutritional Needs",
      body: "Understand the role of important nutrients during pregnancy and discuss any clinically indicated supplements with your obstetrician.",
    },
    {
      number: "05",
      icon: "activity",
      title: "Pregnancy Weight & Metabolic Health",
      body: "Discuss appropriate weight changes and dietary needs based on your individual health, without focusing on restrictive dieting or unrealistic weight targets.",
    },
    {
      number: "06",
      icon: "stethoscope",
      title: "Nutrition for Medical Conditions",
      body: "If you have gestational diabetes, anaemia, thyroid disease or another relevant condition, nutritional guidance may form part of a plan coordinated with your treating doctor.",
    },
  ] as const,
  habitsTitle: "Your food habits matter.",
  habitsBody: [
    "A nutrition plan should consider your usual meals, whether you're vegetarian or non-vegetarian, food preferences, cultural habits, schedule and any clinically relevant dietary restrictions.",
    "You shouldn't have to abandon every familiar food to make informed nutritional choices.",
  ],
  cta: {
    label: "ENQUIRE ABOUT PREGNANCY NUTRITION",
    href: "/contact?service=nutrition-emotional-wellbeing#contact-form",
  },
} as const;

export const nutritionTogether = {
  eyebrow: "TWO PARTS OF YOUR WELL-BEING · CONNECTED CARE",
  heading: "Your physical and emotional needs can influence everyday life.",
  intro: [
    "Nutrition, sleep, emotional health and medical conditions can all affect how you experience pregnancy.",
    "For example, nausea may make eating difficult. Persistent worry may disrupt sleep or appetite. Pregnancy-related medical conditions may also require changes in your diet or routine.",
    "Understanding these different needs helps your care team decide which type of support may be appropriate.",
  ],
  pillars: [
    {
      title: "Nutrition guidance",
      image: "/images/clinic/consultation3.webp",
      body: "Focuses on dietary intake, nutritional needs, eating patterns, food-related concerns and clinically appropriate dietary changes.",
    },
    {
      title: "Emotional well-being support",
      image: "/images/banner/image3.jpg.jpeg",
      body: "Focuses on discussing emotional concerns, coping with life changes, recognising possible mental health symptoms and identifying when further assessment or treatment is needed.",
    },
    {
      title: "Medical pregnancy care",
      image: "/images/clinic/postpartum-consultation.webp",
      body: "Focuses on maternal and fetal health, pregnancy monitoring, investigations, diagnosis, medical treatment and clinical decision-making.",
    },
  ] as const,
  coordinationTitle: "Care that works together when needed",
  coordinationBody: [
    "Some women may benefit from more than one type of consultation. Others may need only a specific service.",
    "At The Birthwave, supportive care can be considered alongside your existing obstetric care, according to your circumstances.",
    "Nutrition guidance and relaxation practices can support general well-being, but they do not replace evidence-based treatment for depression, anxiety disorders or other mental health conditions.",
  ],
} as const;

export const nutritionWhenToSeek = {
  eyebrow: "WHEN TO SEEK MORE SUPPORT · RECOGNISING YOUR NEEDS",
  heading: "Some feelings pass. Others deserve further attention.",
  intro: [
    "Occasional worry, frustration or emotional changes can happen during pregnancy.",
    "However, persistent symptoms that affect your sleep, appetite, relationships or daily activities should not simply be dismissed as a normal part of pregnancy.",
  ],
  listHeading:
    "Consider speaking with your obstetrician or an appropriately qualified mental health professional if you experience:",
  points: [
    "Frequent anxiety that is difficult to control.",
    "Persistent sadness, hopelessness or loss of interest.",
    "Repeated panic episodes or intense fear.",
    "Ongoing difficulties sleeping because of distressing thoughts.",
    "Emotional changes that make everyday activities difficult.",
    "Persistent fears about childbirth or a previous traumatic experience.",
    "Concerns related to an existing mental health condition or psychiatric medication.",
  ] as const,
  specialisedTitle: "What if I need specialised mental health care?",
  specialisedBody: [
    "Depending on your symptoms and medical history, your doctor may recommend further assessment, psychological treatment or consultation with an appropriate mental health specialist.",
    "If you already take medication for a mental health condition, do not stop or change it on your own because you're pregnant. Discuss your treatment with your prescribing doctor and obstetrician.",
  ],
  urgentTitle: "When help is urgent",
  urgentBody: [
    "If you feel at risk of harming yourself or someone else, experience hallucinations, severe confusion or other concerning changes in your mental state, seek immediate emergency medical care.",
    "A routine website enquiry is not an emergency service.",
  ],
  closingNote: "Seeking professional support is part of looking after your health.",
} as const;

export const nutritionApproach = {
  eyebrow: "THE BIRTHWAVE APPROACH · CARE THAT BEGINS WITH UNDERSTANDING",
  heading: "Your needs come first. The plan follows.",
  intro: [
    "There is no single nutrition plan or emotional support approach that suits every pregnancy.",
    "Your care begins with understanding what you need help with.",
  ],
  steps: [
    {
      number: "01",
      icon: "ear",
      title: "Listen",
      summary: "Tell us what's been happening.",
      body: "Discuss your food-related questions, emotional concerns, health history and how your pregnancy is affecting everyday life.",
    },
    {
      number: "02",
      icon: "clipboard",
      title: "Understand",
      summary: "Look at what may be contributing.",
      body: "Depending on your concerns, the relevant professional may review your eating patterns, existing medical information, emotional symptoms or other important circumstances.",
    },
    {
      number: "03",
      icon: "compass",
      title: "Guide",
      summary: "Understand your available options.",
      body: "Receive advice relevant to your needs, whether that involves nutrition guidance, emotional support, medical review or a referral for further specialist assessment.",
    },
    {
      number: "04",
      icon: "sprout",
      title: "Personalise",
      summary: "Make the plan practical.",
      body: "Recommendations should account for your pregnancy stage, health needs, lifestyle, cultural preferences and personal circumstances.",
    },
    {
      number: "05",
      icon: "refresh",
      title: "Review",
      summary: "Adapt care when things change.",
      body: "Your needs may change as pregnancy progresses. Follow-up can help review concerns, discuss progress and determine whether additional support is appropriate.",
    },
  ] as const,
  closingNote: "You remain involved in decisions about your care throughout the process.",
} as const;

export const nutritionClinicians = {
  eyebrow: "MEET THE PEOPLE BEHIND YOUR CARE · THE BIRTHWAVE CARE TEAM",
  heading: "Different needs. The right people to support you.",
  intro: "Our approach brings together nutrition guidance, emotional well-being support and medical care based on your needs during pregnancy.",
  clinicians: [
    {
      id: "dr-santoshi-nandigam",
      name: "Dr. Santoshi Nandigam",
      role: "Founder · Obstetrician & Gynaecologist",
      credentials: "MBBS, DNB — Obstetrics & Gynaecology",
      bio: [
        "Dr. Santoshi Nandigam provides medical pregnancy care and guidance through different stages of the maternity journey.",
        "Her approach considers physical health alongside the personal questions, emotional concerns and supportive-care needs that can arise during pregnancy.",
        "Where appropriate, your obstetric care may be coordinated with nutrition or mental health professionals.",
      ],
      profileHref: "/doctors/dr-santoshi-nandigam",
    },
    {
      id: "sherene",
      name: "Sherene",
      role: "Nutritionist",
      credentials: "Pregnancy & Women's Nutrition Support",
      bio: [
        "Sherene is part of The Birthwave's nutrition support team.",
        "Nutrition consultations can help women discuss their dietary habits, food preferences and pregnancy-related nutritional needs, with advice adapted to their individual circumstances and medical recommendations.",
      ],
      profileHref: "/doctors/sherene",
    },
    {
      id: "deepa",
      name: "Deepa",
      role: "Mental Health Team",
      credentials: "M.Sc Psychology",
      bio: [
        "Deepa is part of The Birthwave's emotional well-being support team.",
        "Women experiencing pregnancy-related worry, emotional difficulties or adjustment concerns can contact the team to discuss the appropriate consultation pathway, including whether medical or specialist mental health assessment is needed.",
      ],
      profileHref: "/doctors/deepa",
    },
  ] as const,
  cta: { label: "MEET THE PEOPLE BEHIND YOUR CARE", href: "/doctors" },
  note: "The appropriate professional and consultation arrangement depend on the concern and current availability.",
} as const;

export const nutritionFirstConsultation = {
  eyebrow: "WHAT TO EXPECT FROM A CONSULTATION · YOUR FIRST STEP",
  heading: "You don't need to have everything figured out before reaching out.",
  intro: [
    "Whether you're seeking pregnancy nutrition advice or emotional support, the first step is to explain what you would like help with.",
  ],
  steps: [
    {
      number: "01",
      title: "Choose your area of concern",
      body: "Let our team know whether your enquiry relates to nutrition, emotional well-being or both. You can begin with a general enquiry without sharing intimate or detailed medical information over WhatsApp.",
    },
    {
      number: "02",
      title: "Understand your appointment options",
      body: "Our team can guide you towards the appropriate professional and provide available consultation details.",
    },
    {
      number: "03",
      title: "Discuss your needs",
      body: "During your consultation, you may be asked about your health history, pregnancy stage, eating patterns, symptoms or emotional concerns, depending on the service.",
    },
    {
      number: "04",
      title: "Understand the recommendations",
      body: "Your professional can explain the next steps, any appropriate follow-up and whether another healthcare professional should be involved.",
    },
  ] as const,
  reassuranceTitle: "You can ask questions throughout.",
  reassuranceBody:
    "If something feels unclear, or you have concerns about a suggested approach, you can discuss those before deciding how to proceed.",
  cta: {
    label: "REQUEST A CONSULTATION",
    href: "/contact?service=nutrition-emotional-wellbeing#contact-form",
  },
} as const;

export const nutritionStages = {
  eyebrow: "SUPPORT BEYOND ONE APPOINTMENT · AS YOUR PREGNANCY PROGRESSES",
  heading: "What you need today may be different from what you need tomorrow.",
  intro: "Pregnancy is not a fixed experience. Your priorities, symptoms and questions may change over time.",
  stages: [
    {
      number: "01",
      stage: "Early Pregnancy",
      subtitle: "Making sense of new changes",
      body: "You may want to discuss nausea, food aversions, dietary concerns, fatigue, uncertainty or anxiety following pregnancy confirmation.",
    },
    {
      number: "02",
      stage: "Mid-Pregnancy",
      subtitle: "Adapting to your changing needs",
      body: "Questions about nutrition, sleep, emotional changes, work responsibilities, body image or new medical findings may become more relevant.",
    },
    {
      number: "03",
      stage: "Later Pregnancy",
      subtitle: "Preparing for birth and what follows",
      body: "Your concerns may shift towards labour, birth preferences, feeding, recovery and the transition into parenthood.",
    },
    {
      number: "04",
      stage: "After Birth",
      subtitle: "Care continues into postpartum recovery",
      body: "Physical recovery, feeding demands, sleep disruption and emotional changes can make additional support valuable after childbirth.",
    },
  ] as const,
  closingNote:
    "The appropriate care is based on individual needs rather than a fixed programme or mandatory series of appointments.",
} as const;

export const nutritionFaq = {
  eyebrow: "FREQUENTLY ASKED QUESTIONS · GOOD TO KNOW",
  heading: "Questions you may already have.",
  media: {
    src: "/images/about/section1/frame_0030_2.90s.jpg",
    alt: "A Birthwave clinician writing notes during a care consultation.",
    objectPosition: "50% 48%",
  },
  items: [
    {
      question: "1. Is anxiety during pregnancy normal?",
      answer:
        "Some worry during pregnancy is common. However, anxiety that is persistent, difficult to manage or affects your sleep, relationships or daily activities deserves medical attention. Pregnancy anxiety can be assessed and treated.",
    },
    {
      question: "2. Can I seek emotional support even if my pregnancy is medically uncomplicated?",
      answer:
        "Yes. Emotional well-being is important regardless of whether your pregnancy has medical complications. You can discuss persistent worry, fear, sadness or emotional difficulties with a healthcare professional.",
    },
    {
      question: "3. How do I know whether I need counselling or medical treatment?",
      answer:
        "That depends on your symptoms and how they affect daily life. A qualified healthcare professional can help determine whether supportive discussions, a formal mental health assessment, psychological treatment or another form of care is appropriate.",
    },
    {
      question: "4. Can stress or anxiety affect my pregnancy?",
      answer:
        "Persistent psychological distress may affect sleep, appetite, daily functioning and overall health. Some mental health conditions during pregnancy are also associated with adverse outcomes. This does not mean that an occasional stressful day will harm your baby. If you're struggling, seeking appropriate support is important.",
    },
    {
      question: "5. Can my partner join an emotional well-being consultation?",
      answer:
        "You may discuss involving your partner or a trusted support person if you would find that helpful. Your preferences and privacy should be respected, and participation will depend on the nature of the consultation.",
    },
    {
      question: "6. Do I need a pregnancy diet plan if I already eat healthy food?",
      answer:
        "Not everyone needs a detailed meal plan. Nutrition guidance may still help you understand changing nutritional needs, food safety, appropriate supplements and any individual dietary concerns.",
    },
    {
      question: "7. Can I follow a vegetarian diet during pregnancy?",
      answer:
        "A well-planned vegetarian diet can support pregnancy nutrition. Your diet should provide adequate energy, protein and essential nutrients. Depending on your food choices and health, your doctor or nutrition professional may recommend attention to nutrients such as iron, vitamin B12, calcium and others.",
    },
    {
      question: "8. What if I experience nausea and cannot eat my usual meals?",
      answer:
        "Nausea and food aversions can make eating difficult, especially in early pregnancy. A nutrition professional can discuss practical dietary adjustments. If you cannot keep food or fluids down, experience signs of dehydration or are losing significant weight, contact your medical team promptly.",
    },
    {
      question: "9. Can nutrition counselling help if I have gestational diabetes?",
      answer:
        "Individual dietary guidance can be an important part of managing gestational diabetes. However, gestational diabetes requires medical monitoring and, in some cases, medication. Dietary advice should be coordinated with your treating obstetrician or diabetes-care team.",
    },
    {
      question: "10. Should I take extra vitamins or supplements during pregnancy?",
      answer:
        "Some supplements, such as folic acid and iron, are recommended during pregnancy according to applicable clinical guidance. The specific products and doses depend on your health and medical recommendations. Avoid adding high-dose supplements or herbal products without discussing them with your doctor.",
    },
    {
      question: "11. Can I continue medication for anxiety or depression during pregnancy?",
      answer:
        "Do not stop or change prescribed medication without medical advice. Your prescribing doctor and obstetrician can review the benefits and potential risks of treatment during pregnancy and discuss appropriate options with you.",
    },
    {
      question: "12. Is emotional well-being support available after childbirth?",
      answer:
        "The Birthwave's broader care approach includes support for emotional concerns during the postpartum period. If you experience persistent low mood, anxiety, distressing thoughts or difficulty coping after childbirth, seek professional assessment rather than waiting for symptoms to resolve on their own.",
    },
    {
      question: "13. Can I book a nutrition consultation without booking a mental health consultation?",
      answer:
        "You can enquire about nutrition support as a separate area of care. The team can clarify the available appointment options and whether a medical referral or additional consultation is appropriate for your circumstances.",
    },
    {
      question: "14. Where is The Birthwave located?",
      answer:
        "The Birthwave is located on Mahalingapuram Main Road, Nungambakkam, Chennai – 600034. Contact the team for appointment availability and consultation details.",
    },
    {
      question: "15. Can I ask for nutrition and emotional well-being support together?",
      answer:
        "Yes. You can mention both concerns when you contact the team. They can explain the available appointments and help you understand whether one or more care professionals may be involved.",
    },
    {
      question: "16. What should I bring to a nutrition consultation?",
      answer:
        "If available, bring relevant medical records or test results and a list of medicines and supplements you take. It may also help to describe your usual meals, dietary preferences and any concerns you would like to discuss.",
    },
    {
      question: "17. What happens during the first consultation?",
      answer:
        "The care professional will ask what you would like help with, discuss relevant health and pregnancy history, and explain possible next steps. The guidance will depend on your individual needs and may include follow-up or coordination with your existing medical team.",
    },
  ] as const,
} as const;

export const nutritionEnquiry = {
  eyebrow: "YOUR WELL-BEING DESERVES SPACE",
  heading: "You deserve care for how you feel, not just how your pregnancy is progressing.",
  body: [
    "Whether you have questions about what to eat, are finding pregnancy emotionally difficult or simply want guidance suited to your changing needs, The Birthwave offers a place to begin.",
    "You don't need to wait for the perfect question or know exactly which professional you should consult.",
    "Start by telling us what you would like help with.",
  ],
  primaryCta: {
    label: "BOOK A WELL-BEING CONSULTATION",
    href: "/contact?service=nutrition-emotional-wellbeing#contact-form",
  },
  secondaryCta: {
    label: "CHAT WITH OUR TEAM",
    href: "https://wa.me/917904251378",
  },
  clinicName: "The Birthwave",
  address: "Mahalingapuram Main Road, Nungambakkam, Chennai – 600034",
  tagline: "Care that meets you where you are.",
} as const;

export const nutritionMobileCta = {
  label: "BOOK A WELL-BEING CONSULTATION",
  href: "/contact?service=nutrition-emotional-wellbeing#contact-form",
} as const;
