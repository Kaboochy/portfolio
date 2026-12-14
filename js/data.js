//everything the pages share: links and the games list

window.LINKS = {
  github:   "https://github.com/Kaboochy",
  linkedin: "https://www.linkedin.com/in/kaboochy",
  itch:     "https://kaboochy.itch.io/",
  email:    "victorbdesouza@outlook.com",
  resume:   "https://drive.google.com/file/d/1ouCgUyzfoaYfM0Jdg_gNesFHnkVOb_KZ/view?usp=sharing",
};

//media: path from the site root, or empty for a placeholder
//links: real links; soon: greyed-out "coming soon" labels
window.GAMES = [
  {
    slug: "forlorn",
    title: "Forlorn",
    hook: "A 2D soulslike metroidvania. Read every enemy, time every roll, and learn each boss until you beat it.",
    role: "Lead Developer",
    team: "Studio Resolve",
    engine: "Unity / C#",
    year: "2025 – now",
    status: "In development",
    tint: "rose",
    featured: true,
    media: "assets/forlorn-abomination.png",
    links: [],
    soon: ["Steam page coming soon"],
  },
  {
    slug: "project-kaos",
    title: "Project Kaos",
    hook: "A 3D action RPG built entirely in-house by a student team, from the story to the models to the motion capture.",
    role: "Creative Director",
    team: "Team of 10–20",
    engine: "Unreal Engine 5",
    year: "2022 – 2023",
    status: "Competition project",
    tint: "blue",
    featured: true,
    media: "assets/projectKaosScreenshot.png",
    links: [{ label: "Project site", href: "https://sites.google.com/view/projectkaos/home" }],
    soon: [],
  },
  {
    slug: "zenog",
    title: "Zenog",
    hook: "A 2D action game written from scratch in XNA. No engine, just C# and a story I couldn't stop thinking about.",
    role: "Creator",
    team: "Almost solo",
    engine: "XNA / C#",
    year: "2022",
    status: "Being rebuilt in Unity",
    tint: "green",
    featured: false,
    media: "assets/zenog-run.jpg",
    links: [
      { label: "Trailer", href: "https://www.youtube.com/watch?v=onYZIVCZa5M" },
      { label: "GitHub repo", href: "https://github.com/Kaboochy/SchoolZenog" },
    ],
    soon: [],
  },
  {
    slug: "figure-8",
    title: "Figure 8",
    hook: "Two climbers, one rope, one frozen wall. Get both of you to the summit before the cold does.",
    role: "Solo Developer",
    team: "Solo",
    engine: "GameMaker",
    year: "2026",
    status: "Playable on itch.io",
    tint: "gold",
    featured: false,
    media: "assets/figure8-climb.png",
    pixelArt: true, //small screenshot, scale with crisp pixels
    links: [{ label: "itch.io", href: "https://kaboochy.itch.io/" }],
    soon: [],
  },
];

//other projects: same card shape as games, page lives in projects/
window.PROJECTS = [
  {
    slug: "art-gallery",
    title: "UTD Art Gallery",
    hook: "My CS capstone: a full-stack art gallery with accounts, admin tools, live search, and automated tests.",
    kicker: "PHP · MariaDB · JavaScript · 2026",
    tags: ["CS capstone", "Team of 4", "Full-stack web"],
    tint: "blue",
    media: "",
  },
];
