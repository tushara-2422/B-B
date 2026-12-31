# Brick & Block Constructions

The company website, built with Next.js, TypeScript (`.tsx`) and plain CSS.

## Run it

You need Node.js 20.9 or newer.

```
npm install
npm run dev
```

Then open http://localhost:3000. Use `npm run build` to check that everything compiles before you publish.

## Where things are

| To change | Edit |
| --- | --- |
| Phone, email, address, prices, FAQs, reviews, projects | `site.config.ts` |
| The wording of a page | `app/<page>/page.tsx` |
| A section or form | `components/` |
| Colours and layout | `app/style.css`, `app/pages.css` |
| The menu and footer links | `lib/navigation.ts` |

Text marked SAMPLE in `site.config.ts` is a placeholder. Replace it before going live.

## Photos

Next.js resizes each photo for the visitor's screen and sends it as AVIF or WebP, so upload the original JPG.

1. Put the file in `public/images`.
2. Import it in `lib/photos.ts` and add its name to the list.
3. Use that name in `site.config.ts` or on a page.

The opening film on the home page is a set of numbered pictures in `public/frames`. They are already compressed and are sent as they are.
