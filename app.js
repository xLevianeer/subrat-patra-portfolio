(() => {
  const { profile, projects, additionalBuilds, experience, skills, eyCerts, otherCerts, education, leadership, favoriteAnime, favoriteCharacters } = PORTFOLIO_DATA;

  // Graceful SVG fallback for remote portraits if offline
  function fallbackSvg(label) {
    const initials = (label || "?")
      .split(/\s+/)
      .map((w) => w[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="320" viewBox="0 0 240 320">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#1a273a"/>
          <stop offset="100%" stop-color="#0b1622"/>
        </linearGradient>
      </defs>
      <rect width="240" height="320" fill="url(#g)"/>
      <circle cx="120" cy="130" r="54" fill="rgba(232,93,117,0.2)" stroke="#e85d75" stroke-width="2"/>
      <text x="120" y="142" font-family="Inter,sans-serif" font-size="38" font-weight="800" fill="#edf1f5" text-anchor="middle">${initials}</text>
      <text x="120" y="232" font-family="monospace" font-size="13" fill="#9fadbd" text-anchor="middle">${(label || "").slice(0, 18)}</text>
    </svg>`;
    return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
  }

  function attachFallback(img, label) {
    img.addEventListener("error", () => {
      if (!img.dataset.fallback) {
        img.dataset.fallback = "1";
        img.src = fallbackSvg(label);
      }
    });
  }

  // Divergence Meter Easter Egg (Steins;Gate homage)
  const divBtn = document.getElementById("divergenceBtn");
  const divVal = document.getElementById("divergenceValue");
  const worldlines = ["1.048596", "0.571024", "1.130205", "0.409420", "1.048596"];
  let wlIdx = 0;
  let spinning = false;
  if (divBtn && divVal) {
    divBtn.addEventListener("click", () => {
      if (spinning) return;
      spinning = true;
      wlIdx = (wlIdx + 1) % worldlines.length;
      const target = worldlines[wlIdx];
      let ticks = 0;
      const timer = setInterval(() => {
        ticks++;
        if (ticks < 10) {
          divVal.textContent = `${Math.random() > 0.4 ? "1" : "0"}.${String(Math.floor(Math.random() * 999999)).padStart(6, "0")}`;
        } else {
          clearInterval(timer);
          divVal.textContent = target;
          divBtn.title = target === "1.048596" ? "Steins;Gate Worldline reached — El Psy Kongroo" : `Worldline shifted to ${target}`;
          spinning = false;
        }
      }, 45);
    });
  }

  // Mobile Menu
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
    navLinks.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => navLinks.classList.remove("open")));
  }

  // Render Projects
  const projectFiltersEl = document.getElementById("projectFilters");
  const projectsGridEl = document.getElementById("projectsGrid");
  const projectCats = ["All", "Dissertation & Research", "Hackathon / IoT", "SIP & ML", "SQL & Data Eng"];

  let activeProjectCat = "All";
  function renderProjectFilters() {
    projectFiltersEl.innerHTML = "";
    projectCats.forEach((cat) => {
      const btn = document.createElement("button");
      btn.className = `filter-btn${cat === activeProjectCat ? " active" : ""}`;
      btn.textContent = cat;
      btn.addEventListener("click", () => {
        activeProjectCat = cat;
        renderProjectFilters();
        renderProjects();
      });
      projectFiltersEl.appendChild(btn);
    });
  }

  function renderProjects() {
    const filtered = activeProjectCat === "All" ? projects : projects.filter((p) => p.category === activeProjectCat);
    projectsGridEl.innerHTML = "";
    filtered.forEach((p) => {
      const card = document.createElement("article");
      card.className = `project-card${p.featured && activeProjectCat === "All" ? " featured" : ""}`;
      card.setAttribute("tabindex", "0");
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", `Inspect case study: ${p.title}`);

      card.innerHTML = `
        <div class="project-visual">
          <img class="char-backdrop" src="${p.character.img}" alt="${p.character.name}" loading="lazy" />
          <span class="arc-badge">${p.arc}</span>
          <div class="visual-overlay">
            <div class="char-chip">
              <img src="${p.character.img}" alt="${p.character.name}" loading="lazy" />
              <span>
                <strong>${p.character.name}</strong>
                <small>${p.character.series} · ${p.character.role}</small>
              </span>
            </div>
          </div>
        </div>
        <div class="project-body">
          <div class="project-meta">
            <span>${p.category}</span>
            <span>${p.date}</span>
          </div>
          <h3>${p.title}</h3>
          <p>${p.shortDesc}</p>
          <div class="kpi-strip">
            ${p.kpis.map((k) => `<span class="kpi-badge">${k.label}: <b>${k.value}</b></span>`).join("")}
          </div>
          <div class="tag-row">
            ${p.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
          </div>
          <span class="card-cta">Open Case Study & Visuals →</span>
        </div>
      `;

      card.querySelectorAll("img").forEach((img) => attachFallback(img, p.character.name));
      card.addEventListener("click", () => openModal(p));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openModal(p);
        }
      });
      projectsGridEl.appendChild(card);
    });
  }

  // Render Additional Builds
  const buildsGrid = document.getElementById("buildsGrid");
  if (buildsGrid) {
    buildsGrid.innerHTML = additionalBuilds
      .map(
        (b) => `
        <div class="build-card">
          <h4>${b.title}</h4>
          <p>${b.desc}</p>
          <div class="tag" style="display:inline-block;color:#fbbf24;border-color:rgba(245,158,11,0.22);">${b.tags}</div>
        </div>`
      )
      .join("");
  }

  // Render Experience
  const expTimeline = document.getElementById("expTimeline");
  if (expTimeline) {
    expTimeline.innerHTML = experience
      .map(
        (e) => `
        <div class="exp-card${e.secondary ? " secondary" : ""}">
          <div class="exp-head">
            <div>
              <h3>${e.role}</h3>
              <div class="exp-company">${e.company}</div>
            </div>
            <span class="exp-date">${e.period}</span>
          </div>
          <ul class="exp-list">${e.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>
        </div>`
      )
      .join("");
  }

  // Render Skills
  const skillsGrid = document.getElementById("skillsGrid");
  if (skillsGrid) {
    skillsGrid.innerHTML = skills
      .map(
        (s) => `
        <div class="skill-group">
          <h3>${s.title} <span>${s.tag}</span></h3>
          <div class="chip-wrap">${s.items.map((item) => `<span class="chip">${item}</span>`).join("")}</div>
        </div>`
      )
      .join("");
  }

  // Render Certifications
  const eyCertGrid = document.getElementById("eyCertGrid");
  if (eyCertGrid) {
    eyCertGrid.innerHTML = eyCerts
      .map((c) => `<div class="cert-item"><span class="cert-dot"></span><span>${c}</span></div>`)
      .join("");
  }

  const otherCertList = document.getElementById("otherCertList");
  if (otherCertList) {
    otherCertList.innerHTML = otherCerts
      .map(
        (c) => `
        <div class="cert-highlight">
          <div>
            <strong>${c.name}</strong>
            <small>${c.meta}</small>
          </div>
          <span class="cert-score">${c.score}</span>
        </div>`
      )
      .join("");
  }

  // Render Education & Leadership
  const eduList = document.getElementById("eduList");
  if (eduList) {
    eduList.innerHTML = education
      .map(
        (ed) => `
        <div class="edu-item">
          <div class="edu-top"><strong>${ed.title}</strong><span>${ed.meta}</span></div>
          <p>${ed.detail}</p>
        </div>`
      )
      .join("");
  }

  const leadList = document.getElementById("leadList");
  if (leadList) {
    leadList.innerHTML = leadership
      .map(
        (ld) => `
        <div class="edu-item">
          <div class="edu-top"><strong>${ld.title}</strong><span>${ld.meta}</span></div>
          <p>${ld.detail}</p>
        </div>`
      )
      .join("");
  }

  // Render AniList Sanctuary
  const animeTopGrid = document.getElementById("animeTopGrid");
  if (animeTopGrid) {
    favoriteAnime.forEach((a) => {
      const link = document.createElement("a");
      link.className = "anime-tile";
      link.href = a.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.innerHTML = `
        <img src="${a.img}" alt="${a.title}" loading="lazy" />
        <span class="anime-score">★ ${a.score}</span>
        <div class="anime-title">${a.title}</div>
      `;
      attachFallback(link.querySelector("img"), a.title);
      animeTopGrid.appendChild(link);
    });
  }

  const genreBars = document.getElementById("genreBars");
  if (genreBars) {
    genreBars.innerHTML = profile.stats.genres
      .map(
        (g) => `
        <div class="genre-bar">
          <div class="genre-bar-top"><strong>${g.name}</strong><span style="color:#9fadbd;font-family:var(--mono);">${g.count} entries</span></div>
          <div class="genre-track"><div class="genre-fill" style="width:${g.pct}%;background:${g.color};"></div></div>
        </div>`
      )
      .join("");
  }

  const formatPills = document.getElementById("formatPills");
  if (formatPills) {
    formatPills.innerHTML = profile.stats.formats
      .map((f) => `<div class="format-pill"><strong>${f.pct}</strong><span>${f.label}</span></div>`)
      .join("");
  }

  // Favorite Characters Gallery (46 characters, filterable!)
  const charFiltersEl = document.getElementById("charFilters");
  const charsGridEl = document.getElementById("charsGrid");
  const charGroups = ["All (46)", "One Piece", "Kaguya-sama", "Oregairu", "Steins;Gate", "SPY×FAMILY", "Mind Games", "Classics & Action"];
  let activeCharGroup = "All (46)";

  function renderCharFilters() {
    charFiltersEl.innerHTML = "";
    charGroups.forEach((grp) => {
      const btn = document.createElement("button");
      btn.className = `filter-btn${grp === activeCharGroup ? " active" : ""}`;
      btn.textContent = grp;
      btn.addEventListener("click", () => {
        activeCharGroup = grp;
        renderCharFilters();
        renderChars();
      });
      charFiltersEl.appendChild(btn);
    });
  }

  function renderChars() {
    const list = activeCharGroup === "All (46)" ? favoriteCharacters : favoriteCharacters.filter((c) => c.group === activeCharGroup);
    charsGridEl.innerHTML = "";
    list.forEach((c) => {
      const card = document.createElement("div");
      card.className = "char-card";
      card.title = `${c.name} — ${c.series}`;
      card.innerHTML = `
        <img src="${c.img}" alt="${c.name}" loading="lazy" />
        <div class="char-info">
          <strong>${c.name}</strong>
          <small>${c.series}</small>
        </div>
      `;
      attachFallback(card.querySelector("img"), c.name);
      charsGridEl.appendChild(card);
    });
  }

  // Inline SVG Chart Builders for Case Study Modal
  function buildChart(type) {
    if (type === "ev-bars") {
      return `
        <div class="modal-chart">
          <div style="font-size:0.78rem;color:#9fadbd;margin-bottom:0.55rem;font-family:var(--mono);">EV UTILIZATION: STATUS QUO vs. ZFI ANALYTICS-OPTIMIZED</div>
          <svg viewBox="0 0 560 190" width="100%" role="img" aria-label="EV utilization bar chart">
            <line x1="50" y1="150" x2="535" y2="150" stroke="rgba(148,163,184,0.3)" stroke-width="1"/>
            ${[
              { label: "Tier-1 Metro", cur: 78, opt: 85, x: 80 },
              { label: "Tier-2 Hubs", cur: 34, opt: 58, x: 205 },
              { label: "Tier-3 Emerging", cur: 9, opt: 31, x: 330 },
              { label: "Network Avg", cur: 46, opt: 62, x: 455 }
            ]
              .map(
                (d) => `
                <rect x="${d.x}" y="${150 - d.cur * 1.25}" width="26" height="${d.cur * 1.25}" rx="4" fill="#475569"/>
                <text x="${d.x + 13}" y="${144 - d.cur * 1.25}" fill="#cbd5e1" font-size="10" text-anchor="middle" font-family="monospace">${d.cur}%</text>
                <rect x="${d.x + 30}" y="${150 - d.opt * 1.25}" width="26" height="${d.opt * 1.25}" rx="4" fill="#e85d75"/>
                <text x="${d.x + 43}" y="${144 - d.opt * 1.25}" fill="#fecdd3" font-size="10" text-anchor="middle" font-family="monospace">${d.opt}%</text>
                <text x="${d.x + 28}" y="170" fill="#9fadbd" font-size="10.5" text-anchor="middle">${d.label}</text>
              `
              )
              .join("")}
            <rect x="340" y="6" width="10" height="10" rx="2" fill="#475569"/>
            <text x="355" y="15" fill="#9fadbd" font-size="10">Baseline</text>
            <rect x="415" y="6" width="10" height="10" rx="2" fill="#e85d75"/>
            <text x="430" y="15" fill="#fecdd3" font-size="10">Analytics-Optimized</text>
          </svg>
        </div>`;
    }
    if (type === "sustain-bom") {
      return `
        <div class="modal-chart">
          <div style="font-size:0.78rem;color:#9fadbd;margin-bottom:0.55rem;font-family:var(--mono);">MODULE UNIT COST COMPARISON (2m × 1m) — 66% SAVING VIA UPCYCLING</div>
          <svg viewBox="0 0 560 120" width="100%" role="img" aria-label="Sustainathon unit cost comparison">
            <text x="12" y="34" fill="#cbd5e1" font-size="12">Commercial Build</text>
            <rect x="155" y="19" width="320" height="22" rx="6" fill="#475569"/>
            <text x="485" y="34" fill="#e2e8f0" font-size="12" font-family="monospace">₹5,000</text>
            <text x="12" y="76" fill="#34d399" font-size="12" font-weight="600">Upcycled Rural Variant</text>
            <rect x="155" y="61" width="109" height="22" rx="6" fill="#34d399"/>
            <text x="275" y="76" fill="#34d399" font-size="12" font-family="monospace">₹1,700 (-66%)</text>
            <text x="12" y="108" fill="#9fadbd" font-size="10.5">1-Season Payback: Protects ₹40,000–₹50,000 worth of rice seedlings per 1-acre farm during a single flood.</text>
          </svg>
        </div>`;
    }
    if (type === "confusion") {
      return `
        <div class="modal-chart">
          <div style="font-size:0.78rem;color:#9fadbd;margin-bottom:0.55rem;font-family:var(--mono);">LOGISTIC REGRESSION CONFUSION MATRIX (TEST SET, n=300, 30% SPLIT)</div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.65rem;max-width:440px;">
            <div style="background:rgba(52,211,153,0.16);border:1px solid rgba(52,211,153,0.4);border-radius:10px;padding:0.85rem;text-align:center;">
              <strong style="font-size:1.35rem;color:#34d399;display:block;font-family:var(--mono);">143 TN</strong>
              <span style="font-size:0.74rem;color:#cbd5e1;">Correct Non-Click</span>
            </div>
            <div style="background:rgba(245,158,11,0.1);border:1px solid rgba(245,158,11,0.3);border-radius:10px;padding:0.85rem;text-align:center;">
              <strong style="font-size:1.35rem;color:#fbbf24;display:block;font-family:var(--mono);">3 FP</strong>
              <span style="font-size:0.74rem;color:#cbd5e1;">False Positive</span>
            </div>
            <div style="background:rgba(232,93,117,0.12);border:1px solid rgba(232,93,117,0.32);border-radius:10px;padding:0.85rem;text-align:center;">
              <strong style="font-size:1.35rem;color:#fda4af;display:block;font-family:var(--mono);">6 FN</strong>
              <span style="font-size:0.74rem;color:#cbd5e1;">False Negative</span>
            </div>
            <div style="background:rgba(52,211,153,0.22);border:1px solid rgba(52,211,153,0.5);border-radius:10px;padding:0.85rem;text-align:center;">
              <strong style="font-size:1.35rem;color:#34d399;display:block;font-family:var(--mono);">148 TP</strong>
              <span style="font-size:0.74rem;color:#cbd5e1;">Correct Ad Click</span>
            </div>
          </div>
        </div>`;
    }
    if (type === "sql-margin") {
      return `
        <div class="modal-chart">
          <div style="font-size:0.78rem;color:#9fadbd;margin-bottom:0.55rem;font-family:var(--mono);">RETAIL GROSS MARGIN SPREAD & INVENTORY FLAGS (MySQL 8.0)</div>
          <svg viewBox="0 0 560 112" width="100%" role="img" aria-label="SQL store margin comparison">
            <text x="12" y="32" fill="#e2e8f0" font-size="12">DLF Mall of India</text>
            <rect x="165" y="17" width="286" height="22" rx="6" fill="#34d399"/>
            <text x="460" y="32" fill="#34d399" font-size="12" font-family="monospace">57.14%</text>
            <text x="12" y="72" fill="#cbd5e1" font-size="12">Sharda Campus Hub</text>
            <rect x="165" y="57" width="233" height="22" rx="6" fill="#3db4f2"/>
            <text x="408" y="72" fill="#3db4f2" font-size="12" font-family="monospace">46.67%</text>
            <text x="12" y="102" fill="#fda4af" font-size="10.5">Dead Stock Flag: $3,025 (Phoenix Palladium) · Urgent Stockout Risk: $245 Power Bank + $220 Keyboard</text>
          </svg>
        </div>`;
    }
    return "";
  }

  // Case Study Modal Logic
  const modalBackdrop = document.getElementById("modalBackdrop");
  const modalContent = document.getElementById("modalContent");

  function openModal(p) {
    modalContent.innerHTML = `
      <div class="modal-header">
        <div>
          <span class="arc-badge" style="position:static;display:inline-block;">${p.arc} · ${p.character.name} (${p.character.series})</span>
          <h3>${p.title}</h3>
          <div style="font-size:0.84rem;color:#9fadbd;margin-top:0.2rem;">${p.modal.subtitle}</div>
        </div>
        <button class="modal-close" id="modalCloseBtn" aria-label="Close modal">×</button>
      </div>
      <div class="modal-body">
        <div class="modal-metrics">
          ${p.modal.metrics.map((m) => `<div class="modal-metric"><strong>${m.value}</strong><span>${m.label}</span></div>`).join("")}
        </div>
        ${buildChart(p.modal.chartType)}
        <h4>Business Problem & Context</h4>
        <p>${p.modal.problem}</p>
        <h4>Methodology & Technical Architecture</h4>
        <ul>${p.modal.approach.map((a) => `<li>${a}</li>`).join("")}</ul>
        <h4>Key Outcomes & Strategic Recommendations</h4>
        <ul>${p.modal.findings.map((f) => `<li>${f}</li>`).join("")}</ul>
        <div class="tag-row" style="margin-top:1rem;">${p.tags.map((t) => `<span class="tag">${t}</span>`).join("")}</div>
      </div>
    `;
    modalBackdrop.classList.add("open");
    document.body.style.overflow = "hidden";
    document.getElementById("modalCloseBtn").addEventListener("click", closeModal);
  }

  function closeModal() {
    modalBackdrop.classList.remove("open");
    document.body.style.overflow = "";
  }

  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalBackdrop.classList.contains("open")) closeModal();
  });

  // Avatar fallback
  document.querySelectorAll("img[data-name]").forEach((img) => attachFallback(img, img.dataset.name));

  // Scroll reveal
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

  // Active nav link highlight
  const sections = [...document.querySelectorAll("main section[id]")];
  const navAnchors = [...document.querySelectorAll(".nav-links a")];
  window.addEventListener(
    "scroll",
    () => {
      const y = window.scrollY + 130;
      let current = "";
      for (const s of sections) {
        if (s.offsetTop <= y) current = s.id;
      }
      navAnchors.forEach((a) => {
        a.classList.toggle("active", a.getAttribute("href") === `#${current}`);
      });
    },
    { passive: true }
  );

  // Initial Renders
  renderProjectFilters();
  renderProjects();
  renderCharFilters();
  renderChars();
})();
