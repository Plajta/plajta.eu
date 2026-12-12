// Team members shown on /team, in display order.
//
// photo: URL of a portrait, cropped to a square (best square, at least 400px).
//        For photos in the repo, put the files in public/team/ and use
//        e.g. "/team/jan-novak.jpg".
//
// TODO: the names, roles, bios and photos are samples (the photos are
// hot-linked from picsum.photos). Replace them with the real team.

const LOREM =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus.";

const samplePhoto = (id) => `https://picsum.photos/id/${id}/400/400`;

export const team = [
  {
    name: "Jan Novák",
    role: "Hardware & PCB Design",
    bio: LOREM,
    photo: samplePhoto(91),
  },
  {
    name: "Eva Dvořáková",
    role: "Firmware & Embedded",
    bio: LOREM,
    photo: samplePhoto(823),
  },
  {
    name: "Tereza Svobodová",
    role: "Software & AI",
    bio: LOREM,
    photo: samplePhoto(836),
  },
  {
    name: "Petr Černý",
    role: "3D Design & Mechanics",
    bio: LOREM,
    photo: samplePhoto(669),
  },
  {
    name: "Martin Procházka",
    role: "Web & Mobile Apps",
    bio: LOREM,
    photo: samplePhoto(1005),
  },
];
