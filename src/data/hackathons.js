// Hackathon entries shown on /hackathons, newest first. The page groups them
// by year, keeping this order inside each year.
//
// year:   the year the hackathon took place; it is shown as the group heading,
//         so leave it out of the event name.
// awards: [] for no placement, otherwise any of
//   { place: 1 | 2 | 3 | 4, note?: "audience vote" }
//   { overall: true }  - winner of the whole hackathon
// link:   project URL (GitHub or a website), or null if not available yet.
// projectNote (optional): short remark shown next to the project name.
// images: carousel photos as { src, alt }. The carousel shows them at 16:9, so
//         crop them to 16:9 and put them in public/hackathons/ as WebP.
//
// The stats at the top of the page are computed from this list.
//
// TODO: apart from the 2026 entries, the descriptions are lorem ipsum and the
// images are sample photos hot-linked from picsum.photos. Replace both with
// real content before going live.

const LOREM =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus, posuere velit aliquet. Nulla vitae elit libero, a pharetra augue. Cras mattis consectetur purus sit amet fermentum. Donec ullamcorper nulla non metus auctor fringilla.";

const samplePhotos = (project, ids) =>
  ids.map((id, i) => ({
    src: `https://picsum.photos/id/${id}/960/540`,
    alt: `${project} - photo ${i + 1}`,
  }));

