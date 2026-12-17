export interface ServiceVideo {
  id: string;
  title: string;
  description: string;
  format: "video";
  presenterSlug?: string;
  uploadDate?: string;
  duration?: string;
}

export const SERVICE_VIDEOS: Record<string, ServiceVideo[]> = {
  "natural-birth": [
    {
      id: "1Dak2AzhiHg",
      title: "Planning a normal delivery? 5 things to start early in pregnancy",
      description:
        "Five things to begin early in pregnancy if you are hoping for a vaginal birth.",
      format: "video",
      presenterSlug: "dr-santoshi-nandigam",
      uploadDate: "2026-09-04T07:59:33-07:00",
      duration: "PT6M38S",
    },
    {
      id: "RypxqrYKi-M",
      title: "3 things to know about normal delivery",
      description:
        "Three points to understand when you are thinking about a natural birth.",
      format: "video",
      presenterSlug: "dr-santoshi-nandigam",
      uploadDate: "2025-06-17T05:22:33-07:00",
      duration: "PT3M54S",
    },
    {
      id: "EJPgq_NADEo",
      title: "Perineal massage in pregnancy, explained",
      description:
        "What perineal massage is, when to start and how it may help prepare the perineum for birth.",
      format: "video",
      presenterSlug: "dr-santoshi-nandigam",
      uploadDate: "2026-07-03T05:08:36-07:00",
      duration: "PT4M47S",
    },
  ],
  "birth-preparation": [
    {
      id: "QTWPT-1p7tU",
      title: "Why attend a childbirth preparation workshop?",
      description:
        "How a childbirth education class helps you and your partner prepare for labour and birth.",
      format: "video",
      presenterSlug: "dr-santoshi-nandigam",
      uploadDate: "2024-08-22T23:46:40-07:00",
      duration: "PT5M59S",
    },
    {
      id: "U08NPkN7hqg",
      title: "Signs of true labour and when to go to hospital",
      description:
        "How to tell true labour from false labour, and when to head to the hospital.",
      format: "video",
      presenterSlug: "dr-santoshi-nandigam",
      uploadDate: "2026-10-30T05:45:23-07:00",
      duration: "PT11M34S",
    },
  ],
  "pregnancy-antenatal-care": [
    {
      id: "gO5wy6Yvwto",
      title: "Positive pregnancy test? Your first 6 weeks",
      description:
        "What to do in the first weeks after a positive pregnancy test.",
      format: "video",
      presenterSlug: "dr-santoshi-nandigam",
      uploadDate: "2026-09-15T05:08:01-07:00",
      duration: "PT5M8S",
    },
    {
      id: "BUdofypB2UU",
      title: "What to eat in pregnancy",
      description:
        "A simple guide to eating well through pregnancy.",
      format: "video",
      presenterSlug: "dr-santoshi-nandigam",
      uploadDate: "2026-09-24T23:30:18-07:00",
      duration: "PT6M45S",
    },
    {
      id: "uyGjWPQoYI4",
      title: "Gestational diabetes, explained",
      description:
        "What gestational diabetes is and how it is checked and managed in pregnancy.",
      format: "video",
      presenterSlug: "dr-santoshi-nandigam",
      uploadDate: "2023-09-16T05:15:03-07:00",
      duration: "PT2M11S",
    },
  ],
  "fertility-preconception": [
    {
      id: "udeNIkjJKJ4",
      title: "10 everyday habits when you are trying to conceive",
      description:
        "Lifestyle habits that support you when you are planning a pregnancy.",
      format: "video",
      presenterSlug: "dr-santoshi-nandigam",
      uploadDate: "2023-08-18T04:28:10-07:00",
      duration: "PT12M22S",
    },
    {
      id: "ZSzgRHecM3c",
      title: "Low AMH: can you still conceive naturally?",
      description:
        "What a low AMH result means and what it does not mean for conceiving.",
      format: "video",
      presenterSlug: "dr-santoshi-nandigam",
      uploadDate: "2026-12-10T03:00:37-08:00",
      duration: "PT8M41S",
    },
    {
      id: "0D_D0Q9lZW4",
      title: "Understanding your fertile window",
      description:
        "How to work out the days in your cycle when conception is most likely.",
      format: "video",
      presenterSlug: "dr-santoshi-nandigam",
      uploadDate: "2025-07-22T02:24:12-07:00",
      duration: "PT4M30S",
    },
  ],
  vaginismus: [
    {
      id: "IFLVei9ww_c",
      title: "Vaginismus explained: causes, treatment and pregnancy",
      description:
        "What vaginismus is, why it happens, how it is treated and what it means for planning a pregnancy.",
      format: "video",
      presenterSlug: "dr-santoshi-nandigam",
      uploadDate: "2026-11-12T04:23:17-08:00",
      duration: "PT7M24S",
    },
    {
      id: "Jl7r4gMAxiU",
      title: "Understanding vaginismus",
      description:
        "A pelvic floor therapist explains vaginismus and how therapy approaches it.",
      format: "video",
      presenterSlug: "dr-adithi-nair",
      uploadDate: "2026-07-29T05:21:32-07:00",
      duration: "PT3M30S",
    },
    {
      id: "kx7EupQmcbQ",
      title: "What happens in a pelvic examination",
      description:
        "A step-by-step explanation of a pelvic examination, so you know what to expect.",
      format: "video",
      presenterSlug: "dr-santoshi-nandigam",
      uploadDate: "2025-11-07T04:00:22-08:00",
      duration: "PT9M14S",
    },
  ],
  gynaecology: [
    {
      id: "O4hxrShD364",
      title: "Period pain and endometriosis",
      description:
        "When period pain may point to endometriosis and when to get it checked.",
      format: "video",
      presenterSlug: "dr-santoshi-nandigam",
      uploadDate: "2026-04-04T04:59:29-07:00",
      duration: "PT6M23S",
    },
    {
      id: "YOB8ibqITPk",
      title: "Understanding PCOS",
      description:
        "An introduction to polycystic ovary syndrome and how it affects cycles and health.",
      format: "video",
      presenterSlug: "dr-santoshi-nandigam",
      uploadDate: "2024-07-10T05:47:23-07:00",
      duration: "PT3M31S",
    },
    {
      id: "4obckHZze2Q",
      title: "Endometrial polyps, explained",
      description:
        "What an endometrial polyp is, the symptoms it can cause and how it is assessed.",
      format: "video",
      presenterSlug: "dr-santoshi-nandigam",
      uploadDate: "2025-06-26T03:29:25-07:00",
      duration: "PT3M21S",
    },
  ],
  "postpartum-care": [
    {
      id: "bIaqohwv81w",
      title: "Painful sex after delivery",
      description:
        "Why intercourse can be painful after childbirth and what can help.",
      format: "video",
      presenterSlug: "dr-santoshi-nandigam",
      uploadDate: "2026-12-11T22:57:51-08:00",
      duration: "PT9M20S",
    },
    {
      id: "d3qDfg_qHpQ",
      title: "Postpartum depression, explained",
      description:
        "Signs of postpartum depression and why it is important to ask for support.",
      format: "video",
      uploadDate: "2026-07-07T20:30:18-07:00",
      duration: "PT2M39S",
    },
    {
      id: "EDLLJ0sf2ZY",
      title: "Getting through the postpartum period",
      description:
        "What to expect in the weeks after birth and how to look after yourself.",
      format: "video",
      presenterSlug: "dr-santoshi-nandigam",
      uploadDate: "2024-08-08T23:32:14-07:00",
      duration: "PT3M4S",
    },
  ],
};

export function getServiceVideos(slug: string): ServiceVideo[] {
  return SERVICE_VIDEOS[slug] ?? [];
}
