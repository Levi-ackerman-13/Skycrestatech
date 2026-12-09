// CONFIGURATION: add the official SkyCresta Technologies enquiry email before launch.
const CONTACT_EMAIL = "YOUR-ENQUIRY-EMAIL@example.com";

// Progressive-enhancement reveal marker.
document.documentElement.classList.add("js-anim");

// Scroll progress hairline & header elevation.
const progressBar = document.querySelector(".scroll-progress");
const header = document.querySelector(".header");

const syncScroll = () => {
  const scrollY = window.scrollY;
  header?.classList.toggle("scrolled", scrollY > 12);
  if (progressBar) {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(100, (scrollY / max) * 100) : 0;
    progressBar.style.width = `${pct.toFixed(2)}%`;
  }
};
syncScroll();
window.addEventListener("scroll", syncScroll, { passive: true });

// Active page highlight in primary nav.
const currentFile = window.location.pathname.split("/").pop() || "index.html";
const pageMap = {
  "": "home",
  "index.html": "home",
  "about.html": "about",
  "services.html": "services",
  "additional-services.html": "additional-services",
  "industries.html": "industries",
  "contact.html": "contact"
};
const activePage = pageMap[currentFile];
if (activePage) {
  document.querySelectorAll(`.navlinks a[data-page="${activePage}"]`).forEach(link => {
    link.classList.add("active");
    link.setAttribute("aria-current", "page");
  });
}

// Mobile navigation drawer with synced ARIA state.
const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".navlinks");

const setNavOpen = open => {
  if (!nav || !toggle) return;
  nav.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", String(open));
};

toggle?.addEventListener("click", () => {
  setNavOpen(!nav?.classList.contains("open"));
});

nav?.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => setNavOpen(false));
});

// Dynamic copyright year.
document.querySelectorAll(".year").forEach(el => {
  el.textContent = new Date().getFullYear();
});

// Scroll-triggered section reveal.
const revealTargets = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && revealTargets.length) {
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
  );
  revealTargets.forEach(el => observer.observe(el));
} else {
  revealTargets.forEach(el => el.classList.add("is-visible"));
}

// Global Quick-Jump Command Palette (Ctrl+K / Cmd+K or button).
const quickJumpItems = [
  { title: "Home — Interactive Overview", desc: "Live blueprint, capabilities & scope builder", url: "index.html", badge: "Page" },
  { title: "Software Development", desc: "Custom websites, apps, portals & API integrations", url: "services.html#software", badge: "Service" },
  { title: "Digital Solutions & Automation", desc: "Workflow digitisation, forms, approvals & reporting", url: "services.html#digital", badge: "Service" },
  { title: "IT Consulting & Technology Solutions", desc: "Architecture, cloud planning & roadmap advisory", url: "services.html#consulting", badge: "Service" },
  { title: "Technical Staffing & Augmentation", desc: "Contract, contract-to-hire & dedicated engineers", url: "additional-services.html", badge: "Staffing" },
  { title: "Contract Staffing Model", desc: "Fixed-term specialists aligned to project milestones", url: "additional-services.html#models", badge: "Model" },
  { title: "About SkyCresta & Principles", desc: "Our mindset, values & 4-stage delivery approach", url: "about.html", badge: "Page" },
  { title: "Delivery Approach Timeline", desc: "Discover → Define → Develop → Deploy & evolve", url: "about.html#approach", badge: "Process" },
  { title: "Industries — Manufacturing", desc: "Operational dashboards, workflows & reporting", url: "industries.html#manufacturing", badge: "Industry" },
  { title: "Industries — Education", desc: "Institutional portals, digital forms & tools", url: "industries.html#education", badge: "Industry" },
  { title: "Industries — Retail & Commerce", desc: "Customer apps, integrations & automation", url: "industries.html#retail", badge: "Industry" },
  { title: "Industries — Infrastructure & Services", desc: "Project portals, docs & technology planning", url: "industries.html#infrastructure", badge: "Industry" },
  { title: "Start a Project Enquiry", desc: "Share your requirement with our team", url: "contact.html", badge: "Action" }
];

const cmdOverlay = document.createElement("div");
cmdOverlay.className = "cmd-overlay";
cmdOverlay.setAttribute("role", "dialog");
cmdOverlay.setAttribute("aria-modal", "true");
cmdOverlay.setAttribute("aria-label", "Quick jump navigation");
cmdOverlay.innerHTML = `
  <div class="cmd-dialog">
    <div class="cmd-head">
      <span>⌘ JUMP</span>
      <input class="cmd-input" type="search" placeholder="Search services, staffing models, industries or pages..." aria-label="Search site sections">
      <button class="cmd-close" type="button">ESC</button>
    </div>
    <div class="cmd-list" role="listbox"></div>
  </div>
`;
document.body.appendChild(cmdOverlay);

