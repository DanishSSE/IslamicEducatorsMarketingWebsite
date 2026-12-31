/** The admissions form and the trial class form. */
export const formMessages = {
  notConnected: {
    title: "Not Connected Yet",
    description:
      "This form cannot send your details yet. Until it is ready, please message us on WhatsApp:",
  },
  admissions: {
    meta: {
      title: "Admissions",
      description:
        "Admissions are open at Islamic Educators. See the details to share for On Campus or Online, and message us on WhatsApp to begin.",
    },
    hero: {
      heading: { lead: "Admissions Are", emphasis: "Open." },
      description:
        "One school, two ways to learn. Choose On Campus or Online and share the details for your application.",
    },
    eyebrow: "Admissions Form",
    heading: { lead: "Start Your", emphasis: "Application." },
    description:
      "One form for both ways to learn. Choose On Campus or Online at the top.",
    formName: "Admissions form",
    modeTitle: "Choose How You Want To Learn",
    modes: {
      campus: { title: "On Campus", note: "Lahore" },
      online: { title: "Online", note: "Worldwide" },
    },
    hint: "Choose On Campus or Online, then share the details for your application.",
    submitAction: "Submit Application",
    help: "Need help? Message us on WhatsApp.",
  },
  trial: {
    formName: (course: string) => `Trial class form for ${course}`,
    submitAction: "Request A Trial Class",
  },
  fields: {
    childName: { label: "Child's Name", placeholder: "Child's full name" },
    schoolClass: { label: "Class Applying For", placeholder: "Select a class" },
    parentName: { label: "Parent's Name", placeholder: "Parent's full name" },
    phone: { label: "Phone", placeholder: "Your phone number" },
    studentName: {
      label: "Student's Name",
      placeholder: "Student's full name",
    },
    course: { label: "Course", placeholder: "Select a course" },
    country: { label: "Country", placeholder: "Your country" },
    whatsapp: {
      label: "WhatsApp Number",
      placeholder: "Your WhatsApp number",
    },
    name: { label: "Name", placeholder: "Student or parent name" },
    preferredTime: {
      label: "Preferred Time",
      placeholder: "Tell us a time that works for you",
    },
  },
} as const;

export const CLASS_OPTIONS = [
  "Playgroup",
  "Nursery",
  "Kindergarten",
  "Class 1",
  "Class 2",
  "Class 3",
  "Class 4",
  "Class 5",
  "Class 6",
  "Class 7",
  "Class 8",
  "Hifz Section",
] as const;
