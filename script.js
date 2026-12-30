/* ==========================================================================
   Axis & Insights — Scroll Storytelling & Site Interactions
   Update SITE_CONFIG below with your live email, LinkedIn URL, and location.
   ========================================================================== */

const SITE_CONFIG = {
  companyName: "Axis & Insights",
  founderName: "Vikram Ramesh",
  email: "admin.axisandinsights@gmail.com",
  linkedinUrl: "https://www.linkedin.com/company/axisandinsights/",
  locationLabel: "India · Working across global time zones",
};

document.addEventListener("DOMContentLoaded", () => {
  applySiteConfig();
  initScrollStory();
  initNavigation();
  initScrollReveal();
  initServiceCards();
  initCoverageMap();
  initMetalCards();
  initFounderTabs();
  initFaq();
  initBriefForm();
});

function applySiteConfig() {
  const emailDisplay = document.getElementById("contactEmailDisplay");
  const contactLinkedin = document.getElementById("contactLinkedinLink");
  const yearEl = document.getElementById("currentYear");

  if (emailDisplay) {
    emailDisplay.textContent = SITE_CONFIG.email;
    emailDisplay.href = `mailto:${SITE_CONFIG.email}`;
  }
  if (contactLinkedin) {
    contactLinkedin.href = SITE_CONFIG.linkedinUrl;
  }
  const cardBackEmail = document.getElementById("cardBackEmail");
  if (cardBackEmail) {
    cardBackEmail.textContent = SITE_CONFIG.email;
  }
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

/* --------------------------------------------------------------------------
   Scroll-Driven Zoom Story (Globe -> Apartment -> Room -> Hands -> Screen)
   Uses smooth damped requestAnimationFrame for 60fps silky scrolling.
   -------------------------------------------------------------------------- */
function initScrollStory() {
  const track = document.getElementById("top");
  const header = document.getElementById("siteHeader");
  const frames = Array.from(document.querySelectorAll(".story-frame"));
  const captions = Array.from(document.querySelectorAll(".story-caption"));
  const railDots = Array.from(document.querySelectorAll(".rail-dot"));
  const progressBar = document.getElementById("storyProgressBar");
  const scrollCue = document.getElementById("scrollCue");

  if (!track || !frames.length) return;

  const totalScenes = frames.length; // 5 scenes (0..4)
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let targetProgress = 0;
  let currentProgress = 0;
  let activeScene = 0;
  let rafId = null;

  const computeTarget = () => {
    const rect = track.getBoundingClientRect();
    const scrollable = Math.max(track.offsetHeight - window.innerHeight, 1);
    targetProgress = Math.min(Math.max(-rect.top / scrollable, 0), 1);

    // Toggle header from transparent dark overlay -> crisp solid white
    if (header) {
      header.classList.toggle("is-over-dark", rect.bottom > 96);
    }
  };

  const render = (p) => {
    if (progressBar) {
      progressBar.style.width = `${(p * 100).toFixed(2)}%`;
    }

    if (scrollCue) {
      scrollCue.classList.toggle("is-hidden", p > 0.04);
    }

    // Continuous scene coordinate from 0 .. totalScenes - 1
    const sceneFloat = p * (totalScenes - 1);
    const nearest = Math.round(sceneFloat);

    if (nearest !== activeScene) {
      activeScene = nearest;
      captions.forEach((cap, idx) => {
        cap.classList.toggle("is-active", idx === activeScene);
      });
      railDots.forEach((dot, idx) => {
        dot.classList.toggle("is-active", idx === activeScene);
      });
    }

    // Crossfade & continuous zoom push-in per frame
    const fadeWindow = 0.58;
    frames.forEach((frame, i) => {
      const dist = sceneFloat - i; // 0 = perfectly centered on frame i

      let opacity = 0;
      if (i === 0 && dist <= 0) {
        opacity = 1;
      } else if (i === totalScenes - 1 && dist >= 0) {
        opacity = 1;
      } else if (dist >= -1 && dist <= 1) {
        opacity = Math.max(0, 1 - Math.abs(dist) / fadeWindow);
        // Smoothstep curve for cinematic dissolve
        opacity = opacity * opacity * (3 - 2 * opacity);
      }

      // Frame zooms smoothly from subtle pull-in (0.98..1.0) -> strong push (1.42)
      let scale = 1;
      if (!reduceMotion) {
        const zoomBias = Math.min(Math.max((dist + 0.5) / 1.0, 0), 1);
        scale = i === totalScenes - 1 ? 1 + zoomBias * 0.14 : 1 + zoomBias * 0.44;
      }

      frame.style.opacity = opacity.toFixed(3);
      frame.style.transform = `scale(${scale.toFixed(4)})`;
    });
  };

  const tick = () => {
    const diff = targetProgress - currentProgress;
    if (reduceMotion) {
      currentProgress = targetProgress;
    } else {
      currentProgress += diff * 0.16;
    }

    render(currentProgress);

    if (Math.abs(targetProgress - currentProgress) > 0.0005) {
      rafId = requestAnimationFrame(tick);
    } else {
      currentProgress = targetProgress;
      render(currentProgress);
      rafId = null;
    }
  };

  const onScroll = () => {
    computeTarget();
    if (!rafId) {
      rafId = requestAnimationFrame(tick);
    }
  };

  // Clickable chapter rail dots smoothly jump to exact frame position
  railDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const idx = Number(dot.dataset.jump);
      const scrollable = Math.max(track.offsetHeight - window.innerHeight, 1);
      const targetY = track.offsetTop + (idx / (totalScenes - 1)) * scrollable;
      window.scrollTo({ top: targetY, behavior: "smooth" });
    });
  });

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  computeTarget();
  currentProgress = targetProgress;
  render(currentProgress);
}