const cmdInput = cmdOverlay.querySelector(".cmd-input");
const cmdList = cmdOverlay.querySelector(".cmd-list");
const cmdClose = cmdOverlay.querySelector(".cmd-close");
let cmdIndex = 0;
let filteredItems = quickJumpItems;

const renderCmdList = query => {
  const q = query.trim().toLowerCase();
  filteredItems = quickJumpItems.filter(
    item => !q || item.title.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q) || item.badge.toLowerCase().includes(q)
  );
  cmdIndex = 0;

  if (!filteredItems.length) {
    cmdList.innerHTML = `<div class="cmd-empty">No matching sections. Try "software", "staffing", "education", or "contact".</div>`;
    return;
  }

  cmdList.innerHTML = filteredItems
    .map(
      (item, idx) => `
        <a class="cmd-item${idx === 0 ? " is-focused" : ""}" href="${item.url}" data-idx="${idx}">
          <div class="cmd-item-main">
            <strong>${item.title}</strong>
            <small>${item.desc}</small>
          </div>
          <span class="cmd-badge">${item.badge}</span>
        </a>
      `
    )
    .join("");
};

const openCmd = () => {
  setNavOpen(false);
  renderCmdList("");
  cmdInput.value = "";
  cmdOverlay.classList.add("open");
  requestAnimationFrame(() => cmdInput.focus());
};

const closeCmd = () => {
  cmdOverlay.classList.remove("open");
};

document.querySelectorAll(".cmd-trigger").forEach(btn => btn.addEventListener("click", openCmd));
cmdClose?.addEventListener("click", closeCmd);
cmdOverlay.addEventListener("click", e => {
  if (e.target === cmdOverlay) closeCmd();
});

cmdInput?.addEventListener("input", () => renderCmdList(cmdInput.value));
cmdInput?.addEventListener("keydown", e => {
  const items = cmdList.querySelectorAll(".cmd-item");
  if (!items.length) return;
  if (e.key === "ArrowDown") {
    e.preventDefault();
    cmdIndex = (cmdIndex + 1) % items.length;
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    cmdIndex = (cmdIndex - 1 + items.length) % items.length;
  } else if (e.key === "Enter") {
    e.preventDefault();
    items[cmdIndex]?.click();
    return;
  }
  items.forEach((el, i) => el.classList.toggle("is-focused", i === cmdIndex));
  items[cmdIndex]?.scrollIntoView({ block: "nearest" });
});

document.addEventListener("keydown", e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    cmdOverlay.classList.contains("open") ? closeCmd() : openCmd();
  } else if (e.key === "Escape") {
    if (cmdOverlay.classList.contains("open")) closeCmd();
    if (nav?.classList.contains("open")) {
      setNavOpen(false);
      toggle?.focus();
    }
  }
});

// Hero Constellation Canvas (respects reduced motion).
const canvas = document.getElementById("heroCanvas");
const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (canvas && !prefersReduced) {
  const ctx = canvas.getContext("2d");
  let width = 0;
  let height = 0;
  const pointer = { x: -999, y: -999 };
  const nodeCount = window.innerWidth < 760 ? 22 : 42;
  const nodes = Array.from({ length: nodeCount }, () => ({
    x: Math.random(),
    y: Math.random(),
    vx: (Math.random() - 0.5) * 0.00035,
    vy: (Math.random() - 0.5) * 0.00035,
    r: 1.4 + Math.random() * 1.4
  }));

  const resize = () => {
    const rect = canvas.parentElement.getBoundingClientRect();
    width = canvas.width = rect.width;
    height = canvas.height = rect.height;
  };
  resize();
  window.addEventListener("resize", resize, { passive: true });

  canvas.parentElement.addEventListener("mousemove", e => {
    const rect = canvas.getBoundingClientRect();
    pointer.x = e.clientX - rect.left;
    pointer.y = e.clientY - rect.top;
  });
  canvas.parentElement.addEventListener("mouseleave", () => {
    pointer.x = -999;
    pointer.y = -999;
  });

  const draw = () => {
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      a.x += a.vx;
      a.y += a.vy;
      if (a.x < 0 || a.x > 1) a.vx *= -1;
      if (a.y < 0 || a.y > 1) a.vy *= -1;

      const ax = a.x * width;
      const ay = a.y * height;

      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const bx = b.x * width;
        const by = b.y * height;
        const dist = Math.hypot(ax - bx, ay - by);
        if (dist < 145) {
          ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - dist / 145) * 0.22})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(ax, ay);
          ctx.lineTo(bx, by);
          ctx.stroke();
        }
      }

      const pDist = Math.hypot(ax - pointer.x, ay - pointer.y);
      if (pDist < 180) {
        ctx.strokeStyle = `rgba(245, 158, 11, ${(1 - pDist / 180) * 0.38})`;
        ctx.beginPath();
        ctx.moveTo(ax, ay);
        ctx.lineTo(pointer.x, pointer.y);
        ctx.stroke();
      }

      ctx.fillStyle = "rgba(155, 226, 255, 0.72)";
      ctx.beginPath();
      ctx.arc(ax, ay, a.r, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(draw);
  };
  requestAnimationFrame(draw);
}

