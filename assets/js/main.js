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
  const cardsInto = (id, arr) => {
    const el = $(id); if (!el) return;
    if (!arr || !arr.length) { el.closest(".people-group").remove(); return; }
    el.innerHTML = arr.map((c) => `
      <article class="card person person--collab">
        ${photo(c)}
        <div class="body">
          <h3>${c.url ? `<a href="${esc(c.url)}" target="_blank" rel="noopener">${esc(c.name)}</a>` : esc(c.name)}${c.degree ? `<span class="degree">, ${esc(c.degree)}</span>` : ""}</h3>
          ${c.role ? `<div class="role">${esc(c.role)}</div>` : ""}
          ${c.detail && c.detail.length ? `<p class="affil">${[].concat(c.detail).map(esc).join("<br>")}</p>` : ""}
        </div>
      </article>`).join("");
  };
  cardsInto("#mentors", L.mentors);
  cardsInto("#collaborators", L.collaborators);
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
  const graphHost = $(".hero-graph");
  if (graphHost) {
    const RED = "216,28,52", WHITE = "255,255,255";
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    graphHost.appendChild(canvas);
    const ctx = canvas.getContext("2d");

    let seed = 7;
    const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);

    let W = 1, H = 1, link = 170, nodes = [], pulses = [];
    const ptr = { x: .5, y: .5, tx: .5, ty: .5, near: -1, fine: false };

    // one node per ~13k px², and a link radius of 1.45 mean spacings, so the web
    // stays equally woven on a phone and on a wide desktop
    const nodeCount = () => Math.round(Math.max(28, Math.min(78, (W * H) / 13000)));
    const linkFor = (count) => Math.min(230, Math.max(110, 1.45 * Math.sqrt((W * H) / count)));

    const build = () => {
      seed = 7;
      const count = nodeCount();
      link = linkFor(count);
      nodes = [];
      for (let i = 0; i < count; i++) {
        const z = .4 + rnd() * .6;                      // depth: size, speed, parallax
        nodes.push({
          x: W * (.08 + rnd() * .92), y: H * rnd(),
          vx: (rnd() - .5) * 13 * z, vy: (rnd() - .5) * 13 * z,  // px per second
          r: (2 + rnd() * 3.4) * (.6 + z * .4), z,
          hot: rnd() < .17, phase: rnd() * 6.283
        });
      }
      pulses = [];
    };

    const resize = () => {
      const w = graphHost.clientWidth, h = graphHost.clientHeight;
      if (!w || !h) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      canvas.style.width = w + "px"; canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!nodes.length) { W = w; H = h; build(); }
      else {
        const sx = w / W, sy = h / H;
        nodes.forEach((n) => { n.x *= sx; n.y *= sy; });
        W = w; H = h; link = linkFor(nodes.length);
      }
    };

    const neighbours = (i, skip) => {
      const out = [];
      for (let j = 0; j < nodes.length; j++) {
        if (j === i || j === skip) continue;
        const dx = nodes[j].x - nodes[i].x, dy = nodes[j].y - nodes[i].y;
        if (dx * dx + dy * dy < link * link) out.push(j);
      }
      return out;
    };

    /* a pulse is a signal travelling edge to edge, the way a fact propagates
       through a knowledge graph */
    const spawnPulse = () => {
      if (pulses.length > 7 || !nodes.length) return;
      const a = (Math.random() * nodes.length) | 0;
      const c = neighbours(a, -1);
      if (!c.length) return;
      pulses.push({ a, b: c[(Math.random() * c.length) | 0], t: 0,
                    speed: .45 + Math.random() * .4, hops: 2 + ((Math.random() * 4) | 0),
                    hot: Math.random() < .55 });
    };

    const step = (dt) => {
      ptr.x += (ptr.tx - ptr.x) * Math.min(1, dt * 3);
      ptr.y += (ptr.ty - ptr.y) * Math.min(1, dt * 3);

      for (const n of nodes) {
        n.x += n.vx * dt; n.y += n.vy * dt;
        if (n.x < -40) n.x = W + 40; else if (n.x > W + 40) n.x = -40;
        if (n.y < -40) n.y = H + 40; else if (n.y > H + 40) n.y = -40;
      }

      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i];
        p.t += p.speed * dt;
        if (p.t < 1) continue;
        if (--p.hops <= 0) { pulses.splice(i, 1); continue; }
        const c = neighbours(p.b, p.a);                  // hop on, never straight back
        if (!c.length) { pulses.splice(i, 1); continue; }
        p.a = p.b; p.b = c[(Math.random() * c.length) | 0]; p.t = 0;
      }

      // nearest node to the cursor, so the graph answers the pointer
      ptr.near = -1;
      if (ptr.fine) {
        const px = ptr.x * W, py = ptr.y * H;
        let best = link * link;
        for (let i = 0; i < nodes.length; i++) {
          const dx = nodes[i].x - px, dy = nodes[i].y - py, d = dx * dx + dy * dy;
          if (d < best) { best = d; ptr.near = i; }
        }
      }
    };

    const draw = (time) => {
      ctx.clearRect(0, 0, W, H);

      // slow red bloom drifting behind the graph
      const gx = W * (.66 + Math.cos(time * .07) * .16), gy = H * (.44 + Math.sin(time * .09) * .24);
      const bloom = ctx.createRadialGradient(gx, gy, 0, gx, gy, Math.max(W, H) * .5);
      bloom.addColorStop(0, `rgba(${RED},.13)`);
      bloom.addColorStop(.55, `rgba(${RED},.04)`);
      bloom.addColorStop(1, `rgba(${RED},0)`);
      ctx.fillStyle = bloom; ctx.fillRect(0, 0, W, H);

      const px = (ptr.x - .5) * 2, py = (ptr.y - .5) * 2;   // -1 .. 1
      const sx = (n) => n.x + px * 26 * n.z, sy = (n) => n.y + py * 18 * n.z;

      // edges, bucketed by strength so the whole web is four strokes, not a thousand
      const BUCKETS = 4;
      const plain = Array.from({ length: BUCKETS }, () => new Path2D());
      const warm = Array.from({ length: BUCKETS }, () => new Path2D());
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i], ax = sx(a), ay = sy(a);
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j], dx = b.x - a.x, dy = b.y - a.y;
          const d2 = dx * dx + dy * dy;
          if (d2 > link * link) continue;
          const s = 1 - Math.sqrt(d2) / link;
          const k = Math.min(BUCKETS - 1, (s * BUCKETS) | 0);
          const path = (a.hot && b.hot) ? warm[k] : plain[k];
          path.moveTo(ax, ay); path.lineTo(sx(b), sy(b));
        }
      }
      ctx.lineWidth = 1;
      for (let k = 0; k < BUCKETS; k++) {
        const s = (k + .5) / BUCKETS;
        ctx.strokeStyle = `rgba(${WHITE},${(.24 * s).toFixed(3)})`; ctx.stroke(plain[k]);
        ctx.strokeStyle = `rgba(${RED},${(.72 * s).toFixed(3)})`; ctx.stroke(warm[k]);
      }

      // the cursor joins the web
      if (ptr.near >= 0) {
        const cx = ptr.x * W, cy = ptr.y * H;
        const reach = new Path2D();
        for (let i = 0; i < nodes.length; i++) {
          const dx = nodes[i].x - cx, dy = nodes[i].y - cy;
          if (dx * dx + dy * dy > link * link) continue;
          reach.moveTo(cx, cy); reach.lineTo(sx(nodes[i]), sy(nodes[i]));
        }
        ctx.strokeStyle = `rgba(${RED},.22)`; ctx.stroke(reach);
      }

      // nodes
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const beat = n.hot ? 1 + Math.sin(time * 1.5 + n.phase) * .28 : 1;
        const lit = i === ptr.near;
        const r = (n.r + (n.hot ? 1.6 : 0)) * beat * (lit ? 1.6 : 1);
        const x = sx(n), y = sy(n);
        if (n.hot || lit) {
          const halo = ctx.createRadialGradient(x, y, 0, x, y, r * 5);
          halo.addColorStop(0, `rgba(${RED},${lit ? .5 : .32})`);
          halo.addColorStop(1, `rgba(${RED},0)`);
          ctx.fillStyle = halo;
          ctx.beginPath(); ctx.arc(x, y, r * 5, 0, 6.283); ctx.fill();
        }
        ctx.fillStyle = n.hot || lit ? `rgba(${RED},1)` : `rgba(${WHITE},${(.34 + n.z * .38).toFixed(2)})`;
        ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fill();
      }

      // travelling signals, with a short comet tail along the edge
      for (const p of pulses) {
        const a = nodes[p.a], b = nodes[p.b];
        if (!a || !b) continue;
        const ax = sx(a), ay = sy(a), bx = sx(b), by = sy(b);
        const t1 = p.t, t0 = Math.max(0, p.t - .22);
        const x1 = ax + (bx - ax) * t1, y1 = ay + (by - ay) * t1;
        const x0 = ax + (bx - ax) * t0, y0 = ay + (by - ay) * t0;
        const col = p.hot ? RED : WHITE;
        const tail = ctx.createLinearGradient(x0, y0, x1, y1);
        tail.addColorStop(0, `rgba(${col},0)`);
        tail.addColorStop(1, `rgba(${col},${p.hot ? .85 : .5})`);
        ctx.strokeStyle = tail; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
        const head = ctx.createRadialGradient(x1, y1, 0, x1, y1, 7);
        head.addColorStop(0, `rgba(${col},.9)`);
        head.addColorStop(1, `rgba(${col},0)`);
        ctx.fillStyle = head;
        ctx.beginPath(); ctx.arc(x1, y1, 7, 0, 6.283); ctx.fill();
      }
      ctx.lineWidth = 1;
    };

    /* ----- lifecycle: only animate when it is on screen, visible and wanted ----- */
    let raf = 0, last = 0, spawnIn = .6, onScreen = true, running = false;

    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      const t = now / 1000;
      const dt = last ? Math.min(.05, t - last) : .016;
      last = t;
      spawnIn -= dt;
      if (spawnIn <= 0) { spawnPulse(); spawnIn = .5 + Math.random() * 1.1; }
      step(dt); draw(t);
    };

    const start = () => {
      if (running || reduceMotion.matches || !onScreen || document.hidden) return;
      running = true; last = 0; raf = requestAnimationFrame(frame);
    };
    const stop = () => { running = false; cancelAnimationFrame(raf); };

    resize();
    if (reduceMotion.matches) draw(0); else start();

    // ResizeObserver, not just window resize: the hero also changes height when the
    // web fonts land and the headline rewraps
    const onBoxChange = () => { resize(); if (!running) draw(0); };
    if ("ResizeObserver" in window) new ResizeObserver(onBoxChange).observe(graphHost);
    else addEventListener("resize", onBoxChange, { passive: true });
    document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
    reduceMotion.addEventListener("change", (e) => { stop(); if (e.matches) draw(0); else start(); });

    if ("IntersectionObserver" in window) {
      new IntersectionObserver((es) => {
        onScreen = es[0].isIntersecting;
        onScreen ? start() : stop();
      }, { threshold: 0 }).observe(graphHost);
    }

    if (matchMedia("(pointer: fine)").matches) {
      ptr.fine = true;
      const hero = graphHost.closest(".hero") || graphHost;
      hero.addEventListener("pointermove", (e) => {
        const r = hero.getBoundingClientRect();
        ptr.tx = (e.clientX - r.left) / r.width;
        ptr.ty = (e.clientY - r.top) / r.height;
      }, { passive: true });
      hero.addEventListener("pointerleave", () => { ptr.tx = .5; ptr.ty = .5; ptr.near = -1; }, { passive: true });
    }
  }

  /* ---------- Reveal on scroll ---------- */
  const io = "IntersectionObserver" in window && new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: .12 });
  document.querySelectorAll(".reveal").forEach((el) => io ? io.observe(el) : el.classList.add("in"));
})();
