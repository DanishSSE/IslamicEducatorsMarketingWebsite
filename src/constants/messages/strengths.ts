/** What makes the school different. Home shows all six, About shows three. */
export const strengthMessages = {
  tarbiyat: {
    title: "Tarbiyat",
    description:
      "Moral and Islamic upbringing is part of daily school life, not an extra subject.",
  },
  attributes: {
    title: "Attributes Programme",
    description: "Honesty, discipline, respect and responsibility.",
  },
  worksheets: {
    title: "Our Own Worksheets",
    description: "In-house worksheets that reinforce every lesson.",
  },
  drills: {
    title: "Drills And Practice",
    description: "Build accuracy, confidence and habit.",
  },
  hifz: {
    title: "Hifz Alongside Academics",
    description: "Separate Hifz for boys and girls.",
  },
  attention: {
    title: "Personal Attention",
    description: "Teachers who know each child and keep parents involved.",
  },
} as const;

export type StrengthId = keyof typeof strengthMessages;
