// Articles others have written about us, newest first. The home page terminal
// lists them.
//
// outlet:  the publication, as readers know it.
// date:    when the article came out, as "YYYY-MM-DD". The home page shows
//          only the month and the year.
// about:   what the article covers, in a few words.
// title:   the headline as published, which is the text of the link.
// lang:    the article's language (e.g. "cs"), so that screen readers read the
//          headline in that language.
// url:     the article.
// project (optional): the project the article is about, by its name in
//          projects.js and hackathons.js. The project's cards there then link
//          to the article too.

export const press = [
  {
    outlet: "Novinky.cz",
    date: "2026-04-26",
    about: "Sisyphus, the communicator we built for autistic children",
    title:
      "Výzva pro studenty: Vyrobte něco, co pomůže lidem s handicapem. Máte na to dva dny",
    lang: "cs",
    url: "https://www.novinky.cz/clanek/internet-a-pc-vyzva-pro-studenty-vyrobte-neco-co-pomuze-lidem-s-handicapem-mate-na-to-dva-dny-40575118",
    project: "Sisyphus",
  },
  {
    outlet: "Plzeň 3 district",
    // The page gives only the date it was last updated.
    date: "2025-02-06",
    about: "Flyfar, the modular drone we're building",
    title: "Běžný dron jim nestačil, proto vyvíjejí vlastní, modulární",
    lang: "cs",
    url: "https://umo3.plzen.eu/zivot-v-obvodu/aktualne-z-obvodu/bezny-dron-jim-nestacil-proto-vyvijeji-vlastni-modularni/",
    project: "Flyfar",
  },
];

// The articles about a project, e.g. pressAbout("Sisyphus").
export const pressAbout = (project) =>
  press.filter((article) => article.project === project);
