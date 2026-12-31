/** Text used on more than one page. */
export const commonMessages = {
  skipToContent: { label: "Skip To Content" },
  since: { label: "Since 2012" },
  place: { label: "Lahore, Pakistan" },
  campus: { label: "On Campus — Lahore" },
  online: { label: "Online — Worldwide" },
  map: {
    title: "Campus Map Coming Soon",
    note: "Message us on WhatsApp for directions to the campus.",
  },
  whatsappNumber: (number: string) => `WhatsApp ${number}`,
  whatsappButton: {
    label: "WhatsApp Us",
    description: (number: string) =>
      `Chat with Islamic Educators on WhatsApp at ${number}`,
  },
  socialProfile: (network: string) => `Islamic Educators on ${network}`,
  trust: {
    sectionName: "Trust in the community",
    label: "14 Years Of Trust In The Community",
  },
  closing: {
    eyebrow: "Admissions Open",
    title:
      "Whether You Choose Physical Schooling Or Online Learning, Your Educational Journey Begins With Islamic Educators.",
    action: "Admissions Open",
  },
  media: {
    photo: { label: "Photo", comingSoonLabel: "Photo Coming Soon" },
    video: { label: "Video", comingSoonLabel: "Video Coming Soon" },
  },
} as const;