/* --------------------------------------------------------------------------
   Navigation & Mobile Drawer
   -------------------------------------------------------------------------- */
function initNavigation() {
  const menuToggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");
  const navLinks = Array.from(document.querySelectorAll(".primary-nav a"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const onScroll = () => {
    const pos = window.scrollY + 140;
    const atBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
    let current = "";
    sections.forEach((sec) => {
      if (sec.offsetTop <= pos) {
        current = sec.id;
      }
    });
    if (atBottom && sections.length) {
      current = sections[sections.length - 1].id;
    }
    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === `#${current}`);
    });
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
      const open = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!open));
      menuToggle.setAttribute("aria-label", open ? "Open menu" : "Close menu");
      mobileNav.hidden = open;
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open menu");
        mobileNav.hidden = true;
      });
    });
  }
}

/* --------------------------------------------------------------------------
   Subtle Editorial Reveal on Scroll
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
  );

  els.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   Services 4-Card Grid — Touch/Click & Keyboard Toggle Support
   (Desktop hover is handled cleanly in pure CSS)
   -------------------------------------------------------------------------- */
function initServiceCards() {
  const cards = document.querySelectorAll(".service-card");
  if (!cards.length) return;

  cards.forEach((card) => {
    const toggle = () => {
      const open = card.classList.toggle("is-open");
      card.setAttribute("aria-expanded", String(open));
    };

    card.addEventListener("click", () => {
      toggle();
    });

    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggle();
      }
    });
  });
}

/* --------------------------------------------------------------------------
   Interactive India & World Coverage Map
   Overlays calibrated city pins on the user-provided India & World PNG maps.
   -------------------------------------------------------------------------- */
