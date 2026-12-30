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

## Hosting

The site is live at https://suenosrotos.com through GitHub Pages. Every push to `main` updates it, usually within a few minutes.

- Keep the `CNAME` file. It connects the domain to this repository.
- If the domain ever changes, replace `https://suenosrotos.com` near the top of both pages.
