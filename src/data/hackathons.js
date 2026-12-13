// Hackathon entries shown on /hackathons, newest first. The page groups them
// by year, keeping this order inside each year.
//
// year:   the year the hackathon took place; it is shown as the group heading,
//         so leave it out of the event name.
// awards: [] for no placement, otherwise any of
//   { place: 1 | 2 | 3 | 4, note?: "audience vote" }
//   { overall: true }  - winner of the whole hackathon
// link:   project URL (GitHub or a website), or null if not available yet. A
//         project split across several GitHub repositories gives a list of
//         { label, url } instead, shown as one pill: "App | Firmware | ...".
// projectNote (optional): short remark shown next to the project name.
// images: carousel photos as { src, alt }. The carousel shows them at 16:9, so
//         crop them to 16:9 and put them in public/hackathons/ as WebP. With
//         no photos at all, leave the list empty: the card then has no
//         carousel.
//
// The stats at the top of the page are computed from this list.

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
        src: "/hackathons/hackkosice-2026-upjs-award.webp",
        alt: "Our team receiving the UPJŠ challenge award on stage",
      },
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
    ],
  },
  {
    year: 2026,
    event: "Aimtec Hackathon",
    project: "Prometheus",
    awards: [],
    link: [
      { label: "App", url: "https://github.com/Plajta/prometheus-app" },
      { label: "Firmware", url: "https://github.com/Plajta/prometheus-fw" },
      { label: "Server", url: "https://github.com/Plajta/prometheus-server" },
    ],
    description:
      "The Aimtec Hackathon gives teams 40 hours, mentors and a choice of challenges, and it's not just about code: hardware, graphic design and UX count too. We picked the challenge of helping people who take many pills a day never miss one. Our answer was Prometheus, a connected pill container, with firmware for the device, a companion app and a server.",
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
    year: 2026,
    event: "Mobility Hackathon",
    project: "DUMBASS",
    awards: [],
    link: "https://github.com/Plajta/DUMBASS",
    description:
      "When the power goes, the mobile network usually goes with it, and a warning can't reach anyone. DUMBASS (Drones Utilizing Mobile Base And Signal Sharing) keeps people reachable anyway: phones form a Bluetooth Low Energy mesh, and drones carrying a mobile base carry the messages further, so an alert still reaches everyone in the affected area. We split the work in two: path planning that makes the drones cover as much ground as possible, and a mobile app that sends and receives the messages over BLE.",
    images: [
      {
        src: "/hackathons/mobility-2026-poster.webp",
        alt: 'Mobility Hackathon 2026 poster: "Digital Breakdown", 13–14 February 2026, prize pool 2000 EUR',
      },
      {
        src: "/hackathons/mobility-2026-opening.webp",
        alt: 'Participants in the hall, with "Mobility Hackathon – Digital Breakdown" on the screen',
      },
      {
        src: "/hackathons/mobility-2026-talk.webp",
        alt: 'A talk with the slide "Autonomous assistance for evacuation to shelters", the audience on chairs and beanbags',
      },
    ],
  },
  {
    year: 2025,
    event: "Aimtec Hackathon",
    project: "Sisyphus",
    projectNote: "original hackathon version",
    awards: [{ place: 1 }],
    link: "https://github.com/Plajta/sisyphus",
    description:
      "Sisyphus started life at this hackathon as a communicator for autistic children who can't get the words out when they need them. It is a physical device: a 3x3 grid of buttons, each bound to a word or a phrase, plus a colour sensor that reads printed tags, so a different sheet of labels gives the child a different set of sounds. A web admin sets those labels up. The prototype we showed at the hackathon lives on in sisyphus-legacy; the project has since grown into the open-source soundboard it is today.",
    images: [
      {
        src: "/hackathons/aimtec-2025-first-place.webp",
        alt: "Our team on stage with their prizes, under the slide announcing Sisyphus as the winner",
      },
      {
        src: "/hackathons/aimtec-2025-hall.webp",
        alt: "The hall seen from the balcony, with five portraits on the big screen",
      },
      {
        src: "/hackathons/aimtec-2025-building.webp",
        alt: "One of our team assembling the prototype at the table",
      },
      {
        src: "/hackathons/aimtec-2025-mentor.webp",
        alt: "A mentor talking through the project with one of our team",
      },
      {
        src: "/hackathons/aimtec-2025-stage.webp",
        alt: "Our team on stage, one of them speaking into the microphone",
      },
      {
        src: "/hackathons/aimtec-2025-prototype.webp",
        alt: "Showing the Sisyphus prototype, a grid of nine buttons, on stage",
      },
      {
        src: "/hackathons/aimtec-2025-pitch.webp",
        alt: "Our team presenting Sisyphus to the audience",
      },
    ],
  },
  {
    year: 2025,
    event: "Mobility Hackathon",
    project: "Dranyk",
    awards: [{ place: 1 }],
    link: "https://github.com/Plajta/Dranyk",
    description:
      "Dranyk is a drone system for moving blood between hospitals in Pilsen, so that a sample no longer has to sit in traffic. We built the software behind it and designed how it would look: a layered map of the city (buildings, sidewalks, roads, railway lines and stations, bridges, platforms, waterways), from which we pulled out the rail-line and river corridors the drones fly along, clustered the train routes and kept the drones out of the sky above station platforms.",
    images: [
      {
        src: "/hackathons/mobility-2025-first-place.webp",
        alt: "Our team holding their first-place diplomas",
      },
      {
        src: "/hackathons/mobility-2025-group.webp",
        alt: "All the participants in a group photo with their hands up, our team in front with the diplomas",
      },
      {
        src: "/hackathons/mobility-2025-coding.webp",
        alt: "Our team at work around a table of laptops",
      },
    ],
  },
  {
    year: 2024,
    event: "Aimtec Hackathon",
    project: "Plajstik",
    awards: [{ place: 3 }],
    link: "https://github.com/Plajta/plajstik",
    description:
      "A mouse and a keyboard assume you have two hands. Plajstik is a joystick for people who don't, built so that movement, clicks and modifiers are all reachable with one. Everything about it is 3D-printed, from the gimbal housing and the stick base to the buttons and the D-pad, and a desktop configurator writes a JSON keymap to the stick over a serial port, so the whole control scheme can be remapped to whatever a person can manage.",
    images: [
      {
        src: "/hackathons/aimtec-2024-group.webp",
        alt: "Aimtec Hackathon 2024 participants cheering in a group photo, seen from above",
      },
      {
        src: "/hackathons/aimtec-2024-hall.webp",
        alt: "Teams working at their laptops in the hackathon hall",
      },
    ],
  },
  {
    year: 2024,
    event: "HackujStat ver. 5.0",
    project: "PPP",
    awards: [],
    link: "https://github.com/Plajta/PlzenskyPoharPravdy",
    description:
      "HackujStat ver. 5.0, a hackathon from NKÚ (the Czech Supreme Audit Office), asks teams to do something with Czech open data. PPP, the Plzeň Cup of Truth, does it with a dark sense of humour. We pooled a stack of datasets from the Czech Statistical Office and the national open data catalogue: the 2021 census, population movement, the number of schools, even the count of cattle and pigs. You pick any town on a map and the app works out what a nuclear strike on it would do to those numbers, or simply generates absurd facts about wherever you happen to be.",
    images: [
      {
        src: "/hackathons/nku-2024-interview.webp",
        alt: "One of our team being interviewed in the hackathon hall",
      },
      {
        src: "/hackathons/nku-2024-coding.webp",
        alt: "Our team coding around a table covered in laptops and pizza boxes",
      },
      {
        src: "/hackathons/nku-2024-flipchart.webp",
        alt: "Our team brainstorming around a flip chart",
      },
      {
        src: "/hackathons/nku-2024-laptop.webp",
        alt: "Two of our team looking at a laptop",
      },
      {
        src: "/hackathons/nku-2024-hall.webp",
        alt: "Participants applauding at their tables in the hackathon hall",
      },
      {
        src: "/hackathons/nku-2024-datasets.webp",
        alt: 'A talk with the slide "Datové sady" (datasets) on both screens, the teams listening at their tables',
      },
    ],
  },
  {
    year: 2023,
    event: "CO-Hackathon",
    project: "MedHelper",
    awards: [],
    link: "https://github.com/Plajta/MedHelper",
    description:
      "MedHelper gives patients and their medical staff one place to talk. A patient scans a QR code, opens the app in the browser and messages the doctor or the nurse on shift, instead of waiting for someone to walk past the room. On the other side there is an admin view of the wards, the patients on them and the staff signed in. The backend, the QR login and both front ends were written at the CO-Hackathon at SPŠE in Pilsen.",
    images: [
      {
        src: "/hackathons/co-2023-flipchart.webp",
        alt: 'Drawing a diagram of a backend and a user on a flip chart headed "Osobní karta" (personal card)',
      },
      {
        src: "/hackathons/co-2023-group.webp",
        alt: "CO-Hackathon 2023 participants in a group photo, a few in front holding certificates",
      },
    ],
  },
  {
    year: 2023,
    event: "ML/AI Hackathon",
    project: "Cleavage and Ductile Fracture Detector",
    awards: [{ place: 1 }],
    link: "https://github.com/Plajta/DetektorLomu",
    description:
      "A cleavage fracture and a ductile one look alike until you know what to look for. We trained a model to tell them apart: after an SVM and two kinds of k-NN, a convolutional network won with 85% accuracy, helped along by data augmentation and early stopping. The repo keeps the dataset and the models, and a desktop app that runs the classifier on a new picture of a fracture and plots the result next to it.",
    images: [
      {
        src: "/hackathons/aiml-2023-first-place.webp",
        alt: "Our team of five outside ČVUT in Děčín, holding the first-place cheque for 8,000 CZK",
      },
      {
        src: "/hackathons/aiml-2023-group.webp",
        alt: "The participants in a group photo, the top three teams holding their cheques, ours on the right with first place",
      },
    ],
  },
  {
    year: 2023,
    event: "Leuze Hackathon",
    project: "RobotControl",
    awards: [],
    link: "https://github.com/Plajta/RobotControl",
    description:
      "RobotControl, our entry for the Leuze Hackathon at the industrial sensor maker Leuze, is a control station that lives in a browser: the robot takes ArUco markers as its reference points, its camera picks them out of the picture and builds a map of the interesting ones, and all of it is streamed over a socket to a dashboard. The operator marks up that map, and the instructions travel back to the robot.",
    images: [
      {
        src: "/hackathons/leuze-2023-flipchart.webp",
        alt: "Writing the plan on a flip chart: first the robot, then the web",
      },
      {
        src: "/hackathons/leuze-2023-coding.webp",
        alt: "Coding on a laptop, with more code open on a tablet beside it",
      },
    ],
  },
  {
    year: 2023,
    event: "CZ+CH Hackathon",
    project: "Rhaetian Railway Rework",
    awards: [{ place: 4 }],
    link: "https://github.com/Plajta/RhaetianRailwayRework",
    description:
      "The CZ+CH Hackathon, organised by SIT Port, gave teams a Czech-Swiss task. Ours was the website of the Rhaetian Railway, the Alpine narrow-gauge network, and the goal was to make it usable for tourists: the translation fell back to English at random, the pages bounced visitors through a dozen subdomains, and the styling changed from page to page. We proposed a redesign in Figma, cut the number of pages down, added seat reservation and a mobile version, and built a clickable route diagram with a station map to go with it.",
    // No photos of this hackathon exist, so the carousel shows our work
    // instead: screenshots from the repo's docs/imgs.
    images: [
      {
        src: "/hackathons/czch-2023-main.webp",
        alt: "Our redesign of the Rhaetian Railway main page: ticket search next to a metro-style diagram of the network",
      },
      {
        src: "/hackathons/czch-2023-map.webp",
        alt: "The same page with the map view, every station marked on the map",
      },
      {
        src: "/hackathons/czch-2023-experiences.webp",
        alt: "The travel experiences page, with the railway's special offers in one place",
      },
      {
        src: "/hackathons/czch-2023-shop.webp",
        alt: "The voucher and souvenir shop",
      },
      {
        src: "/hackathons/czch-2023-app.webp",
        alt: "Three screens of our app: searching for tickets, picking a train and the ticket's QR code",
      },
    ],
  },
  {
    year: 2023,
    event: "Aimtec Hackathon",
    project: "DomaNav",
    awards: [],
    link: "https://github.com/Plajta/DomaNav",
    description:
      "DomaNav is a home assistant for people whose sense of orientation has gone, the kind of person who can get lost in their own flat. Modules built on ESP32, ESP8266 and micro:bit watch the Wi-Fi access points around the home, work out which room the person is standing in and where they want to go, and the assistant speaks the way there. Python and ANSI C on hardware that was mostly old laptops we had lying around, and very much a proof of concept rather than a product.",
    images: [
      {
        src: "/hackathons/aimtec-2023-stage.webp",
        alt: "Our team presenting DomaNav on stage, with a dev board and an old laptop on the screen behind them",
      },
      {
        src: "/hackathons/aimtec-2023-hall.webp",
        alt: "Teams at work in the hackathon hall, seen from the balcony",
      },
    ],
  },
  {
    year: 2022,
    event: "CO-Hackathon",
    project: "QRFronta",
    awards: [],
    link: "https://github.com/Plajta/QRFronta",
    description:
      "QRFronta turns a waiting room into a queue you can leave. You scan a QR code with your phone, join the queue and see your place in it and roughly when your turn will come, so you can sit anywhere you like or step out for a coffee. The staff side is a web admin where they call the next person and open and close queues, with a Redis-backed server pushing updates to every phone over WebSockets. Written at the December CO-Hackathon at SPŠE in Pilsen.",
    images: [], // no photos of this one exist
  },
  {
    year: 2022,
    event: "G+SOŠ Hackathon",
    project: "Dronogeddon",
    awards: [{ place: 1 }],
    link: "https://github.com/Plajta/Dronogeddon",
    description:
      "Dronogeddon is a home security system that patrols on its own: a DJI Tello flies a route through the flat, and whenever its camera finds a face, a picture of it lands in the owner's inbox. Face detection runs on PyTorch, the flight path is planned with A*, and a desktop app built on CustomTkinter is the control panel. The project didn't stop at the hackathon either: it has since been developed further under the patronage of EUROSOFTWARE.",
    images: [], // no photos of this one exist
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
    description:
      "Software for training fakirs, built on the idea that you should be able to run a whole computer with a flute. The audio part listens through the microphone and follows the pitch with a fast Fourier transform, while the video part watches the player's wrist with MediaPipe and reads a sharp flick of it as a click. Together they turn a melody into a mouse and a keyboard, which is about as awkward to use as it sounds, and that is the point.",
    images: [
      {
        src: "/hackathons/aimtec-2022-recorder.webp",
        alt: "One of our team playing a recorder while another watches, smiling, next to a flip chart of tasks, most of them crossed off",
      },
      {
        src: "/hackathons/aimtec-2022-group.webp",
        alt: "Aimtec Hackathon 2022 participants cheering in a group photo, seen from above",
      },
      {
        src: "/hackathons/aimtec-2022-talk.webp",
        alt: "Participants in rows of chairs listening to a talk, seen from the balcony, the slide saying where to sleep, eat and shower",
      },
    ],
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