function initCoverageMap() {
  const indiaSvg = document.getElementById("indiaMapSvg");
  const worldSvg = document.getElementById("worldMapSvg");
  const tabs = document.querySelectorAll(".coverage-tab");
  const labelEl = document.getElementById("mapViewLabel");
  const countEl = document.getElementById("mapViewCount");

  if (!indiaSvg || !worldSvg || !tabs.length) return;

  const SVG_NS = "http://www.w3.org/2000/svg";
  const el = (tag, attrs = {}) => {
    const node = document.createElementNS(SVG_NS, tag);
    Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, String(v)));
    return node;
  };

  // Calibrated pixel coordinates for assets/map-india.png (578 x 652)
  const indiaTier1 = [
    { name: "Delhi NCR", x: 163, y: 207, dx: 11, dy: 4, anchor: "start" },
    { name: "Mumbai", x: 108, y: 391, dx: -11, dy: 2, anchor: "end" },
    { name: "Pune", x: 122, y: 405, dx: 11, dy: 6, anchor: "start" },
    { name: "Hyderabad", x: 191, y: 438, dx: 11, dy: 4, anchor: "start" },
    { name: "Bengaluru", x: 180, y: 522, dx: -11, dy: 4, anchor: "end" },
    { name: "Chennai", x: 221, y: 524, dx: 11, dy: 4, anchor: "start" },
  ];

  const indiaTier2 = [
    { name: "Chandigarh", x: 154, y: 160, dx: 10, dy: 4, anchor: "start" },
    { name: "Jaipur", x: 142, y: 240, dx: -10, dy: 4, anchor: "end" },
    { name: "Lucknow", x: 222, y: 252, dx: 10, dy: 4, anchor: "start" },
    { name: "Patna", x: 287, y: 287, dx: 10, dy: 4, anchor: "start" },
    { name: "Ahmedabad", x: 98, y: 313, dx: -10, dy: 4, anchor: "end" },
    { name: "Indore", x: 147, y: 326, dx: 10, dy: 4, anchor: "start" },
    { name: "Surat", x: 104, y: 351, dx: -10, dy: 4, anchor: "end" },
    { name: "Nagpur", x: 197, y: 365, dx: 10, dy: 4, anchor: "start" },
    { name: "Bhubaneswar", x: 302, y: 396, dx: 10, dy: 4, anchor: "start" },
    { name: "Visakhapatnam", x: 264, y: 442, dx: 10, dy: 4, anchor: "start" },
    { name: "Coimbatore", x: 180, y: 556, dx: 10, dy: 4, anchor: "start" },
    { name: "Kochi", x: 166, y: 576, dx: -10, dy: 4, anchor: "end" },
  ];

  const buildIndiaLayer = (cities, id, labelClass) => {
    const g = el("g", { id, class: "map-city-group" });
    cities.forEach((c) => {
      const cg = el("g");
      cg.appendChild(el("circle", { cx: c.x, cy: c.y, r: 9, class: "city-ring" }));
      cg.appendChild(el("circle", { cx: c.x, cy: c.y, r: 4.8, class: "city-dot" }));
      const lbl = el("text", {
        x: c.x + c.dx,
        y: c.y + c.dy,
        "text-anchor": c.anchor,
        class: `city-label ${labelClass}`,
      });
      lbl.textContent = c.name;
      cg.appendChild(lbl);
      g.appendChild(cg);
    });
    return g;
  };

  const tier1Layer = buildIndiaLayer(indiaTier1, "indiaTier1Layer", "city-label-india");
  const tier2Layer = buildIndiaLayer(indiaTier2, "indiaTier2Layer", "city-label-tier2");
  indiaSvg.appendChild(tier1Layer);
  indiaSvg.appendChild(tier2Layer);

  // Calibrated pixel coordinates for assets/map-world.png (514 x 292 full view)
  const worldHubs = [
    { name: "Riyadh", x: 309, y: 149, r: "apac", dx: -7, dy: 12, anchor: "end" },
    { name: "Dubai", x: 321, y: 146, r: "apac", dx: 2, dy: -8, anchor: "middle" },
    { name: "Bangkok", x: 391, y: 165, r: "apac", dx: -6, dy: -6, anchor: "end" },
    { name: "Singapore", x: 396, y: 184, r: "apac", dx: -8, dy: 3, anchor: "end" },
    { name: "Jakarta", x: 404, y: 196, r: "apac", dx: 7, dy: 8, anchor: "start" },
    { name: "Seoul", x: 420, y: 124, r: "apac", dx: -7, dy: -8, anchor: "end" },
    { name: "Tokyo", x: 436, y: 124, r: "apac", dx: 8, dy: 2, anchor: "start" },
    { name: "Sydney", x: 454, y: 240, r: "apac", dx: -8, dy: 3, anchor: "end" },

    { name: "San Francisco", x: 72, y: 123, r: "euna", dx: 7, dy: 3, anchor: "start" },
    { name: "Toronto", x: 132, y: 108, r: "euna", dx: -2, dy: -9, anchor: "middle" },
    { name: "New York", x: 141, y: 117, r: "euna", dx: 7, dy: 7, anchor: "start" },
    { name: "London", x: 243, y: 95, r: "euna", dx: -8, dy: 2, anchor: "end" },
    { name: "Amsterdam", x: 252, y: 92, r: "euna", dx: 3, dy: -9, anchor: "start" },
    { name: "Frankfurt", x: 259, y: 98, r: "euna", dx: 8, dy: 4, anchor: "start" },
    { name: "Paris", x: 247, y: 104, r: "euna", dx: -6, dy: 13, anchor: "end" },
  ];

  const hubsG = el("g");
  const hubNodes = [];

  worldHubs.forEach((h) => {
    const hg = el("g", { "data-region": h.r });
    hg.appendChild(el("circle", { cx: h.x, cy: h.y, r: 6, class: "city-ring" }));
    hg.appendChild(el("circle", { cx: h.x, cy: h.y, r: 3.1, class: "world-hub-dot-amber" }));
    const lbl = el("text", {
      x: h.x + h.dx,
      y: h.y + h.dy,
      "text-anchor": h.anchor,
      class: "world-hub-label-real",
    });
    lbl.textContent = h.name;
    hg.appendChild(lbl);
    hubsG.appendChild(hg);
    hubNodes.push(hg);
  });

  worldSvg.appendChild(hubsG);

  const views = {
    tier1: {
      map: "india",
      label: "India · Tier-1 Metro Hubs",
      count: `${indiaTier1.length} metro cities`,
    },
    tier2: {
      map: "india",
      label: "India · Tier-2 & Tier-3 Growth Hubs",
      count: `${indiaTier2.length} emerging cities`,
    },
    apac: {
      map: "world",
      viewBox: "0 0 514 292",
      label: "APAC & Middle East Network",
      count: "8 key regional hubs",
    },
    euna: {
      map: "world",
      viewBox: "0 0 514 292",
      label: "Europe & North America Corridors",
      count: "7 key regional hubs",
    },
  };

  const setRegion = (region) => {
    const cfg = views[region];
    if (!cfg) return;

    tabs.forEach((t) => {
      const active = t.dataset.region === region;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
    });

    if (labelEl) labelEl.textContent = cfg.label;
    if (countEl) countEl.textContent = cfg.count;

    if (cfg.map === "india") {
      worldSvg.classList.remove("is-active");
      indiaSvg.classList.add("is-active");
      tier1Layer.style.display = region === "tier1" ? "" : "none";
      tier2Layer.style.display = region === "tier2" ? "" : "none";
    } else {
      indiaSvg.classList.remove("is-active");
      worldSvg.classList.add("is-active");
      worldSvg.setAttribute("viewBox", cfg.viewBox);

      hubNodes.forEach((h) => {
        h.style.display = h.dataset.region === region ? "" : "none";
      });
    }
  };

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => setRegion(tab.dataset.region));
    tab.addEventListener("mouseenter", () => setRegion(tab.dataset.region));
  });

  setRegion("tier1");
}

