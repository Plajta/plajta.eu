// Projects shown on /projects and in the home page terminal, in display order.
//
// tagline: a few words for the project table on the home page. At most 24
//        characters, or the table no longer fits a 1024px wide screen and
//        has to be scrolled sideways there.
// link:  a page of this site (e.g. "/plajtime"), an external URL (e.g. the
//        GitHub repository), or null for a project that is coming soon: its
//        card is gray and can't be clicked.
// image: background photo. Every card gets the same shade over its photo, so
//        any picture works; landscape, at least 1000px wide, is best. A list
//        of photos (two work best) shows them side by side, each in its own
//        panel; then portrait or square photos crop best.
// imagePosition (optional): which part of the photo the card shows when it
//        crops it, as CSS object-position: "50% 8%" keeps the upper part of
//        a portrait photo. Default: the middle. A list for a list of photos.
// award (optional): a placement stamp, same format as in hackathons.js, with
//        the hackathon as the note.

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
      "Open-source, customizable soundboard built as assistive tech, and fun for anyone who loves buttons.",
    image: ["/projects/sisyphus-case.webp", "/projects/sisyphus-board.webp"],
    link: "https://github.com/Plajta/sisyphus",
    award: { place: 1, note: "Aimtec Hackathon 2025" },
  },
  {
    name: "Plajstik",
    tagline: "One-handed joystick",
    description:
      "One-handed joystick for people with disabilities, 3D-printed and designed to be easy to control.",
    image: "/projects/plajstik.webp",
    imagePosition: "50% 8%",
    link: "https://github.com/Plajta/plajstik",
    award: { place: 3, note: "Aimtec Hackathon 2024" },
  },
  {
    name: "Flyfar",
    tagline: "Our next project",
    description: "Our next project is already on the workbench. Stay tuned.",
    // a render on black, padded with black below so every card size shows
    // the whole drone above the text
    image: "/projects/flyfar.webp",
    imagePosition: "50% 0%",
    link: null,
  },
];
