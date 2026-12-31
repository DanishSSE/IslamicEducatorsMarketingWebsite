# CLAUDE.md

Instructions for AI coding tools working in this repository: the public marketing website of Islamic Educators, a school in Lahore. Read `README.md` first for the commands, pages, folders and what isn't built yet.

The school's dashboard and backend API live in a separate repository.

## Content rules
- **Never invent facts** (fees, names, phone numbers, quotes, reviews, classes, dates). Leave an unknown as a visible placeholder, such as `ComingSoonBox`, and ask.
- **Say "trial class", never "free"**, and show no fee amounts: the school hasn't decided them. A test checks this.
- **No child's name** in a gallery title, note or file name. Children's photos go online only with their parents' permission.
- **Never commit school records**: spreadsheets with children's names or payments, or staff attendance files. Don't copy names from them into code, tests, docs or commit messages.
- **The pictures are illustrations.** Never use one where a visitor would take it for the school's own campus. Use `ComingSoonBox` there.
- **Sample websites are for ideas only.** Never copy another site's text, logo, design or images.

## Design rules
- **Text sizes:** body text 17 to 18px, nothing under 14px.
- **Every word starts with a capital** in headings, menu links, buttons and labels. Write it that way in the text; a test checks it.
- **On a green background**, give the section the `on-dark` class, so its small heading and focus outline can be seen.
- The colours and fonts are in `src/app/globals.css`. The site is light only.

## Code rules
- **Tailwind and shadcn only.** No Ant Design or other UI library.
- **No text or paths in the markup:** use `src/constants`. **No inline styles.** ESLint rejects text and inline styles.
- **No business logic in Next.js API routes or server actions.** Data comes from the school's backend API, once it is connected.
- **AI is never called from this website**, only from the backend API.
- **No Stripe.** Enrolment and payment happen in the school's dashboard, not here.
- Small single-purpose functions, and Zod for outside values. Reuse existing components and helpers before adding new ones.
- Write tests for what you add. Before finishing, run `pnpm lint`, `pnpm check-types`, `pnpm test` and `pnpm build`.

## Conventions
- Use pnpm. Its settings go in `pnpm-workspace.yaml` (including `allowBuilds`); `.npmrc` is only for registry and auth.
- TypeScript stays at 6.0 and ESLint at 9 until Next.js's lint config supports newer ones. Keep `eslint-config-next` at the same version as `next`.
- Text files use LF line endings (`.gitattributes`). Deploys run on Linux.
- Never commit `.env` files. Commit an `.env.example` instead.
- Fetch current library docs with context7 (`npx ctx7@latest library …` then `docs …`) before writing Next.js, Tailwind or shadcn code. Training data may be out of date.
