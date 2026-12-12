# [mattellison.dev](https://mattellison.dev)

Matt Ellison’s resume and projects, built with React, Vite and CSS.

## Development

Run `npm ci` and `npm run dev`. Check changes with `npm run lint` and
`npm run build`. Use `npm run preview` to serve the production build.

## Updating the resume

Edit the website summary in `src/App.jsx`. The print layout in `src/print.css`
applies when a visitor prints the page.

The download is Matt’s full two-page resume. Edit `resume/index.html` and
`resume/resume.css` separately from the website summary. After `npm ci`,
open `resume/index.html` directly in Chrome and save it as a PDF using US Letter,
default scale and margins, and no browser headers or footers. Check both pages
and the contact links before replacing `public/Matt-Ellison-Resume.pdf`.

## Artwork and licenses

- Luis Zuno (Ansimuz) created [Mountain Dusk](https://ansimuz.itch.io/mountain-dusk-parallax-background).
  The artist lists the work as [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)
  and marks it as made without generative AI. The original PNG layers from
  Super Mountain Dusk Files, versions A and B, are in `src/assets/dusk` and
  `src/assets/sunset`. CSS positions and scrolls them separately.
- [Pixelarticons](https://github.com/halfmage/pixelarticons) by Gerrit Halfmann
  supplies the pixel icons and coffee favicon under the [MIT license](public/pixelarticons-license.txt).
- [Jersey 10](public/jersey-10-license.txt) and [DM Sans](public/dm-sans-license.txt)
  are self-hosted through Fontsource under the SIL Open Font License.
- The GitHub and LinkedIn marks link to Matt’s profiles and come from
  [Font Awesome Free](https://fontawesome.com/license/free) via React Icons.
