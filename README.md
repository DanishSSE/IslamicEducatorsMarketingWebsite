# Islamic Educators: marketing website

The school's public website. It presents the campus in Lahore and the online courses. Built with Next.js 16, Tailwind CSS 4 and shadcn.

## Run it

You need Node.js 24 or newer and pnpm 12. The site needs no `.env` file.

```bash
pnpm install
pnpm dev            # http://localhost:3000
```

## Build it

```bash
pnpm build
pnpm start          # serves the build on http://localhost:3000
```

## Test it

```bash
pnpm test           # headings, links, files, and facts the school hasn't decided
pnpm lint
pnpm check-types
```

## Pages

`/`, `/about`, `/campus`, `/gallery`, `/online`, `/online/nazra`, `/online/tajweed`, `/online/hifz`, `/online/ai-python`, `/admissions`, `/contact`

## Folders

| Folder           | What is in it                                                                         |
| ---------------- | ------------------------------------------------------------------------------------- |
| `src/app`        | One folder for each page, the layout and the styles                                   |
| `src/components` | Parts of a page, in a folder for each page. `ui/` holds the buttons, fields and menus |
| `src/constants`  | All text, links, contact details, courses and the gallery                             |
| `src/lib`        | Small helpers                                                                         |
| `public`         | Logo, pictures and the Home video                                                     |

To change a fact, edit it once: contact details in `src/constants/site.ts`, courses in `src/constants/courses.ts`, gallery items in `src/constants/gallery.ts`, page text in `src/constants/messages/`.

## Not built yet

- **The campus map.** Searching Google Maps for the address marks other people's places, so `MapComingSoon` holds the spot. When the school sends its own Google Maps link, put it in `src/constants/site.ts` and show the map there.
- **The admissions and trial class forms.** They show a "Not Connected Yet" note and can't be sent. Once they reach the school, remove `NotConnectedNote` and switch `SubmitButton` on.
- **Fees and courses from the school's system**, and the **Enrol** and **Login** links to it.
- **The domain**, and with it the sitemap, page addresses for search engines and sharing pictures.

The rules for changing the site are in [CLAUDE.md](CLAUDE.md).
