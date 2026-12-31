# Working on this site

Single-page site for Lambourg Renovations, built with [Astro](https://astro.build) and hosted on Netlify.
Merging to `main` publishes it. Make changes on a branch (or a fork) and open a pull request.

## Add photos

1. Put the file in the folder for its category under `src/photos/`, e.g. `src/photos/kitchens/09-blue-island.jpg`.
   Use lowercase `.jpg`, `.jpeg`, `.png` or `.webp`. Convert HEIC to JPG first.
   Photos appear in file name order, so the number prefix sets the position. Put the best ones first.
2. Optionally add a caption in `src/captions.json`, keyed by `folder/file-name`. Describe only what is visible.
3. **Before committing**, run `npm run photos:fix`. It removes metadata, including the GPS location phones embed,
   and shrinks large files. This repo is public: a photo committed with GPS data exposes a customer's address
   even if a later commit fixes it.
4. Run `npm run build`. It fails if a photo is misfiled or still has metadata.

### Before and after

Add two files in the same folder that differ only in the ending: `05-laundry-before.jpg` and `05-laundry-after.jpg`.
The site shows each one on its own, Before then After, and adds the labels, so don't use collages or type words on the photos.
Take both from the same spot if possible. Caption the pair once, without the
ending or extension: `"before-and-after/05-laundry": "New laundry room"`.

Also check that photos don't show house numbers, faces, mail or screens.

To remove a photo, delete the file and its caption. To add a category, add a folder and an entry in
`src/categories.json`, which also sets the order on the page.

## Other changes

| What | Where |
| --- | --- |
| Text, services, contact details | `src/pages/index.astro` |
| Large photo at the top | `src/hero.jpg` (strip its metadata too) |
| Customer reviews | `src/reviews.json` (exact wording, approved by the owner; brackets replace personal names) |
| Styles | `src/styles.css` |
| Category name in the top bar | `src/scripts/section.ts` |
| Full-screen photo viewer | `src/scripts/viewer.ts` |
| Contact form (EmailJS) | `src/scripts/contact.ts` |

- Don't commit passwords or private keys. The EmailJS IDs in `contact.ts` are meant to be public.
- Don't change the EmailJS IDs or form field names (`name`, `email`, `message`): the email template relies on them.
- Keep dependencies few. Don't invent reviews, credentials or project details.

## Run it

Needs Node 24 (`nvm use`).

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # checks photos, then builds to dist/
```