// Hero Interactive Blueprint Switcher.
const bpData = {
  software: {
    tag: "01 / SOFTWARE ENGINEERING",
    title: "Software Development",
    desc: "Purpose-built websites, custom web applications, enterprise portals and management dashboards tailored around your workflow.",
    pills: ["Custom Web Apps", "Enterprise Portals", "API Integrations", "Ongoing Maintenance"],
    href: "services.html#software",
    service: "Software Development"
  },
  digital: {
    tag: "02 / BUSINESS TRANSFORMATION",
    title: "Digital Solutions & Automation",
    desc: "Convert repetitive manual spreadsheets and paper sign-offs into connected, automated digital workflows and live reporting.",
    pills: ["Workflow Digitisation", "Forms & Approvals", "Live Dashboards", "Cloud Business Tools"],
    href: "services.html#digital",
    service: "Digital Solutions & Automation"
  },
  consulting: {
    tag: "03 / TECHNOLOGY ADVISORY",
    title: "IT Consulting & Strategy",
    desc: "Evaluate options objectively and chart a practical technology roadmap aligned with your budget, scale and operations.",
    pills: ["IT Strategy & Roadmap", "Cloud & Architecture", "Network Solutions", "Delivery Coordination"],
    href: "services.html#consulting",
    service: "IT Consulting & Technology Solutions"
  },
  staffing: {
    tag: "04 / RESOURCE AUGMENTATION",
    title: "Technical Staffing",
    desc: "Extend your engineering capacity quickly with vetted technical professionals via contract, contract-to-hire or dedicated models.",
    pills: ["Contract Staffing", "Contract-to-Hire", "Team Augmentation", "Screening & Payroll"],
    href: "additional-services.html",
    service: "Technical Staffing & Team Augmentation"
  }
};

const bpTabs = document.querySelectorAll(".bp-tab");
if (bpTabs.length) {
  const bpTag = document.getElementById("bpTag");
  const bpTitle = document.getElementById("bpTitle");
  const bpDesc = document.getElementById("bpDesc");
  const bpPills = document.getElementById("bpPills");
  const bpExplore = document.getElementById("bpExplore");
  const bpScope = document.getElementById("bpScope");

  bpTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      const key = tab.dataset.pillar;
      const item = bpData[key];
      if (!item) return;

      bpTabs.forEach(t => {
        t.classList.toggle("is-active", t === tab);
        t.setAttribute("aria-selected", String(t === tab));
      });

      bpTag.textContent = item.tag;
      bpTitle.textContent = item.title;
      bpDesc.textContent = item.desc;
      bpPills.innerHTML = item.pills.map(p => `<span>${p}</span>`).join("");
      bpExplore.href = item.href;
      bpScope.href = `contact.html?service=${encodeURIComponent(item.service)}`;
    });
  });
}

