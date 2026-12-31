# ryaneloy

Personal portfolio of Ryan Eloy, senior software engineer. One screen, no vertical scroll: who I am on the left, a shelf of projects on the right.

Built with Next.js 16, React 19, and Tailwind CSS v4.

## Editing the content

- **Projects**: `src/data/projects.ts`. Each entry is a door on the shelf, with its own logo, image, text, links, and colour. Add one and the layout makes room for it. Logos and images live in `src/assets/projects`. Images are transparent, one tall and one wide for phones, so the door's colour is their background. A project can have a silent film instead (`media.film`): the MP4 goes in `public/previews` and its poster next to the images.
- **Bio, contact, CV**: `src/data/profile.ts`. The PDFs live in `public/`.
- **More**: the last door lists recent public repositories from GitHub, refreshed every hour. If GitHub doesn't answer, it shows the list saved in `src/lib/github.ts`.

## How it works

- Paper and ink are the only colours of the page itself. Everything else comes from the projects.
- `src/lib/glyph-field.ts` draws images as text. My portrait rests as text and turns into the photo under the pointer. Project images do the opposite. With reduced motion turned on, only the plain pictures show.
- Move along the shelf with a click, the arrow keys, the wheel, or a swipe. `/#noble` links straight to a project.

## Commands

```bash
pnpm dev
pnpm build
pnpm typecheck
```

`NEXT_PUBLIC_SITE_URL` overrides the default address (`https://www.ryaneloy.dev`) used in metadata and the sitemap.
