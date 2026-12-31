/* The gallery's photos and videos.

   Rule: never write a child's name in a title or a note, here or in a file
   name. Everything below is an empty place until the school sends its own
   photos and videos. */

export type MediaKind = "photo" | "video";

export type GalleryItem = {
  kind: MediaKind;
  title: string;
  note: string;
};

export const SCHOOL_EVENTS: readonly GalleryItem[] = [
  {
    kind: "photo",
    title: "School Event Photo",
    note: "A photograph of a school event will be added here.",
  },
  {
    kind: "video",
    title: "School Event Video",
    note: "A video clip from a school event will be added here.",
  },
  {
    kind: "photo",
    title: "Class Activity Photo",
    note: "A photograph of a class activity will be added here.",
  },
  {
    kind: "video",
    title: "Assembly Video",
    note: "A video clip from an assembly will be added here.",
  },
  {
    kind: "photo",
    title: "Campus Event Photo",
    note: "A photograph of a campus event will be added here.",
  },
  {
    kind: "video",
    title: "School Event Highlights",
    note: "A highlights video will be added here.",
  },
];

export const PRIZE_DISTRIBUTION: readonly GalleryItem[] = [
  {
    kind: "photo",
    title: "Annual Prize Distribution Photo",
    note: "A photograph from the Annual Prize Distribution will be added here.",
  },
  {
    kind: "video",
    title: "Annual Prize Distribution Video",
    note: "A video from the Annual Prize Distribution will be added here.",
  },
  {
    kind: "photo",
    title: "Prize Distribution Stage Photo",
    note: "A photograph of the stage will be added here.",
  },
  {
    kind: "video",
    title: "Prize Distribution Highlights",
    note: "A highlights video from the ceremony will be added here.",
  },
];
