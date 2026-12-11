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
//
// The stats at the top of the page are computed from this list.
//
// TODO: the descriptions are lorem ipsum and the images are sample photos
// hot-linked from picsum.photos. Replace both with real content before going live.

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
    project: '"Show me the Hotspots!" Challenge',
    awards: [],
    link: null,
    description: LOREM,
    images: samplePhotos("Show me the Hotspots!", [0, 26, 60]),
  },
  {
    year: 2026,
    event: "HackKosice",
    project: "Oezys",
    awards: [{ overall: true }, { place: 1, note: "UJPŠ challenge" }],
    link: "https://github.com/Plajta/Oezys",
    description: LOREM,
    images: samplePhotos("Oezys", [1, 36, 48]),
  },
  {
    year: 2026,
    event: "Aimtec Hackathon",
    project: "Prometheus",
    awards: [],
    link: "https://github.com/Plajta/prometheus-fw",
    description: LOREM,
    images: samplePhotos("Prometheus", [10, 27, 61]),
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
