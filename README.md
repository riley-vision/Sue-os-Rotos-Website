# Sueños Rotos website

The website for the short film *Sueños Rotos*: part press kit, part fundraiser for the 2027 premiere.
English is at `/` and Spanish is at `/es/`. It is plain HTML, CSS and JavaScript, so there is nothing to install.

## Everyday updates: `config.js`

Open `config.js`, change the values between the quotes, save, and push.

| Setting | What it does |
|---|---|
| `donateUrl` | Your donation page. Until it is filled in, the site says "Donations open soon". |
| `platformName` | Tells donors where they will finish, for example "Seed&Spark". |
| `goal`, `raised` | Fills the paleta. Update `raised` by hand as donations come in. |
| `uses` | The painted price list of what the money covers. |
| `pressEmail`, `instagram` | Shown in the footer and press kit. |

Anything left empty stays hidden.

## Changing words

English text is in `index.html` and Spanish text is in `es/index.html`. Change both.

## Adding press files

Put the file in `press/`, then copy one of the press kit lines in both pages. There is a commented example for film stills.
`press/SuenosRotos_Poster.jpg` is 1350 × 2000 pixels. Replace it with the print-size poster, using the same name.

## Putting it online

1. Push to GitHub and merge into `main`.
2. In the repository, go to **Settings → Pages**, choose **Deploy from a branch**, then `main` and `/ (root)`.
3. Once you have the address, add it in front of the preview image in both pages, or links shared on social media may not show a picture:
   `<meta property="og:image" content="https://YOUR-ADDRESS/images/share-en.jpg">` (and `share-es.jpg` in `es/index.html`).
