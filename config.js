// ─────────────────────────────────────────────────────────────
//  SUEÑOS ROTOS: site settings
//  Edit the values between the quotes, save, and push.
//  Anything left empty ("" or 0) stays hidden on the website.
// ─────────────────────────────────────────────────────────────
window.SITE = {
  // Your donation page. Must start with https://
  // While this is empty, the site says "Donations open soon".
  donateUrl: "",

  // The name donors will recognize, for example "Seed&Spark".
  platformName: "",

  // Fundraiser totals, in dollars. No $ signs or commas.
  // The paleta fills up as "raised" gets closer to "goal".
  goal: 0,
  raised: 0,

  // What the money covers. Remove the // in front of a line to use it.
  // "amount" is optional: leave it at 0 to show the item without a price.
  uses: [
    // { en: "Theater rental", es: "Renta de la sala", amount: 0 },
    // { en: "Festival entry fees", es: "Inscripción a festivales", amount: 0 },
  ],

  // Shown in the footer and press kit.
  pressEmail: "",
  instagram: "", // just the name, without the @
};
