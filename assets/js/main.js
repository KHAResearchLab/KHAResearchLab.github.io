/* KHA Research Lab — shared layout + renderers. Content lives in data.js. */
(function () {
  const L = window.LAB;
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  const NAV = [
    ["index.html", "Home"],
    ["research.html", "Research"],
    ["people.html", "People"],
    ["publications.html", "Publications"],
    ["software.html", "Code & Data"],
    ["news.html", "News"],
    ["join.html", "Work with Us"]
  ];
  const here = location.pathname.split("/").pop() || "index.html";

  const brandHTML = (logo) => `
    <a class="brand" href="index.html" aria-label="${esc(L.short)} home">
      <img src="assets/img/${logo}" alt="" width="42" height="42" decoding="async">
      <span class="brand-text">
        <span class="brand-name">KHA <span>Research Lab</span></span>
        <span class="brand-sub">Knowledge-driven Healthcare AI</span>
      </span>
    </a>`;

  /* ---------- Header ---------- */
  const header = $("#site-header");
  if (header) {
    header.className = "site-header";
    header.innerHTML = `
      <div class="container">
        ${brandHTML("logo-mark.png")}
        <button class="nav-toggle" aria-label="Open menu" aria-expanded="false"><span></span><span></span><span></span></button>
        <nav class="nav" aria-label="Main">
          ${NAV.map(([h, t]) => `<a href="${h}" class="${h === here ? "active" : ""}"${h === here ? ' aria-current="page"' : ""}>${t}</a>`).join("")}
        </nav>
      </div>`;
    const btn = $(".nav-toggle", header), nav = $(".nav", header);
    btn.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
    });
  }

  /* ---------- Footer ---------- */
  const footer = $("#site-footer");
  if (footer) {
    footer.className = "site-footer";
    const social = [["GitHub", L.github], ["Google Scholar", L.scholar], ["LinkedIn", L.linkedin], ["X / Twitter", L.x]].filter((s) => s[1]);
    footer.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div>
            ${brandHTML("logo-mark-reverse.png")}
            <p>${esc(L.tagline)}</p>
            <p class="mb-0">${esc(L.location)}<br><a href="mailto:${esc(L.email)}">${esc(L.email)}</a></p>
          </div>
          <div>
            <h4>Explore</h4>
            <ul>${NAV.slice(1).map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join("")}</ul>
          </div>
          <div>
            <h4>Connect</h4>
            <ul>${social.map(([t, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${t}</a></li>`).join("")}</ul>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© ${new Date().getFullYear()} ${esc(L.name)}</span>
          <span class="disclaimer">KHA Research Lab is an independent research group. Institutional affiliations listed belong to individual members; this is not an official website of any institution, and views expressed are the authors' own.</span>
        </div>
      </div>`;
  }

  /* ---------- Helpers ---------- */
  const fmtDate = (d) => {
    const [y, m] = d.split("-");
    return m ? new Date(+y, +m - 1).toLocaleString("en-US", { month: "short", year: "numeric" }) : y;
  };
  const boldSelf = (authors) => {
    let out = esc(authors);
    (L.selfNames || []).forEach((n) => { out = out.split(esc(n)).join(`<b>${esc(n)}</b>`); });
    return out;
  };
  const photo = (p) => p.photo
    ? `<div class="photo"><img src="${esc(p.photo)}" alt="Photo of ${esc(p.name)}" loading="lazy"></div>`
    : `<div class="photo" aria-hidden="true">${esc(p.initials || "")}</div>`;

  /* ---------- News ---------- */
  document.querySelectorAll("[data-news]").forEach((el) => {
    const n = +el.dataset.news || L.news.length;
    el.innerHTML = `<ul class="news-list">${L.news.slice(0, n).map((x) => `
      <li class="news-item">
        <div class="news-date">${fmtDate(x.date)}</div>
        <div class="news-text">${x.cat ? `<span class="news-cat">${esc(x.cat)}</span>` : ""}${x.text}</div>
      </li>`).join("")}</ul>`;
  });

  /* ---------- Publications ---------- */
  const pubHTML = (p) => `
    <article class="pub${p.featured ? " featured" : ""}">
      <div>
        <div class="pub-title">${esc(p.title)}</div>
        <div class="pub-authors">${boldSelf(p.authors)}</div>
        <div class="pub-venue">${p.type ? `<span class="pub-type">${esc(p.type)}</span>` : ""}${esc(p.venue || "")}${p.year ? `, ${p.year}` : ""}</div>
        <div class="pub-links">${Object.entries(p.links || {}).map(([k, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(k)}</a>`).join("")}</div>
      </div>
    </article>`;

  const featured = $("[data-featured-pubs]");
  if (featured) {
    featured.innerHTML = L.publications.filter((p) => p.featured).slice(0, +featured.dataset.featuredPubs || 3).map(pubHTML).join("");
  }

  const pubRoot = $("#pub-list");
  if (pubRoot) {
    const state = { q: "", topic: "All", type: "All" };
    const chipGroup = (el, values, key) => {
      el.innerHTML = ["All", ...values].map((t) => `<button class="chip${t === "All" ? " active" : ""}" data-t="${esc(t)}">${esc(t)}</button>`).join("");
      el.addEventListener("click", (e) => {
        const b = e.target.closest(".chip"); if (!b) return;
        state[key] = b.dataset.t;
        el.querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", c === b));
        draw();
      });
    };
    chipGroup($("#topic-chips"), L.topics, "topic");
    if ($("#type-chips")) chipGroup($("#type-chips"), L.types || [], "type");
    $("#pub-search").addEventListener("input", (e) => { state.q = e.target.value.toLowerCase(); draw(); });

    function draw() {
      const list = L.publications.filter((p) =>
        (state.topic === "All" || (p.tags || []).includes(state.topic)) &&
        (state.type === "All" || p.type === state.type) &&
        (!state.q || `${p.title} ${p.authors} ${p.venue}`.toLowerCase().includes(state.q)));
      const years = [...new Set(list.map((p) => p.year))].sort((a, b) => b - a);
      const count = $("#pub-count");
      if (count) count.textContent = `${list.length} of ${L.publications.length} publications`;
      pubRoot.innerHTML = list.length
        ? years.map((y) => `<h3 class="pub-year">${y}</h3>${list.filter((p) => p.year === y).map(pubHTML).join("")}`).join("")
        : `<div class="empty">No publications match your filters.</div>`;
    }
    draw();
  }

  /* ---------- People ---------- */
  const piEl = $("#pi");
  if (piEl) {
    const p = L.pi;
    piEl.innerHTML = `
      ${photo(p)}
      <div>
        <span class="eyebrow">Lab Lead</span>
        <h2>${esc(p.name)}</h2>
        <div class="role">${esc(p.role)} · ${esc(p.affiliation)}</div>
        ${p.bio.map((b) => `<p>${esc(b)}</p>`).join("")}
        <div class="links">${p.links.map((l) => `<a class="btn btn--outline" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join("")}</div>
      </div>`;
  }
  const memEl = $("#members");
  if (memEl && !L.members.length) {
    memEl.closest(".people-group").innerHTML = `
      <span class="eyebrow">Team</span>
      <h2>We're growing</h2>
      <p class="lead">KHA Research Lab is just getting started. If you'd like to be one of our first members or collaborators, <a href="join.html">we'd love to hear from you</a>.</p>`;
  } else if (memEl) {
    memEl.innerHTML = L.members.map((m) => `
      <article class="card person">
        ${photo(m)}
        <div class="body">
          <h3>${esc(m.name)}</h3>
          <div class="role">${esc(m.role)}</div>
          ${m.bio ? `<p>${esc(m.bio)}</p>` : ""}
          ${m.links && m.links.length ? `<div class="plinks">${m.links.map((l) => `<a href="${esc(l.url)}">${esc(l.label)}</a>`).join("")}</div>` : ""}
        </div>
      </article>`).join("");
  }
  const listInto = (id, arr) => {
    const el = $(id); if (!el) return;
    if (!arr.length) { el.closest(".people-group").remove(); return; }
    el.innerHTML = arr.map((c) => `<li><b>${c.url ? `<a href="${esc(c.url)}" target="_blank" rel="noopener">${esc(c.name)}</a>` : esc(c.name)}${c.degree ? `, ${esc(c.degree)}` : ""}</b>${c.detail && c.detail.length ? `<br><span>${[].concat(c.detail).map(esc).join("<br>")}</span>` : ""}</li>`).join("");
  };
  const collabEl = $("#collaborators");
  if (collabEl && !L.collaborators.length) collabEl.closest(".people-group").remove();
  else if (collabEl) {
    collabEl.innerHTML = L.collaborators.map((c) => `
      <article class="card person person--collab">
        ${photo(c)}
        <div class="body">
          <h3>${c.url ? `<a href="${esc(c.url)}" target="_blank" rel="noopener">${esc(c.name)}</a>` : esc(c.name)}${c.degree ? `<span class="degree">, ${esc(c.degree)}</span>` : ""}</h3>
          ${c.detail && c.detail.length ? `<p class="affil">${[].concat(c.detail).map(esc).join("<br>")}</p>` : ""}
        </div>
      </article>`).join("");
  }
  listInto("#alumni", L.alumni);

  /* ---------- Software ---------- */
  const swEl = $("#software");
  if (swEl) {
    swEl.innerHTML = L.software.map((s) => `
      <article class="card card--accent repo">
        <span class="kind">${esc(s.kind)}</span>
        <h3>${esc(s.name)}</h3>
        <p>${esc(s.desc)}</p>
        ${s.paper ? `<div class="repo-paper">Paper: <a href="${esc(s.paper.url)}" target="_blank" rel="noopener">${esc(s.paper.label)}</a></div>` : ""}
        <div class="tags">${(s.tags || []).map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
        <div class="foot pub-links">
          ${(s.links || (s.url ? [{ label: "View", url: s.url }] : [])).map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join("")}
        </div>
      </article>`).join("");
  }

  /* ---------- Live counts (home page stats) ---------- */
  const counts = {
    publications: L.publications.filter((p) => p.type !== "Abstract").length,
    software: (L.software || []).length,
    abstracts: L.publications.filter((p) => p.type === "Abstract").length,
    citations: (L.metrics && L.metrics.citations) || "–"
  };
  document.querySelectorAll("[data-count]").forEach((el) => { el.textContent = counts[el.dataset.count] ?? el.textContent; });

  /* ---------- Email placeholders ---------- */
  document.querySelectorAll("[data-email]").forEach((a) => { a.href = `mailto:${L.email}`; a.textContent ||= L.email; });

  /* ---------- Hero knowledge-graph background ---------- */
  const g = $(".hero-graph");
  if (g) {
    let seed = 7; const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
    const W = 1200, H = 640, nodes = [];
    for (let i = 0; i < 46; i++) nodes.push({ x: 420 + rnd() * 780, y: rnd() * H, r: 2 + rnd() * 4, hot: rnd() < .18 });
    let edges = "";
    nodes.forEach((a, i) => nodes.slice(i + 1).forEach((b) => {
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < 150) edges += `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${a.hot && b.hot ? "#c8102e" : "#ffffff"}" stroke-opacity="${a.hot && b.hot ? .7 : .12}" stroke-width="1"/>`;
    }));
    const circles = nodes.map((n, i) => `<circle cx="${n.x}" cy="${n.y}" r="${n.hot ? n.r + 2 : n.r}" fill="${n.hot ? "#c8102e" : "#ffffff"}" fill-opacity="${n.hot ? 1 : .55}">
      ${n.hot ? `<animate attributeName="r" values="${n.r + 2};${n.r + 4.5};${n.r + 2}" dur="${3 + (i % 4)}s" repeatCount="indefinite"/>` : ""}</circle>`).join("");
    g.innerHTML = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${edges}${circles}</svg>`;
  }

  /* ---------- Reveal on scroll ---------- */
  const io = "IntersectionObserver" in window && new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: .12 });
  document.querySelectorAll(".reveal").forEach((el) => io ? io.observe(el) : el.classList.add("in"));
})();