/* --------------------------------------------------------------------------
   Floating Rotating 3D Brushed-Metal Founder Cards
   -------------------------------------------------------------------------- */
function initMetalCards() {
  const scene = document.getElementById("metalScene");
  const goldCard = document.getElementById("goldCard");
  const navyCard = document.getElementById("navyCard");

  if (!scene || !goldCard || !navyCard) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let hovering = false;
  let targetTiltX = 0;
  let targetTiltY = 0;
  let currentTiltX = 0;
  let currentTiltY = 0;
  let startTime = performance.now();

  const toggleFlip = () => {
    const flipped = navyCard.classList.toggle("is-flipped");
    navyCard.setAttribute("aria-pressed", String(flipped));
  };

  navyCard.addEventListener("click", toggleFlip);
  navyCard.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleFlip();
    }
  });

  scene.addEventListener("pointermove", (e) => {
    const rect = scene.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width; // 0..1
    const ny = (e.clientY - rect.top) / rect.height; // 0..1
    hovering = true;
    targetTiltY = (nx - 0.5) * 26;
    targetTiltX = (0.5 - ny) * 20;

    navyCard.style.setProperty("--glare-x", `${(nx * 100).toFixed(1)}%`);
    navyCard.style.setProperty("--glare-y", `${(ny * 100).toFixed(1)}%`);
    goldCard.style.setProperty("--glare-x", `${((1 - nx) * 100).toFixed(1)}%`);
    goldCard.style.setProperty("--glare-y", `${(ny * 100).toFixed(1)}%`);
  });

  scene.addEventListener("pointerleave", () => {
    hovering = false;
    targetTiltX = 0;
    targetTiltY = 0;
  });

  if (reduceMotion) return;

  const animate = (now) => {
    const t = (now - startTime) * 0.001;

    // Gentle ambient float & sway when idle (bounded inside container margin)
    const floatY = Math.sin(t * 0.9) * 6;
    const goldFloatY = Math.sin(t * 0.8 + 1.4) * 6;
    const idleRotY = Math.sin(t * 0.52) * 10;
    const idleRotX = Math.cos(t * 0.44) * 4;

    const goalX = hovering ? targetTiltX : idleRotX;
    const goalY = hovering ? targetTiltY : idleRotY;

    currentTiltX += (goalX - currentTiltX) * 0.08;
    currentTiltY += (goalY - currentTiltY) * 0.08;

    navyCard.style.transform =
      `translate3d(0, ${floatY.toFixed(2)}px, 44px) ` +
      `rotate(${(2 + currentTiltY * 0.1).toFixed(2)}deg) ` +
      `rotateX(${currentTiltX.toFixed(2)}deg) ` +
      `rotateY(${currentTiltY.toFixed(2)}deg)`;

    goldCard.style.transform =
      `translate3d(0, ${goldFloatY.toFixed(2)}px, -22px) ` +
      `rotate(${(-4 - currentTiltY * 0.1).toFixed(2)}deg) ` +
      `rotateX(${(currentTiltX * 0.65).toFixed(2)}deg) ` +
      `rotateY(${(currentTiltY * 0.68 + Math.sin(t * 0.55) * 3).toFixed(2)}deg)`;

    requestAnimationFrame(animate);
  };

  requestAnimationFrame(animate);
}

