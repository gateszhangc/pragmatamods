export const siteName = "Pragmata Mods";
export const siteUrl = "https://pragmatamods.lol/";
export const siteDescription =
  "Pragmata Mods is an unofficial editorial resource covering mod ideas, install workflows, compatibility notes, and safe PC tweaking habits for players tracking the game.";

export const navLinks = [
  { href: "/", label: "Overview" },
  { href: "/best-pragmata-mods/", label: "Best Mods" },
  { href: "/how-to-install-pragmata-mods/", label: "Install Guide" },
  { href: "/pragmata-mods-faq/", label: "FAQ" }
];

export const heroSignals = [
  {
    label: "Tracking",
    value: "UI, camera, accessibility, performance, ReShade"
  },
  {
    label: "Positioning",
    value: "Unofficial editorial guide for players and tinkerers"
  },
  {
    label: "Workflow",
    value: "Research first, install carefully, test one change at a time"
  }
];

export const homeCards = [
  {
    href: "/best-pragmata-mods/",
    eyebrow: "Watch List",
    title: "Best Pragmata Mods to Watch First",
    description:
      "A ranked editorial shortlist of the mod categories most players will want first, from UI cleanup to photo mode polish."
  },
  {
    href: "/how-to-install-pragmata-mods/",
    eyebrow: "Safe Workflow",
    title: "How to Install Pragmata Mods",
    description:
      "A practical installation routine for PC players who want backups, compatibility checks, and a low-risk testing loop."
  },
  {
    href: "/pragmata-mods-faq/",
    eyebrow: "Reference",
    title: "Pragmata Mods FAQ",
    description:
      "Quick answers about compatibility, online safety, unofficial tools, and how to evaluate new community releases."
  }
];

export const featureNotes = [
  "Pragmata mods usually start with readability, control feel, and camera comfort before deeper total-conversion work appears.",
  "This site does not host game files or executables. It exists to organize editorial guidance, vocabulary, and safe modding habits.",
  "Internal pages are built to capture the three core searches behind the keyword: what mods matter, how to install them, and what risks to check."
];

export const modCategories = [
  {
    title: "FOV and Camera Tweaks",
    summary:
      "Usually the first thing players seek on PC because default framing, motion, and camera distance can change comfort dramatically.",
    indicators: [
      "Look for version-specific compatibility notes",
      "Check whether the tweak touches cutscene cameras or gameplay only",
      "Keep a backup of the original config before editing values"
    ]
  },
  {
    title: "HUD Cleanup and Accessibility Packs",
    summary:
      "Strong early candidates for Pragmata mods because UI noise, subtitle sizing, and contrast changes can improve moment-to-moment readability.",
    indicators: [
      "Prefer mods with clear before-and-after screenshots",
      "Confirm support for subtitle scale and icon clarity",
      "Avoid packs that overwrite too many unrelated interface files"
    ]
  },
  {
    title: "Performance and Shader Presets",
    summary:
      "Community presets often arrive before complex gameplay mods, especially if players want steadier frame pacing or less aggressive post-processing.",
    indicators: [
      "Read the creator's target hardware and game version",
      "Test one preset at a time so you can isolate regressions",
      "Skip presets that bundle unexplained DLL files"
    ]
  },
  {
    title: "Controller and Input Remaps",
    summary:
      "Input tuning matters in a system-heavy action game. Good mods can improve dead zones, prompt clarity, and alternate layouts.",
    indicators: [
      "Verify whether the remap is in-game, external, or driver-level",
      "Document every changed binding before stacking more tweaks",
      "Expect conflicts with UI prompt replacements"
    ]
  },
  {
    title: "Photo Mode and Visual Filters",
    summary:
      "If Pragmata develops a screenshot community, photo mode packs and ReShade-style looks become one of the highest-interest mod types.",
    indicators: [
      "Check performance cost in bright and dark scenes",
      "Keep original color settings noted for rollback",
      "Use filters that explain tone mapping and sharpening choices"
    ]
  },
  {
    title: "Quality-of-Life Utility Mods",
    summary:
      "Simple conveniences such as menu skips, wider subtitle presets, or clearer markers often deliver more value than ambitious overhaul concepts.",
    indicators: [
      "Prefer narrowly scoped utilities over giant bundles",
      "Check whether the utility changes save behavior",
      "Install after you have a clean baseline profile"
    ]
  }
];

export const installSteps = [
  {
    title: "Record your baseline build",
    body:
      "Note the game version, launcher, and any existing tweaks before installing anything. A baseline makes rollback possible when a new mod behaves badly."
  },
  {
    title: "Back up saves and touched files",
    body:
      "Copy save data, config files, and any folders the mod author says will change. Never start experimenting without a fast way back."
  },
  {
    title: "Read the mod page end to end",
    body:
      "Check prerequisites, supported versions, load order notes, and known conflicts. Most avoidable problems are already described in the release notes."
  },
  {
    title: "Install one mod at a time",
    body:
      "Change a single variable, boot the game, test a short scenario, and only then move to the next tweak. This is the cleanest debugging path."
  },
  {
    title: "Keep a rollback log",
    body:
      "Write down filenames, folders, and settings you changed. A lightweight log prevents guesswork when performance drops or UI breaks."
  },
  {
    title: "Re-test after every patch",
    body:
      "Game updates can invalidate previously safe Pragmata mods. Reconfirm stability after each patch rather than assuming old compatibility still holds."
  }
];

export const faqItems = [
  {
    question: "Are there official Pragmata mods?",
    answer:
      "This site is an unofficial editorial resource. It tracks likely mod categories, community habits, and safe installation practices rather than claiming any official mod program."
  },
  {
    question: "Does this website host Pragmata mod downloads?",
    answer:
      "No. The site is intentionally content-first. It explains what to look for, how to vet tools, and how to install carefully without mirroring executable files."
  },
  {
    question: "Which Pragmata mods will probably matter first on PC?",
    answer:
      "Camera tuning, HUD readability, controller remaps, accessibility presets, and restrained visual filters are usually the highest-value starting points."
  },
  {
    question: "How should I install a new mod safely?",
    answer:
      "Back up saves, read the release notes, install one change at a time, and keep a rollback log. The safest workflow is slow, observable, and reversible."
  },
  {
    question: "Can mods break after a game update?",
    answer:
      "Yes. Any patch can invalidate offsets, file structures, or configuration assumptions. Treat compatibility as version-specific, not permanent."
  },
  {
    question: "Should I use large all-in-one mod packs?",
    answer:
      "Only after you understand what each part changes. Small, clearly documented utilities are easier to trust, test, and remove."
  },
  {
    question: "What is the point of this site right now?",
    answer:
      "It is a search-friendly editorial hub for the keyword `pragmata mods`, built to organize early-interest topics before a community knowledge base becomes messy."
  }
];
