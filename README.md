# Sueños Rotos website

The website for the short film *Sueños Rotos*: a home page with the fundraiser for the 2027 premiere, and a separate press kit.
It is plain HTML, CSS and JavaScript, so there is nothing to install.

| Page | English | Spanish |
|---|---|---|
| Home | `index.html` | `es/index.html` |
| Press kit | `press/index.html` | `es/prensa/index.html` |

## Everyday updates: `config.js`

Open `config.js`, change the values between the quotes, save, and push.

| Setting | What it does |
|---|---|
| `donateUrl` | Your donation page. Until it is filled in, the site says "Donations open soon". |
| `platformName` | The donation platform's name, shown before and after the fundraiser opens. |
| `goal`, `raised` | Before `donateUrl` is filled in, the site shows the goal. After that, they fill the paleta. Update `raised` by hand as donations come in. |
| `uses` | The painted price list of what the money covers. |
| `pressEmail`, `instagram` | Shown in the footer and press kit. |

Anything left empty stays hidden.

## Changing words

Change the English page and its Spanish match (see the table above).
Crew credits and the synopsis appear on both the home page and the press kit, so change them in all four files.
On the home page, the longer list of names sits behind the "More cast & crew" button.

## Adding press files

Put the file in `press/`, then copy one of the download lines in both press kit pages. There is a commented example for film stills.
`press/SuenosRotos_Poster.jpg` is 1350 × 2000 pixels. Replace it with the print-size poster, using the same name.

## Changing the design

Browsers keep a saved copy of `styles.css`, `site.js`, `start.js` and the share pictures. After changing one of them, raise the number after `?v=` on its link in all four pages (for example `styles.css?v=2` becomes `styles.css?v=3`). Otherwise visitors can get a new page with the old design.
Changes to words or `config.js` don't need this.

## Hosting

The site is live at https://suenosrotos.com through GitHub Pages. Every push to `main` updates it, usually within a few minutes.

- Keep the `CNAME` file. It connects the domain to this repository.
- If the domain ever changes, replace `https://suenosrotos.com` near the top of all four pages.
