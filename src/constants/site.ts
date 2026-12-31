/* The school's own facts, from its Marketing Agency Brief. This is the only
   place they are written, so a change here reaches every page. */

const ADDRESS =
  "60 Feet Road, Mian Amir-ud-Din Park, Tajpura Scheme, near Mughalpura, Lahore, Pakistan";

const EMAIL = "islamiceducators12@gmail.com";

export const SITE = {
  name: "Islamic Educators",
  tagline: "Education Beyond Boundaries",
  description:
    "Academic learning, Quranic education, tarbiyat and modern technology skills, on our campus in Lahore or online from anywhere in the world.",
  address: ADDRESS,
  email: EMAIL,
  emailHref: `mailto:${EMAIL}`,
} as const;

export const WHATSAPP_NUMBERS = [
  { number: "0324-4559619", href: "https://wa.me/923244559619" },
  { number: "0321-5556837", href: "https://wa.me/923215556837" },
] as const;

/** The number behind the top bar, the mobile menu and the floating button. */
export const MAIN_WHATSAPP = WHATSAPP_NUMBERS[0];

export const SOCIAL_PROFILES = [
  {
    id: "facebook",
    label: "Facebook",
    href: "https://facebook.com/IslamicEducatorsSchool",
    display: "facebook.com/IslamicEducatorsSchool",
  },
  {
    id: "instagram",
    label: "Instagram",
    href: "https://instagram.com/islamiceducators12",
    display: "instagram.com/islamiceducators12",
  },
  {
    id: "youtube",
    label: "YouTube",
    href: "https://youtube.com/@IslamicEducators2012",
    display: "youtube.com/@IslamicEducators2012",
  },
] as const;

export type SocialId = (typeof SOCIAL_PROFILES)[number]["id"];