// Bento Card Pointer Glow.
document.querySelectorAll(".bento-card").forEach(card => {
  card.addEventListener("mousemove", e => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - r.left}px`);
    card.style.setProperty("--my", `${e.clientY - r.top}px`);
  });
});

// Home Interactive Process Rail.
const processStages = {
  understand: {
    index: "STAGE 01 / DISCOVERY",
    title: "Map the real operational bottleneck first.",
    desc: "Before recommending any tool or codebase, we study how your team actually operates, where information stalls, and what measurable outcome matters most.",
    checks: ["Stakeholder Discovery", "Workflow Mapping", "Constraint Analysis"],
    img: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1400&q=85",
    alt: "Team collaborating around a table"
  },
  shape: {
    index: "STAGE 02 / ARCHITECTURE",
    title: "Design a fit-for-purpose blueprint.",
    desc: "We translate business goals into clear system scope, user flows, and pragmatic technical architecture—avoiding unnecessary complexity.",
    checks: ["Solution Blueprint", "Scope & Milestones", "UX & Data Structure"],
    img: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1400&q=85",
    alt: "Modern glass-walled architectural workspace"
  },
  deliver: {
    index: "STAGE 03 / EXECUTION",
    title: "Engineer, launch and evolve cleanly.",
    desc: "We build in structured milestones, test against real-world edge cases, deploy smoothly, and support ongoing enhancements as your business grows.",
    checks: ["Iterative Engineering", "Quality Assurance", "Post-Launch Evolution"],
    img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=85",
    alt: "Software engineer working on code"
  }
};

const processTabs = document.querySelectorAll(".process-tab");
if (processTabs.length) {
  const pIdx = document.getElementById("processIndex");
  const pTitle = document.getElementById("processTitle");
  const pDesc = document.getElementById("processDesc");
  const pChecks = document.getElementById("processChecks");
  const pImg = document.getElementById("processImg");

  processTabs.forEach(btn => {
    btn.addEventListener("click", () => {
      const stage = processStages[btn.dataset.stage];
      if (!stage) return;
      processTabs.forEach(b => b.classList.toggle("is-active", b === btn));
      pIdx.textContent = stage.index;
      pTitle.textContent = stage.title;
      pDesc.textContent = stage.desc;
      pChecks.innerHTML = stage.checks.map(c => `<span>${c}</span>`).join("");
      pImg.src = stage.img;
      pImg.alt = stage.alt;
    });
  });
}

// Home Interactive Scope-to-Enquiry Builder.
const scopeShell = document.querySelector(".scope-shell");
if (scopeShell) {
  const goalMap = {
    software: {
      service: "Software Development",
      title: "Custom Software & Portal Blueprint",
      summary: "Designed around your internal workflows and customer touchpoints with clean maintainability.",
      deliverables: "Architecture + UI + Core Build",
      approach: "Milestone-based project delivery",
      guideHref: "services.html#software"
    },
    automation: {
      service: "Digital Solutions & Automation",
      title: "Workflow Digitisation Blueprint",
      summary: "Replaces manual spreadsheets and email approvals with structured digital forms and dashboards.",
      deliverables: "Process Audit + Digital Workflows",
      approach: "Phased operational rollout",
      guideHref: "services.html#digital"
    },
    consulting: {
      service: "IT Consulting & Technology Solutions",
      title: "Technology Roadmap & Advisory Blueprint",
      summary: "Objective system evaluation, cloud/infrastructure planning, and implementation governance.",
      deliverables: "Stack Evaluation + Execution Plan",
      approach: "Consulting-led advisory",
      guideHref: "services.html#consulting"
    },
    staffing: {
      service: "Technical Staffing & Team Augmentation",
      title: "Flexible Engineering Capacity Blueprint",
      summary: "Screened technical specialists integrated into your sprints under clear contract or contract-to-hire terms.",
      deliverables: "Vetted Candidates + Onboarding",
      approach: "Contract / Augmentation",
      guideHref: "additional-services.html"
    }
  };

  const stageMap = {
    explore: { label: "Discovery & scoping", note: "We start with a structured discovery call to frame requirements and options." },
    ready: { label: "Ready to build", note: "We move directly into scope confirmation, architecture and milestone kickoff." },
    scale: { label: "Scaling / optimising", note: "We assess your active systems or team gaps and plug in targeted improvements." }
  };

  let activeGoal = "software";
  let activeStage = "explore";

  const updateScope = () => {
    const g = goalMap[activeGoal];
    const s = stageMap[activeStage];
    document.getElementById("scopeTitle").textContent = g.title;
    document.getElementById("scopeSummary").textContent = `${g.summary} ${s.note}`;
    document.getElementById("scopeServiceVal").textContent = g.service;
    document.getElementById("scopeDeliverVal").textContent = g.deliverables;
    document.getElementById("scopeModeVal").textContent = g.approach;
    document.getElementById("scopeStageVal").textContent = s.label;

    const contextText = `Goal: ${g.title} | Current stage: ${s.label}. Please share next steps for scoping.`;
    document.getElementById("scopeStartBtn").href = `contact.html?service=${encodeURIComponent(g.service)}&context=${encodeURIComponent(contextText)}`;
    document.getElementById("scopeLearnBtn").href = g.guideHref;
  };

  scopeShell.querySelectorAll("[data-goal]").forEach(chip => {
    chip.addEventListener("click", () => {
      activeGoal = chip.dataset.goal;
      scopeShell.querySelectorAll("[data-goal]").forEach(c => c.classList.toggle("is-selected", c === chip));
      updateScope();
    });
  });

  scopeShell.querySelectorAll("[data-stage-pick]").forEach(chip => {
    chip.addEventListener("click", () => {
      activeStage = chip.dataset.stagePick;
      scopeShell.querySelectorAll("[data-stage-pick]").forEach(c => c.classList.toggle("is-selected", c === chip));
      updateScope();
    });
  });

  updateScope();
}

// Services Sticky Sub-Nav Active Highlight on Scroll.
const subNavLinks = document.querySelectorAll(".service-subnav-inner a");
if (subNavLinks.length && "IntersectionObserver" in window) {
  const sections = [...subNavLinks]
    .map(a => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  const spy = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = `#${entry.target.id}`;
          subNavLinks.forEach(a => a.classList.toggle("is-current", a.getAttribute("href") === id));
        }
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );
  sections.forEach(sec => spy.observe(sec));
}

