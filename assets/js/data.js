/* =========================================================
   KHA Research Lab — SITE CONTENT
   Edit this file to update people, news, publications and
   software. No build step needed: save, commit, push.

   Anything in [square brackets] is a placeholder to replace.
   ========================================================= */

window.LAB = {
  name: "Knowledge-driven Healthcare AI Research Lab",
  short: "KHA Research Lab",
  tagline: "Knowledge-driven AI for safer, smarter cancer care.",
  email: "[contact@your-lab-domain.org]",
  location: "Houston, Texas, USA",
  github: "https://github.com/[your-github-org]",
  scholar: "https://scholar.google.com/[your-profile]",
  linkedin: "https://www.linkedin.com/in/[your-profile]",
  x: "",

  // Names to bold in author lists (match how they appear in papers)
  selfNames: ["H. Kha", "Henry Kha"],

  /* ---------------- PEOPLE ---------------- */
  pi: {
    name: "Henry Kha, PhD",
    initials: "HK",
    photo: "", // e.g. "assets/img/people/henry.jpg"
    role: "Founder & Lead",
    affiliation: "Postdoctoral Fellow, The University of Texas MD Anderson Cancer Center",
    bio: [
      "[Write 2–3 sentences about your background: training, PhD topic, and what brought you to healthcare AI.]",
      "[Describe your current postdoctoral work and the vision behind KHA Research Lab: combining structured medical knowledge (ontologies, knowledge graphs, guidelines) with modern machine learning and large language models to build clinical AI that is accurate, explainable and trustworthy.]"
    ],
    links: [
      { label: "Google Scholar", url: "https://scholar.google.com/[your-profile]" },
      { label: "CV (PDF)", url: "[assets/cv.pdf]" },
      { label: "GitHub", url: "https://github.com/[your-username]" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/[your-profile]" }
    ]
  },

  // Current members. Add as many as needed.
  members: [
    { name: "[Member Name]", initials: "MN", role: "PhD Student", photo: "",
      bio: "[Research interests, e.g. clinical NLP and knowledge graphs.]", links: [{ label: "Website", url: "#" }] },
    { name: "[Member Name]", initials: "MN", role: "Research Intern", photo: "",
      bio: "[Research interests, e.g. multimodal oncology imaging.]", links: [] },
    { name: "[Member Name]", initials: "MN", role: "Visiting Researcher", photo: "",
      bio: "[Research interests, e.g. LLM evaluation in medicine.]", links: [] }
  ],

  collaborators: [
    { name: "[Collaborator Name]", detail: "[Department, Institution]" },
    { name: "[Collaborator Name]", detail: "[Department, Institution]" }
  ],

  alumni: [
    // { name: "Name", detail: "Intern 2025 → PhD student at X" }
  ],

  /* ---------------- NEWS ---------------- */
  // Newest first. "cat" is optional: Paper, Award, Talk, Team, Grant, Lab
  news: [
    { date: "2026-12", cat: "Lab", text: "<strong>KHA Research Lab website is live!</strong> Welcome to the Knowledge-driven Healthcare AI Research Lab." },
    { date: "2026-11", cat: "Paper", text: "[Example] Our paper on <strong>[title]</strong> was accepted at <strong>[venue]</strong>." },
    { date: "2026-10", cat: "Talk", text: "[Example] Invited talk on knowledge-grounded LLMs for oncology at <strong>[event]</strong>." },
    { date: "2026-09", cat: "Team", text: "[Example] Welcome <strong>[new member]</strong>, who joins as a research intern." }
  ],

  /* ---------------- PUBLICATIONS ---------------- */
  // tags should match the topic filter names below
  topics: ["Knowledge Graphs", "LLMs", "Multimodal", "Trustworthy AI", "Clinical Translation"],
  publications: [
    { year: 2026, featured: true,
      title: "[Paper title: knowledge-grounded large language models for oncology decision support]",
      authors: "H. Kha, [Co-author], [Co-author]",
      venue: "[Journal / Conference], 2026",
      tags: ["LLMs", "Knowledge Graphs"],
      links: { paper: "#", code: "#" } },
    { year: 2026,
      title: "[Paper title]",
      authors: "[Co-author], H. Kha, [Co-author]",
      venue: "[Journal / Conference], 2026",
      tags: ["Multimodal"],
      links: { paper: "#" } },
    { year: 2025, featured: true,
      title: "[Paper title: an oncology knowledge graph integrating guidelines, EHR and genomics]",
      authors: "H. Kha, [Co-author]",
      venue: "[Journal / Conference], 2025",
      tags: ["Knowledge Graphs", "Clinical Translation"],
      links: { paper: "#", code: "#", data: "#" } },
    { year: 2025,
      title: "[Paper title]",
      authors: "[Co-author], H. Kha",
      venue: "[Journal / Conference], 2025",
      tags: ["Trustworthy AI"],
      links: { paper: "#" } },
    { year: 2024, featured: true,
      title: "[Paper title]",
      authors: "H. Kha, [Co-author], [Co-author]",
      venue: "[Journal / Conference], 2024",
      tags: ["Multimodal", "Trustworthy AI"],
      links: { paper: "#" } }
  ],

  /* ---------------- SOFTWARE & DATA ---------------- */
  software: [
    { kind: "Software", name: "[tool-name]", desc: "[One-line description, e.g. a toolkit for building oncology knowledge graphs from clinical guidelines.]",
      tags: ["Python", "Knowledge Graphs"], url: "#" },
    { kind: "Benchmark", name: "[benchmark-name]", desc: "[One-line description, e.g. a benchmark evaluating factuality of LLM answers to cancer-care questions.]",
      tags: ["LLMs", "Evaluation"], url: "#" },
    { kind: "Model", name: "[model-name]", desc: "[One-line description, e.g. pretrained weights for a multimodal pathology + EHR model.]",
      tags: ["PyTorch", "Multimodal"], url: "#" }
  ]
};
