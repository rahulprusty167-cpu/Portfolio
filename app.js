/* ==========================================================================
   PORTFOLIO APP — Plain JS (no frameworks)
   Handles: rendering from data.js, hash routing, drawer navigation, typing
   loop, accessible popups with focus trap/restore, live GitHub repos fetch,
   and the Home-only winding SVG scroll string animation.
   ========================================================================== */
(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const ROUTES = ["home", "projects", "resume", "skills", "about", "contact"];
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const darkModeQuery = window.matchMedia("(prefers-color-scheme: dark)");

  /* ---------- Small DOM helper ---------- */
  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs) {
      for (const [key, val] of Object.entries(attrs)) {
        if (val === null || val === undefined || val === false) continue;
        if (key === "className") {
          node.className = val;
        } else if (key === "text") {
          node.textContent = val;
        } else if (key.startsWith("on") && typeof val === "function") {
          node.addEventListener(key.slice(2).toLowerCase(), val);
        } else {
          node.setAttribute(key, val === true ? "" : String(val));
        }
      }
    }
    if (children) {
      const list = Array.isArray(children) ? children : [children];
      for (const child of list) {
        if (child === null || child === undefined || child === false) continue;
        node.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
      }
    }
    return node;
  }

  /* ---------- Render profile & static sections from data.js ---------- */
  function populateContent() {
    const { profile, about, skills, resume, projects, contact } = data;

    // Drawer identity & avatar
    document.getElementById("drawer-name").textContent = profile.name;
    const avatarEl = document.getElementById("drawer-avatar");
    avatarEl.innerHTML = "";
    if (profile.photoUrl) {
      const img = el("img", { src: profile.photoUrl, alt: profile.photoAlt || profile.name });
      img.addEventListener("error", () => {
        avatarEl.textContent = profile.initials;
      });
      avatarEl.appendChild(img);
    } else {
      avatarEl.textContent = profile.initials;
    }

    // Social links
    document.getElementById("drawer-linkedin").href = profile.linkedinUrl;
    document.getElementById("drawer-github").href = profile.githubUrl;
    document.getElementById("drawer-email").href = `mailto:${profile.email}`;

    // Hero
    document.getElementById("hero-title").textContent = profile.name;
    document.getElementById("hero-lead").textContent = profile.heroLead;
    const dlBtn = document.getElementById("hero-download-btn");
    dlBtn.href = profile.resumePdf;
    dlBtn.download = profile.resumeDownloadName;
    document.getElementById("footer-copy").textContent = profile.copyright;

    // About
    const aboutMount = document.getElementById("about-mount");
    const bioCol = el("div", { className: "about-bio" }, [
      el("p", { className: "eyebrow", text: about.eyebrow }),
      el("h2", { className: "section-title", id: "about-heading", text: about.heading }),
      ...about.paragraphs.map((p) => el("p", { text: p })),
    ]);

    const factsCol = el(
      "dl",
      { className: "about-facts" },
      about.facts.map((fact) =>
        el("div", { className: "fact-row" }, [
          el("dt", { className: "fact-label", text: fact.label }),
          el(
            "dd",
            { className: "fact-value" },
            fact.href
              ? el("a", { href: fact.href, text: fact.value })
              : fact.value
          ),
        ])
      )
    );
    aboutMount.append(bioCol, factsCol);

    // Skills
    const skillsHead = document.getElementById("skills-head");
    skillsHead.append(
      el("p", { className: "eyebrow", text: skills.eyebrow }),
      el("h2", { className: "section-title", id: "skills-heading", text: skills.heading }),
      el("p", { className: "section-intro", text: skills.intro })
    );

    const skillsMount = document.getElementById("skills-mount");
    skills.groups.forEach((group) => {
      const card = el(
        "button",
        {
          type: "button",
          className: "skill-card",
          "data-layout": group.layout || "compact",
          "aria-haspopup": "dialog",
          onClick: (e) => openSkillModal(group, e.currentTarget),
        },
        [
          el("div", { className: "skill-card-head" }, [
            el("span", { className: "skill-card-title", text: group.title }),
            el("span", {
              className: "skill-card-count",
              text: `${group.items.length} skills`,
            }),
          ]),
          el("p", { className: "skill-card-summary", text: group.summary }),
          el(
            "div",
            { className: "skill-card-tags" },
            group.items.slice(0, 4).map((item) => el("span", { className: "tag", text: item }))
              .concat(
                group.items.length > 4
                  ? [el("span", { className: "tag", text: `+${group.items.length - 4} more` })]
                  : []
              )
          ),
        ]
      );
      skillsMount.appendChild(card);
    });

    // Resume
    const resumeHead = document.getElementById("resume-head");
    resumeHead.append(
      el("p", { className: "eyebrow", text: resume.eyebrow }),
      el("h2", { className: "section-title", id: "resume-heading", text: resume.heading }),
      el("p", { className: "section-intro", text: resume.intro })
    );

    const resumeMount = document.getElementById("resume-mount");
    const viewerCard = el("div", { className: "resume-viewer-card" }, [
      el(
        "div",
        { className: "resume-frame-wrap" },
        profile.resumePreviewImages.map((img) =>
          el("img", {
            className: "resume-page-img",
            src: img.src,
            alt: img.alt,
            width: "1488",
            height: "2105",
          })
        )
      ),
      el("div", { className: "resume-actions" }, [
        el("a", {
          className: "btn btn-primary",
          href: profile.resumePdf,
          download: profile.resumeDownloadName,
          text: "Download resume",
        }),
        el("a", {
          className: "btn btn-secondary",
          href: profile.resumePdf,
          target: "_blank",
          rel: "noopener noreferrer",
          text: "Open PDF in new tab",
        }),
      ]),
    ]);

    const timelineCol = el("div", { className: "resume-timelines" }, [
      Array.isArray(resume.experience) && resume.experience.length > 0
        ? el("div", { className: "timeline-block" }, [
            el("h3", { className: "timeline-heading", text: "Experience" }),
            el(
              "ol",
              { className: "timeline" },
              resume.experience.map((exp) => {
                const metaParts = [exp.organization, exp.note].filter(Boolean);
                return el("li", { className: "timeline-item" }, [
                  exp.period ? el("p", { className: "timeline-period", text: exp.period }) : null,
                  el("p", { className: "timeline-title", text: exp.title }),
                  metaParts.length > 0
                    ? el("p", { className: "timeline-meta", text: metaParts.join(" · ") })
                    : null,
                ]);
              })
            ),
          ])
        : null,
      el("div", { className: "timeline-block" }, [
        el("h3", { className: "timeline-heading", text: "Education" }),
        el(
          "ol",
          { className: "timeline" },
          resume.education.map((edu) =>
            el("li", { className: "timeline-item" }, [
              el("p", { className: "timeline-period", text: edu.period }),
              el("p", { className: "timeline-title", text: edu.title }),
              el("p", {
                className: "timeline-meta",
                text: `${edu.organization}${edu.note ? ` · ${edu.note}` : ""}`,
              }),
            ])
          )
        ),
      ]),
      el("div", { className: "timeline-block" }, [
        el("h3", { className: "timeline-heading", text: "Certifications" }),
        el(
          "ol",
          { className: "timeline" },
          resume.certifications.map((cert) =>
            el("li", { className: "timeline-item" }, [
              el("p", { className: "timeline-period", text: cert.type }),
              el("p", { className: "timeline-title", text: cert.title }),
            ])
          )
        ),
      ]),
    ]);
    resumeMount.append(viewerCard, timelineCol);

    // Projects
    const projectsHead = document.getElementById("projects-head");
    projectsHead.append(
      el("p", { className: "eyebrow", text: projects.eyebrow }),
      el("h2", { className: "section-title", id: "projects-heading", text: projects.heading }),
      el("p", { className: "section-intro", text: projects.intro })
    );

    const projectsMount = document.getElementById("projects-mount");
    projects.items.forEach((proj) => {
      const hasLinks = Array.isArray(proj.links) && proj.links.length > 0;
      const card = el(
        "button",
        {
          type: "button",
          className: `project-card${proj.featured ? " is-featured" : ""}`,
          "data-index": proj.index,
          "aria-haspopup": "dialog",
          onClick: (e) => openProjectModal(proj, e.currentTarget),
        },
        [
          el("div", { className: "project-meta" }, [
            el("span", {
              className: "project-eyebrow",
              text: proj.status ? `${proj.tag} · ${proj.status}` : proj.tag,
            }),
            el("span", { className: "project-index", text: proj.index }),
          ]),
          el("span", { className: "project-title", text: proj.title }),
          el("p", { className: "project-summary", text: proj.summary }),
          Array.isArray(proj.tools) && proj.tools.length > 0
            ? el(
                "div",
                { className: "project-card-tags" },
                proj.tools.slice(0, 3).map((tool) => el("span", { className: "tag", text: tool }))
              )
            : null,
          el("div", { className: "project-foot" }, [
            el("span", { text: "View details +" }),
            hasLinks
              ? el("span", {
                  className: "project-link-badge",
                  text: proj.links.map((l) => l.label.replace(" repo", "")).join(" · "),
                })
              : null,
          ]),
        ]
      );
      projectsMount.appendChild(card);
    });

    document.getElementById("github-browse-link").href = profile.githubUrl;

    // Contact
    const contactMount = document.getElementById("contact-mount");
    contactMount.append(
      el("p", { className: "eyebrow", text: contact.eyebrow }),
      el("h2", { className: "section-title", id: "contact-heading", text: contact.heading }),
      el("p", { className: "section-intro", text: contact.intro }),
      el(
        "div",
        { className: "contact-links" },
        contact.links.map((item) =>
          el("div", { className: "contact-row" }, [
            el("span", { className: "contact-label", text: item.label }),
            el("a", {
              className: "contact-value",
              href: item.href,
              target: item.external ? "_blank" : null,
              rel: item.external ? "noopener noreferrer" : null,
              text: item.value,
            }),
          ])
        )
      )
    );
  }

  /* ---------- Focus trap helper ---------- */
  function getFocusable(container) {
    return Array.from(
      container.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    ).filter((node) => node.offsetParent !== null);
  }

  function trapFocus(e, container) {
    if (e.key !== "Tab") return;
    const items = getFocusable(container);
    if (items.length === 0) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  /* ---------- Sliding Menu Drawer ---------- */
  const drawer = document.getElementById("nav-drawer");
  const drawerOverlay = document.getElementById("drawer-overlay");
  const menuOpenBtn = document.getElementById("menu-open-btn");
  const menuCloseBtn = document.getElementById("menu-close-btn");
  const drawerLinks = Array.from(drawer.querySelectorAll(".drawer-nav a"));
  let drawerOpen = false;
  let lastDrawerTrigger = null;

  function openDrawer() {
    if (drawerOpen) return;
    drawerOpen = true;
    lastDrawerTrigger =
      document.activeElement && document.activeElement !== document.body
        ? document.activeElement
        : menuOpenBtn;
    drawerOverlay.hidden = false;
    drawer.setAttribute("aria-hidden", "false");
    menuOpenBtn.setAttribute("aria-expanded", "true");
    document.body.classList.add("lock-scroll");
    requestAnimationFrame(() => {
      drawerOverlay.classList.add("is-open");
      drawer.classList.add("is-open");
      menuCloseBtn.focus();
    });
  }

  function closeDrawer(restoreFocus = true) {
    if (!drawerOpen) return;
    drawerOpen = false;
    drawerOverlay.classList.remove("is-open");
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    menuOpenBtn.setAttribute("aria-expanded", "false");
    if (!modalOpen) document.body.classList.remove("lock-scroll");
    window.setTimeout(() => {
      if (!drawerOpen) drawerOverlay.hidden = true;
    }, 300);
    if (restoreFocus && lastDrawerTrigger) {
      lastDrawerTrigger.focus();
    }
  }

  menuOpenBtn.addEventListener("click", openDrawer);
  menuCloseBtn.addEventListener("click", () => closeDrawer(true));
  drawerOverlay.addEventListener("click", () => closeDrawer(true));
  drawer.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      closeDrawer(true);
    } else {
      trapFocus(e, drawer);
    }
  });

  /* ---------- Accessible Popup Modal (Skills & Projects) ---------- */
  const modalBackdrop = document.getElementById("detail-modal-backdrop");
  const modalDialog = document.getElementById("detail-modal");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const modalEyebrow = document.getElementById("modal-eyebrow");
  const modalTitle = document.getElementById("modal-title");
  const modalSummary = document.getElementById("modal-summary");
  const modalBody = document.getElementById("modal-body");
  const modalTags = document.getElementById("modal-tags");
  const modalLinks = document.getElementById("modal-links");

  let modalOpen = false;
  let lastModalTrigger = null;

  function openModal({ eyebrow, title, summary, body, tags, links }, triggerEl) {
    lastModalTrigger = triggerEl || document.activeElement;
    modalEyebrow.textContent = eyebrow || "";
    modalTitle.textContent = title || "";
    modalSummary.textContent = summary || "";

    if (body) {
      modalBody.textContent = body;
      modalBody.hidden = false;
    } else {
      modalBody.hidden = true;
    }

    modalTags.innerHTML = "";
    (tags || []).forEach((tagText) => {
      modalTags.appendChild(el("span", { className: "tag", text: tagText }));
    });

    modalLinks.innerHTML = "";
    if (Array.isArray(links) && links.length > 0) {
      links.forEach((link, idx) => {
        modalLinks.appendChild(
          el("a", {
            className: idx === 0 ? "btn btn-primary" : "btn btn-secondary",
            href: link.url,
            target: "_blank",
            rel: "noopener noreferrer",
            text: `${link.label} ↗`,
          })
        );
      });
      modalLinks.hidden = false;
    } else {
      modalLinks.hidden = true;
    }

    modalOpen = true;
    modalBackdrop.hidden = false;
    document.body.classList.add("lock-scroll");
    requestAnimationFrame(() => {
      modalBackdrop.classList.add("is-open");
      modalCloseBtn.focus();
    });
  }

  function closeModal() {
    if (!modalOpen) return;
    modalOpen = false;
    modalBackdrop.classList.remove("is-open");
    if (!drawerOpen) document.body.classList.remove("lock-scroll");
    window.setTimeout(() => {
      if (!modalOpen) modalBackdrop.hidden = true;
    }, 240);
    if (lastModalTrigger && typeof lastModalTrigger.focus === "function") {
      lastModalTrigger.focus();
    }
  }

  function openSkillModal(group, triggerEl) {
    openModal(
      {
        eyebrow: "Skill group",
        title: group.title,
        summary: group.summary,
        body: "",
        tags: group.items,
        links: [],
      },
      triggerEl
    );
  }

  function openProjectModal(proj, triggerEl) {
    openModal(
      {
        eyebrow: proj.status ? `${proj.tag} · ${proj.status}` : proj.tag,
        title: proj.title,
        summary: proj.summary,
        body: proj.description,
        tags: proj.tools,
        links: proj.links,
      },
      triggerEl
    );
  }

  modalCloseBtn.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
  modalDialog.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      closeModal();
    } else {
      trapFocus(e, modalDialog);
    }
  });

  /* ---------- Hash Routing (Home = full scroll page; others = standalone) ---------- */
  function getRouteFromHash() {
    const raw = window.location.hash.replace(/^#/, "").trim().toLowerCase();
    return ROUTES.includes(raw) ? raw : "home";
  }

  function applyRoute(route, options = { scrollTop: true }) {
    const active = ROUTES.includes(route) ? route : "home";
    const isHome = active === "home";

    document.body.classList.toggle("view-home", isHome);
    document.body.classList.toggle("view-subpage", !isHome);
    document.body.setAttribute("data-active", active);

    drawerLinks.forEach((link) => {
      if (link.dataset.route === active) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    if (options.scrollTop) {
      window.scrollTo({ top: 0, behavior: "auto" });
    }

    // Rebuild scroll string when returning to full scrolling Home view
    if (isHome) {
      requestAnimationFrame(() => scrollString.rebuild());
    }
  }

  drawerLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      const target = link.dataset.route;
      if (!target) return;
      e.preventDefault();
      closeDrawer(false);
      const nextHash = `#${target}`;
      if (window.location.hash !== nextHash) {
        window.location.hash = nextHash;
      } else {
        applyRoute(target, { scrollTop: true });
      }
    });
  });

  // Keep menu button accessible label consistent on desktop and mobile
  function syncMenuButtonLabel() {
    menuOpenBtn.setAttribute("aria-label", "Open navigation menu");
  }
  syncMenuButtonLabel();

  function scrollToHomeSection(sectionId) {
    const targetEl = document.getElementById(sectionId);
    if (!targetEl) return;
    const behavior = reducedMotionQuery.matches ? "auto" : "smooth";
    if (document.body.classList.contains("view-home")) {
      targetEl.scrollIntoView({ behavior, block: "start" });
    } else {
      window.location.hash = "#home";
      setTimeout(() => {
        targetEl.scrollIntoView({ behavior, block: "start" });
      }, 60);
    }
  }

  // Hero "View Projects" smoothly scrolls to #section-projects on desktop & mobile
  document.getElementById("hero-projects-btn").addEventListener("click", (e) => {
    e.preventDefault();
    scrollToHomeSection("section-projects");
  });

  // Hero "Contact me" smoothly scrolls to #section-contact on desktop & mobile
  document.getElementById("hero-contact-btn").addEventListener("click", (e) => {
    e.preventDefault();
    scrollToHomeSection("section-contact");
  });

  // Footer "Back to top"
  document.getElementById("footer-top-link").addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: reducedMotionQuery.matches ? "auto" : "smooth",
    });
  });

  window.addEventListener("hashchange", () => {
    applyRoute(getRouteFromHash(), { scrollTop: true });
  });

  /* ---------- Hero Typing Cycle ---------- */
  function startTypingCycle() {
    const target = document.getElementById("typing-text");
    const phrases = data.profile.typingRoles;
    if (!target || !phrases || phrases.length === 0) return;

    target.textContent = phrases[0];
    if (reducedMotionQuery.matches || phrases.length < 2) return;

    let phraseIdx = 0;
    let charIdx = phrases[0].length;
    let deleting = true;

    function tick() {
      if (reducedMotionQuery.matches) {
        target.textContent = phrases[0];
        return;
      }
      const current = phrases[phraseIdx];
      let delay = 75;

      if (deleting) {
        charIdx -= 1;
        target.textContent = current.slice(0, charIdx);
        delay = 42;
        if (charIdx <= 0) {
          deleting = false;
          phraseIdx = (phraseIdx + 1) % phrases.length;
          delay = 320;
        }
      } else {
        const nextPhrase = phrases[phraseIdx];
        charIdx += 1;
        target.textContent = nextPhrase.slice(0, charIdx);
        delay = 78;
        if (charIdx >= nextPhrase.length) {
          deleting = true;
          delay = 1900;
        }
      }
      window.setTimeout(tick, delay);
    }

    window.setTimeout(tick, 1800);
  }

  /* ---------- Live GitHub Repos Fetch (silent fallback on failure) ---------- */
  async function loadGitHubRepos() {
    const username = data.profile.githubUsername;
    const container = document.getElementById("github-repos-list");
    if (!username || !container) return;

    try {
      const res = await fetch(
        `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100`,
        { headers: { Accept: "application/vnd.github+json" } }
      );
      if (!res.ok) return;

      const repos = await res.json();
      if (!Array.isArray(repos)) return;

      const filtered = repos
        .filter((r) => r && !r.fork && Number(r.size) > 0)
        .sort((a, b) => new Date(b.pushed_at || 0) - new Date(a.pushed_at || 0))
        .slice(0, 4);

      if (filtered.length === 0) return;

      container.innerHTML = "";
      filtered.forEach((repo) => {
        const card = el(
          "a",
          {
            className: "gh-repo",
            href: repo.html_url,
            target: "_blank",
            rel: "noopener noreferrer",
          },
          [
            el("span", { className: "gh-repo-name", text: repo.name }),
            repo.description
              ? el("p", { className: "gh-repo-desc", text: repo.description })
              : null,
            repo.language
              ? el("span", { className: "gh-repo-lang", text: repo.language })
              : null,
          ]
        );
        container.appendChild(card);
      });
      container.hidden = false;
      requestAnimationFrame(() => scrollString.rebuild());
    } catch (_) {
      // Fail silently — show only "Browse all my code" link, never an error.
    }
  }

  /* ---------- Home-only Winding SVG Scroll String Animation ---------- */
  const scrollString = (function () {
    const stage = document.getElementById("sections-stage");
    const svg = document.getElementById("scroll-string-svg");
    const trackPath = document.getElementById("scroll-track-path");
    const impulseGroup = document.getElementById("scroll-impulse-group");

    const SEGMENT_COUNT = 10;
    const impulseSegs = [];
    let totalLen = 0;
    let currentProgress = 0;
    let targetProgress = 0;
    let rafId = null;

    for (let i = 0; i < SEGMENT_COUNT; i++) {
      const seg = document.createElementNS("http://www.w3.org/2000/svg", "path");
      seg.setAttribute("fill", "none");
      seg.setAttribute("stroke-linecap", "round");
      impulseGroup.appendChild(seg);
      impulseSegs.push(seg);
    }

    function buildPathData(w, h) {
      const isNarrow = w < 640;
      const centerX = w * 0.5;
      const amp = isNarrow ? Math.min(w * 0.34, 150) : Math.min(w * 0.39, 440);
      const stepCount = Math.max(5, Math.round(h / 460));
      const stepY = h / stepCount;

      let d = `M ${centerX.toFixed(1)} 0`;
      let prevX = centerX;
      let prevY = 0;

      for (let i = 1; i <= stepCount; i++) {
        const y = i * stepY;
        const dir = i % 2 === 1 ? 1 : -1;
        // Gently weave side to side down the page
        const targetX = i === stepCount ? centerX : centerX + dir * amp * (0.72 + (i % 3) * 0.12);
        const cp1x = prevX;
        const cp1y = prevY + stepY * 0.48;
        const cp2x = targetX;
        const cp2y = y - stepY * 0.48;
        d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${targetX.toFixed(1)} ${y.toFixed(1)}`;
        prevX = targetX;
        prevY = y;
      }
      return d;
    }

    function getImpulsePalette() {
      if (darkModeQuery.matches) {
        return { start: [95, 168, 245], end: [200, 234, 255] };
      }
      return { start: [4, 102, 200], end: [95, 168, 245] };
    }

    function renderProgress(p) {
      if (!totalLen || !document.body.classList.contains("view-home")) return;

      if (reducedMotionQuery.matches) {
        trackPath.style.strokeDasharray = "none";
        trackPath.style.strokeDashoffset = "0";
        impulseSegs.forEach((seg) => (seg.style.opacity = "0"));
        return;
      }

      const clamped = Math.max(0, Math.min(1, p));
      const head = clamped * totalLen;

      // Faint scrolled-past track (NO guide line ahead of head)
      trackPath.style.strokeDasharray = `${totalLen} ${totalLen}`;
      trackPath.style.strokeDashoffset = `${totalLen - head}`;

      // Trailing 12% neon fading impulse leading right up to `head` (NO dot at tip)
      const tailLen = Math.max(110, Math.min(340, totalLen * 0.12));
      const segLen = tailLen / SEGMENT_COUNT;
      const { start, end } = getImpulsePalette();

      for (let i = 0; i < SEGMENT_COUNT; i++) {
        const seg = impulseSegs[i];
        // i=0 is farthest behind (faint), i=SEGMENT_COUNT-1 touches `head` (brightest)
        const t = (i + 1) / SEGMENT_COUNT;
        const segEnd = head - (SEGMENT_COUNT - 1 - i) * segLen;
        const segStart = Math.max(0, segEnd - segLen * 1.35);
        const visibleLen = Math.max(0, segEnd - segStart);

        if (visibleLen <= 0.5 || head <= 1) {
          seg.style.opacity = "0";
          continue;
        }

        const r = Math.round(start[0] + (end[0] - start[0]) * t);
        const g = Math.round(start[1] + (end[1] - start[1]) * t);
        const b = Math.round(start[2] + (end[2] - start[2]) * t);

        seg.setAttribute("stroke", `rgb(${r}, ${g}, ${b})`);
        seg.setAttribute("stroke-width", (1.8 + t * 1.6).toFixed(2));
        seg.style.opacity = (t * t * 0.95).toFixed(3);
        seg.style.strokeDasharray = `${visibleLen} ${totalLen + visibleLen}`;
        seg.style.strokeDashoffset = `${-segStart}`;
      }
    }

    function computeTargetProgress() {
      const rect = stage.getBoundingClientRect();
      const viewH = window.innerHeight || 800;
      // Start drawing smoothly once the top of the sections stage enters the lower half of the viewport
      const startOffset = viewH * 0.72;
      const totalScrollable = Math.max(1, rect.height - viewH * 0.25);
      const progressed = startOffset - rect.top;
      return Math.max(0, Math.min(1, progressed / totalScrollable));
    }

    function tick() {
      const diff = targetProgress - currentProgress;
      if (Math.abs(diff) > 0.0005) {
        currentProgress += diff * 0.14;
        renderProgress(currentProgress);
        rafId = requestAnimationFrame(tick);
      } else {
        currentProgress = targetProgress;
        renderProgress(currentProgress);
        rafId = null;
      }
    }

    function onScroll() {
      if (!document.body.classList.contains("view-home") || reducedMotionQuery.matches) return;
      targetProgress = computeTargetProgress();
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    }

    function rebuild() {
      if (!document.body.classList.contains("view-home")) return;
      const w = Math.max(300, stage.clientWidth);
      const h = Math.max(600, stage.scrollHeight);
      svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
      const d = buildPathData(w, h);
      trackPath.setAttribute("d", d);
      impulseSegs.forEach((seg) => seg.setAttribute("d", d));
      totalLen = trackPath.getTotalLength();

      targetProgress = computeTargetProgress();
      currentProgress = targetProgress;
      renderProgress(currentProgress);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", () => rebuild(), { passive: true });
    darkModeQuery.addEventListener("change", () => renderProgress(currentProgress));
    reducedMotionQuery.addEventListener("change", () => rebuild());

    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(() => {
        if (document.body.classList.contains("view-home")) {
          rebuild();
        }
      });
      ro.observe(stage);
    }

    return { rebuild };
  })();

  /* ---------- Boot ---------- */
  populateContent();
  applyRoute(getRouteFromHash(), { scrollTop: false });
  startTypingCycle();
  loadGitHubRepos();
  scrollString.rebuild();
})();
