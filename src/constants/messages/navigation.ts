export const navigationMessages = {
  links: {
    home: "Home",
    about: "About",
    campus: "On Campus",
    gallery: "Gallery",
    online: "Online Courses",
    allOnline: "All Online Courses",
    admissions: "Admissions",
    admissionsOpen: "Admissions Open",
    contact: "Contact",
  },
  allOnlineDescription: "See every course taught live by our own teachers.",
  brandName: "Islamic Educators — home",
  mainNav: "Main navigation",
  mobileNav: "Mobile navigation",
  openMenu: "Open navigation menu",
  closeMenu: "Close navigation menu",
  mobileMenuName: "Site navigation",
  footer: {
    summary:
      "One school, two ways to learn: On Campus — Lahore and Online — Worldwide.",
    exploreTitle: "Explore",
    coursesTitle: "Online Courses",
    contactTitle: "Contact",
    copyright: (year: number) =>
      `© ${year} Islamic Educators. All rights reserved.`,
  },
} as const;