export const hackathons = [
  {
    year: 2026,
    event: "HackFJFI",
    project: '"Show Me the Hotspots!"',
    projectNote: "Task 4",
    awards: [],
    link: null,
    description:
      "HackFJFI is the student hackathon of the Faculty of Nuclear Sciences and Physical Engineering at CTU in Prague, and this edition's tasks came from the faculty's Department of Dosimetry and Application of Ionizing Radiation. For Task 4, we built a tool that turns a gamma-spectrometric survey (a GeoTIFF of the H*(10) dose rate plus a CSV with a spectrum at every grid point) into dose-rate isolines, a nuclide verdict and per-nuclide maps. It shows them in a web viewer and serves them through an API that an AR viewer can read. One command runs the whole pipeline from a single config file, and another lets you set up each config used in production.",
    images: [
      {
        src: "/hackathons/hackfjfi-2026-talk.webp",
        alt: "HackFJFI 2026 participants listening to a talk",
      },
      {
        src: "/hackathons/hackfjfi-2026-hall.webp",
        alt: "Teams working at their tables in the hackathon hall",
      },
    ],
  },
  {
    year: 2026,
    event: "Hack Košice",
    project: "Oezys",
    awards: [{ overall: true }, { place: 1, note: "UPJŠ challenge" }],
    link: "https://github.com/Plajta/Oezys",
    description:
      "Hack Košice is Slovakia's largest hackathon: 24 hours and 150+ hackers from across Europe. Our project, Oezys, looks for signs of disease in the fern-like crystals a tear forms as it dries. You load a magnified image of the crystals into the app, and an ensemble of a fine-tuned ResNet18 and a random forest gives the probability of each outcome: healthy, dry eye disease, multiple sclerosis, primary open-angle glaucoma or diabetes.",
    images: [
      {
        src: "/hackathons/hackkosice-2026-coding.webp",
        alt: "Our team coding at their table in the Hack Košice hall",
      },
      {
        src: "/hackathons/hackkosice-2026-team.webp",
        alt: "Our team gathered around a laptop at their table",
      },
      {
        src: "/hackathons/hackkosice-2026-discussion.webp",
        alt: "Two of our team talking with a visitor at their table",
      },
      {
        src: "/hackathons/hackkosice-2026-stage.webp",
        alt: "Our team presenting Oezys on the main stage, with the app on the big screen",
      },
      {
        src: "/hackathons/hackkosice-2026-pitch.webp",
        alt: "One of our team presenting Oezys on stage while two teammates look on",
      },
      {
        src: "/hackathons/hackkosice-2026-main-prize.webp",
        alt: "Our team on stage with certificates and 3D printers after winning the main prize",
      },
      {
        src: "/hackathons/hackkosice-2026-upjs-award.webp",
        alt: "Our team receiving the UPJŠ challenge award on stage",
      },
    ],
  },
  {
    year: 2026,
    event: "Aimtec Hackathon",
    project: "Prometheus",
    awards: [],
    // https://github.com/Plajta/prometheus-fw once the repo is public.
    link: null,
    description:
      "The Aimtec Hackathon gives teams 40 hours, mentors and a choice of challenges, and it's not just about code: hardware, graphic design and UX count too. We picked the challenge of helping people who take many pills a day never miss one. Our answer was Prometheus, a connected pill container, and the firmware that runs it.",
    images: [
      {
        src: "/hackathons/aimtec-2026-group.webp",
        alt: "Aimtec Hackathon 2026 participants cheering in a group photo",
      },
      {
        src: "/hackathons/aimtec-2026-challenges.webp",
        alt: "Participants gathered in front of a slide recapping the challenges",
      },
      {
        src: "/hackathons/aimtec-2026-hall.webp",
        alt: "Teams working at their tables in the hackathon hall, seen from above",
      },
      {
        src: "/hackathons/aimtec-2026-stage.webp",
        alt: "Our team presenting on stage, with photos of 3D-printed parts on the screen",
      },
      {
        src: "/hackathons/aimtec-2026-pitch.webp",
        alt: 'Three of our team presenting next to a flip chart that reads "Plajta lékovka" (Plajta pill box)',
      },
      {
        src: "/hackathons/aimtec-2026-lectern.webp",
        alt: "Our team presenting at the lectern on stage",
      },
    ],
  },
  {
    year: 2025,
    event: "Mobility Hackathon",
    project: "DUMBASS",
    awards: [],
    link: "https://github.com/Plajta/DUMBASS",
    description: LOREM,
    images: samplePhotos("DUMBASS", [11, 28, 62]),
  },
  {
    year: 2025,
    event: "Aimtec Hackathon",
    project: "Sisyphus",
    projectNote: "original hackathon version",
    awards: [{ place: 1 }],
    link: "https://github.com/Plajta/sisyphus",
    description: LOREM,
    images: samplePhotos("Sisyphus", [12, 29, 63]),
  },
  {
    year: 2025,
    event: "Mobility Hackathon",
    project: "Dranyk",
    awards: [{ place: 1 }],
    link: "https://github.com/Plajta/Dranyk",
    description: LOREM,
    images: samplePhotos("Dranyk", [2, 20, 96]),
  },
  {
    year: 2024,
    event: "Aimtec Hackathon",
    project: "Plajstik",
    awards: [{ place: 3 }],
    link: "https://github.com/Plajta/plajstik",
    description: LOREM,
    images: samplePhotos("Plajstik", [3, 42, 9]),
  },
  {
    year: 2024,
    event: "NKÚ Hackathon",
    project: "PPP",
    awards: [],
    link: "https://plajta.vesek.eu/",
    description: LOREM,
    images: samplePhotos("PPP", [4, 8, 26]),
  },
  {
    year: 2023,
    event: "CO-Hackathon",
    project: "MedHelper",
    awards: [],
    link: "https://github.com/Plajta/MedHelper",
    description: LOREM,
    images: samplePhotos("MedHelper", [13, 30, 64]),
  },
  {
    year: 2023,
    event: "AI/ML Hackathon",
    project: "Cleavage and Ductile Fracture Detector",
    awards: [{ place: 1 }],
    link: "https://github.com/Plajta/DetektorLomu",
    description: LOREM,
    images: samplePhotos("Cleavage and Ductile Fracture Detector", [14, 31, 65]),
  },
  {
    year: 2023,
    event: "Leuze Hackathon",
    project: "RobotControl",
    awards: [],
    link: "https://github.com/Plajta/RobotControl",
    description: LOREM,
    images: samplePhotos("RobotControl", [15, 32, 66]),
  },
  {
    year: 2023,
    event: "CZ+CH Hackathon",
    project: "Rhaetian Railway Rework",
    awards: [{ place: 4 }],
    link: "https://github.com/Plajta/RhaetianRailwayRework",
    description: LOREM,
    images: samplePhotos("Rhaetian Railway Rework", [5, 7, 36]),
  },
  {
    year: 2023,
    event: "Aimtec Hackathon",
    project: "DomaNav",
    awards: [],
    link: "https://github.com/Plajta/DomaNav",
    description: LOREM,
    images: samplePhotos("DomaNav", [16, 33, 67]),
  },
  {
    year: 2022,
    event: "CO-Hackathon",
    project: "QRFronta",
    awards: [],
    link: "https://github.com/Plajta/QRFronta",
    description: LOREM,
    images: samplePhotos("QRFronta", [17, 34, 68]),
  },
  {
    year: 2022,
    event: "G+SOŠ Hackathon",
    project: "Dronogeddon",
    awards: [{ place: 1 }],
    link: "https://github.com/Plajta/Dronogeddon",
    description: LOREM,
    images: samplePhotos("Dronogeddon", [18, 35, 69]),
  },
  {
    year: 2022,
    event: "Aimtec Hackathon",
    project: "Trenažer Fakírů",
    awards: [
      { place: 2, note: "jury vote" },
      { place: 1, note: "audience vote" },
    ],
    link: "https://github.com/Plajta/TrenazerFakiru",
    description: LOREM,
    images: samplePhotos("Trenažer Fakírů", [6, 48, 20]),
  },
];

// The stats count every placement on its own: a jury and an audience award
// at the same hackathon both count.
export const isWin = (award) => award.overall || award.place === 1;
export const isPodium = (award) => award.overall || award.place <= 3;
export const countAwards = (hackathons, test) =>
  hackathons.reduce(
    (sum, hackathon) => sum + hackathon.awards.filter(test).length,
    0,
  );
