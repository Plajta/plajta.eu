// Team members shown on /team, in display order.
//
// photo: a square portrait in public/team/, at least 400px. The current ones
//        are cropped to match: eyes 40% from the top, and eyes to chin about
//        a quarter of the height, so every face has the same size.

export const team = [
  {
    name: "Dan Pojhan",
    role: "AI/ML researcher & software developer",
    bio: "Cybernetics and Robotics student interested in AI/ML and aviation, with experience in AI research. Internships at UTIA CAS, FTS CTU and MRS FEE CTU. ISEF 2026 finalist.",
    photo: "/team/dan-pojhan.webp",
  },
  {
    name: "Jan Ocelík",
    role: "Software & hardware developer",
    bio: "UWB FAS student interested in AI/ML research, with experience in SLAM and other navigation software. One of the main organizers of the Campo Lampone camp at UWB FAS, and currently a member of the UWB Formula eRacing team.",
    photo: "/team/jan-ocelik.webp",
  },
  {
    name: "Václav Straka",
    role: "Hardware & embedded systems developer",
    bio: "Cybernetics student at UWB FAS who builds firmware and hardware for embedded systems. The mastermind behind PlajTime, Plajstik and Sisyphus. TISF 2027 finalist.",
    photo: "/team/vaclav-straka.webp",
  },
  {
    name: "Andrii Salivon",
    role: "Hardware, embedded systems & CAD",
    bio: "High school student who does CAD design, hardware and software, with a keen interest in embedded systems. A crazy guy who can ship a full product in 24 hours or less ;) BYSCC 2027 finalist.",
    photo: "/team/andrii-salivon.webp",
  },
  {
    name: "Viktor Suchý",
    role: "Full-stack web & software developer",
    bio: "Student of Computer Programming – Specific Applications at FIS VŠE, and a full-stack web developer and software engineer.",
    photo: "/team/viktor-suchy.webp",
  },
];

// Listed by name only, below the cards. An entry is a name, or
// { name, affiliation } to show where the person is from after the name.
export const otherMembers = ["František Slepička", "Hlib Arseniuk", "Ivan Holovko", "Aleš Franče"];
export const collaborators = [{ name: "Jirka Dobrý", affiliation: "AIMTEC a.s." }];