/* --------------------------------------------------------------------------
   Founder Tabs
   -------------------------------------------------------------------------- */
function initFounderTabs() {
  const tabs = document.querySelectorAll(".bio-tab");
  const panels = document.querySelectorAll(".bio-panel");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.bio;
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      panels.forEach((panel) => {
        panel.hidden = panel.dataset.panel !== target;
      });
    });
  });
}

/* --------------------------------------------------------------------------
   Accessible FAQ Accordion
   -------------------------------------------------------------------------- */
function initFaq() {
  const triggers = document.querySelectorAll(".faq-trigger");
  if (!triggers.length) return;

  triggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      const panelId = btn.getAttribute("aria-controls");
      const panel = document.getElementById(panelId);
      const isOpen = btn.getAttribute("aria-expanded") === "true";

      // Close other open panels for a clean, calm reading flow
      triggers.forEach((other) => {
        if (other !== btn) {
          other.setAttribute("aria-expanded", "false");
          const otherPanel = document.getElementById(other.getAttribute("aria-controls"));
          if (otherPanel) otherPanel.classList.remove("is-open");
        }
      });

      btn.setAttribute("aria-expanded", String(!isOpen));
      if (panel) panel.classList.toggle("is-open", !isOpen);
    });
  });
}

/* --------------------------------------------------------------------------
   Discovery Brief Builder
   -------------------------------------------------------------------------- */
function initBriefForm() {
  const form = document.getElementById("briefForm");
  const errorEl = document.getElementById("formError");
  const successEl = document.getElementById("briefSuccess");
  const previewEl = document.getElementById("briefPreview");
  const mailtoBtn = document.getElementById("mailtoBtn");
  const copyBtn = document.getElementById("copyBriefBtn");
  const resetBtn = document.getElementById("resetBriefBtn");
  const copyToast = document.getElementById("copyToast");

  if (!form || !successEl || !previewEl) return;

  let formattedBrief = "";

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("clientName").value.trim();
    const email = document.getElementById("clientEmail").value.trim();
    const company = document.getElementById("clientCompany").value.trim() || "Not specified";
    const focus = document.getElementById("researchFocus").value;
    const geography = document.getElementById("targetMarket").value.trim() || "To be discussed";
    const timeline = document.getElementById("timeline").value;
    const notes = document.getElementById("projectNotes").value.trim();

    if (!name || !email || !focus || !notes) {
      showError("Please complete your name, work email, primary objective, and brief context.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showError("Please enter a valid work email address.");
      return;
    }

    errorEl.hidden = true;

    const subject = `Research Inquiry: ${focus} | ${company !== "Not specified" ? company : name}`;
    formattedBrief = [
      `Hello ${SITE_CONFIG.founderName},`,
      "",
      `I would like to schedule a discovery call with ${SITE_CONFIG.companyName}.`,
      "",
      `Name: ${name}`,
      `Work Email: ${email}`,
      `Company: ${company}`,
      `Primary Objective: ${focus}`,
      `Target Geography: ${geography}`,
      `Timeline: ${timeline}`,
      "",
      "Commercial Question / Context:",
      notes,
    ].join("\n");

    previewEl.textContent = formattedBrief;
    mailtoBtn.href = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(formattedBrief)}`;

    form.hidden = true;
    successEl.hidden = false;
  });

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(formattedBrief);
        if (copyToast) {
          copyToast.hidden = false;
          setTimeout(() => (copyToast.hidden = true), 2600);
        }
      } catch {
        const range = document.createRange();
        range.selectNodeContents(previewEl);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
        if (copyToast) {
          copyToast.textContent = "Text selected — copy with Ctrl+C / Cmd+C";
          copyToast.hidden = false;
          setTimeout(() => {
            copyToast.hidden = true;
            copyToast.textContent = "Copied to clipboard";
          }, 3000);
        }
      }
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      successEl.hidden = true;
      form.hidden = false;
    });
  }

  function showError(msg) {
    errorEl.textContent = msg;
    errorEl.hidden = false;
  }
}
