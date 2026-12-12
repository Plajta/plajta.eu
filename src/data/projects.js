// Projects shown on /projects and in the home page terminal, in display order.
//
// tagline: a few words for the project table on the home page. At most 24
//        characters, or the table no longer fits a 1024px wide screen and
//        has to be scrolled sideways there.
// link:  a page of this site (e.g. "/plajtime"), an external URL (e.g. the
//        GitHub repository), or null for a project that is coming soon: its
//        card is gray and can't be clicked.
// image: background photo. Every card gets the same shade over its photo, so
//        any picture works; landscape, at least 1000px wide, is best.
// award (optional): a placement stamp, same format as in hackathons.js, with
//        the hackathon as the note.
//
// TODO: Plajstik's description and tagline and the picsum.photos images are
// placeholders.

const LOREM =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus.";

const samplePhoto = (id) => `https://picsum.photos/id/${id}/1200/800`;

export const projects = [
  {
    name: "PlajTime",
    tagline: "Open-source smartwatch",
    description:
      "Stylish open-source smartwatch with a beautiful screen, and our most complicated project yet.",
    image: "/projects/plajtime.webp",
    link: "/plajtime",
  },
  {
    name: "Sisyphus",
    tagline: "Accessibility soundboard",
    description:
      "Accessibility soundboard built to order for a local school, could be broadly useful.",
    image: samplePhoto(26),
    link: "https://github.com/Plajta/sisyphus",
    award: { place: 1, note: "Aimtec Hackathon 2025" },
  },
  {
    name: "Plajstik",
    tagline: "Lorem ipsum dolor sit",
    description: LOREM,
    image: samplePhoto(96),
    link: "https://github.com/Plajta/plajstik",
    award: { place: 3, note: "Aimtec Hackathon 2024" },
  },
  {
    name: "Flyfar",
    tagline: "Our next project",
    description: "Our next project is already on the workbench. Stay tuned.",
    image: samplePhoto(29),
    link: null,
  },
];