// Additional Services Engagement Model Filter/Highlight.
const comparePills = document.querySelectorAll(".compare-pill");
if (comparePills.length) {
  const models = document.querySelectorAll(".staff-model");
  comparePills.forEach(pill => {
    pill.addEventListener("click", () => {
      const target = pill.dataset.model;
      comparePills.forEach(p => p.classList.toggle("is-active", p === pill));
      models.forEach(m => {
        const match = target !== "all" && m.dataset.model === target;
        m.classList.toggle("is-highlighted", match);
        if (match) m.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    });
  });
}

// Contact Form: URL Pre-fill, Copy Brief, & Validation.
const form = document.getElementById("contactForm");
if (form) {
  const params = new URLSearchParams(window.location.search);
  const serviceParam = params.get("service");
  const contextParam = params.get("context");
  const selectEl = form.querySelector('select[name="service"]');
  const msgEl = form.querySelector('textarea[name="message"]');
  const prefillBanner = document.getElementById("prefillBanner");
  const prefillText = document.getElementById("prefillText");

  if (serviceParam && selectEl) {
    const matchOption = [...selectEl.options].find(opt => opt.text.toLowerCase() === serviceParam.toLowerCase());
    if (matchOption) {
      selectEl.value = matchOption.value;
      if (prefillBanner && prefillText) {
        prefillText.textContent = `Pre-selected: ${matchOption.text}`;
        prefillBanner.classList.add("is-shown");
      }
    }
  }

  if (contextParam && msgEl && !msgEl.value) {
    msgEl.value = contextParam;
  }

  document.getElementById("clearPrefill")?.addEventListener("click", () => {
    if (selectEl) selectEl.selectedIndex = 0;
    if (msgEl) msgEl.value = "";
    prefillBanner?.classList.remove("is-shown");
  });

  const buildBriefText = () => {
    const d = new FormData(form);
    return [
      `Name: ${d.get("name") || "Not provided"}`,
      `Email: ${d.get("email") || "Not provided"}`,
      `Phone: ${d.get("phone") || "Not provided"}`,
      `Company: ${d.get("company") || "Not provided"}`,
      `Service: ${d.get("service") || "Not selected"}`,
      "",
      "Requirement:",
      `${d.get("message") || ""}`
    ].join("\n");
  };

  document.getElementById("copyBriefBtn")?.addEventListener("click", async () => {
    const status = document.getElementById("formStatus");
    if (!status) return;
    try {
      await navigator.clipboard.writeText(buildBriefText());
      status.className = "form-status is-success";
      status.textContent = "Enquiry summary copied to your clipboard.";
    } catch {
      status.className = "form-status is-error";
      status.textContent = "Clipboard access unavailable in this browser.";
    }
  });

  form.addEventListener("submit", e => {
    e.preventDefault();
    const status = document.getElementById("formStatus");
    if (!status) return;
    status.className = "form-status";

    if (!form.reportValidity()) {
      status.textContent = "Please complete all required fields marked with *.";
      status.classList.add("is-error");
      return;
    }

    const d = new FormData(form);
    const name = String(d.get("name") || "").trim();
    const service = String(d.get("service") || "").trim();

    if (CONTACT_EMAIL.includes("YOUR-ENQUIRY-EMAIL")) {
      status.textContent = `Thank you${name ? `, ${name}` : ""}. Your ${service || "project"} brief is validated and ready (you can also copy it or configure the live email target in script.js).`;
      status.classList.add("is-success");
      return;
    }

    const subject = encodeURIComponent(`Website enquiry — ${service}`);
    const body = encodeURIComponent(buildBriefText());
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    status.textContent = "Your email application should open with your enquiry details.";
    status.classList.add("is-success");
  });
}
