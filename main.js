/* ==========================================================================
   RENDER ENGINE — reads SITE_DATA (data.js) and builds the page.
   You shouldn't need to edit this file. Edit data.js instead.
   ========================================================================== */

const SOCIAL_ICONS = {
  linkedin: `<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5.001 2.5 2.5 0 0 1 0-5.001ZM3 9h4v12H3V9Zm7 0h3.83v1.64h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.6c0-1.34-.02-3.06-1.87-3.06-1.87 0-2.16 1.46-2.16 2.96V21h-4V9Z"/></svg>`,
  github: `<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.1.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03a9.4 9.4 0 0 1 5 0c1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.69 0 3.85-2.34 4.7-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/></svg>`,
  mail: `<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M2 5.5A1.5 1.5 0 0 1 3.5 4h17A1.5 1.5 0 0 1 22 5.5v13a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 18.5v-13Zm2.2.5 7.8 6.1L19.8 6H4.2Zm15.8 1.7-7.35 5.76a1 1 0 0 1-1.23 0L4.07 7.7V18h15.93V7.7Z"/></svg>`,
  instagram: `<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M12 2c2.72 0 3.06.01 4.12.06 1.06.05 1.79.22 2.42.47.66.25 1.22.6 1.77 1.15.5.5.86 1.08 1.15 1.77.25.63.42 1.36.47 2.42.05 1.06.06 1.4.06 4.13s-.01 3.06-.06 4.12c-.05 1.06-.22 1.79-.47 2.42a4.9 4.9 0 0 1-1.15 1.77 4.9 4.9 0 0 1-1.77 1.15c-.63.25-1.36.42-2.42.47-1.06.05-1.4.06-4.12.06s-3.06-.01-4.13-.06c-1.06-.05-1.79-.22-2.42-.47a4.9 4.9 0 0 1-1.77-1.15 4.9 4.9 0 0 1-1.15-1.77c-.25-.63-.42-1.36-.47-2.42C2.01 15.06 2 14.72 2 12s.01-3.06.06-4.13c.05-1.06.22-1.79.47-2.42.25-.66.6-1.22 1.15-1.77A4.9 4.9 0 0 1 5.45.53C6.08.28 6.81.11 7.87.06 8.94.01 9.28 0 12 0Zm0 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 8.25a3.25 3.25 0 1 1 0-6.5 3.25 3.25 0 0 1 0 6.5ZM18 4.5a1.13 1.13 0 1 0 0 2.25 1.13 1.13 0 0 0 0-2.25Z"/></svg>`
};

function el(html) {
  const t = document.createElement("template");
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}

function onImgError(img, fallbackText) {
  img.onerror = null;
  const initials = (fallbackText || "?")
    .replace(/["“”]/g, "")
    .split(/\s+/)
    .filter(Boolean)
    .map(w => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#6e131f"/>
      <stop offset="1" stop-color="#300006"/>
    </linearGradient>
  </defs>
  <rect width="600" height="450" fill="url(#g)"/>
  <text x="300" y="225" font-family="Georgia, serif" font-size="120" fill="#ffffff"
        text-anchor="middle" dominant-baseline="middle">${initials}</text>
</svg>`;

  // Setting src (not replacing the element) means every existing CSS rule for
  // this image — object-fit, aspect-ratio, width/height, border-radius —
  // still applies, so the placeholder keeps the exact shape of the real photo.
  img.src = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

/* ---------------- Navbar ---------------- */
function renderNav() {
  document.querySelectorAll("[data-brand]").forEach(n => n.textContent = SITE_DATA.brand);
  const list = document.getElementById("nav-links");
  list.innerHTML = SITE_DATA.nav.map(n =>
    `<li class="nav-item"><a class="nav-link" href="${n.href}">${n.label}</a></li>`
  ).join("");
}

/* ---------------- CV download choices ---------------- */
function wireCvModal() {
  const modal = document.getElementById("cv-modal");
  const dialog = modal.querySelector('[role="dialog"]');
  const openButton = document.getElementById("cv-download");
  const closeButton = document.getElementById("close-cv-modal");
  const options = document.getElementById("cv-options");

  const close = () => {
    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    openButton.focus();
  };

  openButton.addEventListener("click", () => {
    options.replaceChildren();
    SITE_DATA.hero.cvOptions.forEach(option => {
      const link = document.createElement("a");
      link.className = "cv-option";
      link.href = option.file;
      link.target = "_blank";
      link.rel = "noopener";
      link.download = "";

      const label = document.createElement("span");
      label.textContent = option.label;
      const action = document.createElement("span");
      action.className = "cv-option-action";
      action.textContent = "Download PDF \u2192";

      link.append(label, action);
      options.appendChild(link);
    });

    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    closeButton.focus();
  });

  closeButton.addEventListener("click", close);
  modal.addEventListener("click", event => {
    if (event.target === modal) close();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && modal.classList.contains("show")) close();
  });

  dialog.addEventListener("keydown", event => {
    if (event.key !== "Tab") return;
    const focusable = dialog.querySelectorAll("a[href], button:not([disabled])");
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
}

/* ---------------- Hero ---------------- */
function renderHero() {
  const h = SITE_DATA.hero;
  document.getElementById("hero-greeting").textContent = h.greeting;
  document.getElementById("hero-name").textContent = h.name;
  document.getElementById("hero-role").textContent = h.role;
  const watermark = document.getElementById("hero-watermark");
  watermark.dataset.lightSrc = h.watermark;
  watermark.dataset.darkSrc = "assets/bg3.svg";
  watermark.src = document.documentElement.dataset.theme === "dark"
    ? watermark.dataset.darkSrc
    : watermark.dataset.lightSrc;

  const primary = document.getElementById("hero-primary-btn");
  primary.textContent = h.primaryButton.label + " ";
  primary.href = h.primaryButton.href;
  primary.insertAdjacentHTML("beforeend", '<span aria-hidden="true">&rarr;</span>');

  const secondary = document.getElementById("hero-secondary-btn");
  secondary.textContent = h.secondaryButton.label + " ";
  secondary.href = h.secondaryButton.href;
  secondary.insertAdjacentHTML("beforeend", '<span aria-hidden="true">&rarr;</span>');

  const tertiary = document.getElementById("hero-tertiary-btn");
  tertiary.textContent = h.tertiaryButton.label + " ";
  tertiary.href = h.tertiaryButton.href;
  tertiary.target = "_blank";
  tertiary.rel = "noopener noreferrer";
  tertiary.insertAdjacentHTML("beforeend", '<span aria-hidden="true">&rarr;</span>');

  const img = document.getElementById("hero-photo");
  img.dataset.lightSrc = h.photo;
  img.dataset.darkSrc = "assets/profil4.svg";
  img.src = document.documentElement.dataset.theme === "dark" ? img.dataset.darkSrc : img.dataset.lightSrc;
  img.alt = h.name;
  img.onerror = () => onImgError(img, h.name);
}

/* ---------------- Experience ---------------- */
function experienceItemMarkup(item, i) {
  const node = el(`
    <div class="timeline-item" data-reveal>
      <div class="timeline-item-marker"><span class="timeline-dot"></span></div>
      <div class="timeline-item-content">
        <span class="timeline-year">${item.year}</span>
        <h4 class="exp-company">${item.company}</h4>
        <p class="exp-role">${item.role}</p>
        <p class="exp-desc">${item.description}</p>
      </div>
    </div>
  `);
  node.style.setProperty("--reveal-delay", `${(i % 5) * 90}ms`);
  return node;
}

function renderExperienceGroup(containerId, category, emptyText) {
  const wrap = document.getElementById(containerId);
  wrap.innerHTML = "";
  const items = SITE_DATA.experience.filter(e => e.category === category);

  if (items.length === 0) {
    wrap.appendChild(el(`<p class="text-muted cert-empty">${emptyText}</p>`));
    return;
  }

  items.forEach((item, i) => wrap.appendChild(experienceItemMarkup(item, i)));
}

function renderExperience() {
  renderExperienceGroup("work-experience-timeline", "work", "No work experience added yet — add one in data.js.");
  renderExperienceGroup("org-experience-timeline", "organizational", "No organizational experience added yet — add one in data.js.");
}

/* ---------------- Projects ---------------- */
function renderProjectGrid(containerId, category) {
  const container = document.getElementById(containerId);
  container.innerHTML = "";
  const items = SITE_DATA.projects.filter(p => p.category === category);

  if (items.length === 0) {
    container.appendChild(el(`<div class="col-12"><p class="text-muted">No projects added yet — add one in data.js.</p></div>`));
    return;
  }

  items.forEach((p, i) => {
    const card = el(`
      <div class="col-12 col-sm-6 col-lg-4" data-reveal>
        <button type="button" class="project-card">
          <div class="project-thumb">
            <img alt="${p.title}">
          </div>
          <div class="project-meta">
            <div>
              <h4 class="project-title">${p.title}</h4>
              <p class="project-type">${p.type}</p>
            </div>
            <div class="project-bottom">
              <span class="project-year">${p.year}</span>
              <span class="project-arrow" aria-hidden="true">&rarr;</span>
            </div>
          </div>
        </button>
      </div>
    `);
    card.style.setProperty("--reveal-delay", `${(i % 6) * 70}ms`);
    const img = card.querySelector("img");
    const firstImage = (p.images && p.images[0]) || p.image;
    img.src = firstImage;
    img.onerror = () => onImgError(img, p.title);
    card.querySelector(".project-card").addEventListener("click", () => openProjectModal(p));
    container.appendChild(card);
  });
}

/* ---------------- About ---------------- */
function renderAbout() {
  const a = SITE_DATA.about;

  // Photo
  const img = document.getElementById("about-photo");
  img.dataset.lightSrc = a.photo;
  img.dataset.darkSrc = a.darkPhoto || a.photo;
  img.src = document.documentElement.dataset.theme === "dark"
    ? img.dataset.darkSrc
    : img.dataset.lightSrc;
  img.onerror = () => onImgError(img, SITE_DATA.hero.name);

  // Short introduction
  const p = document.getElementById("about-paragraphs");
  p.innerHTML = a.paragraphs
    .map(text => `<p>${text}</p>`)
    .join("");

  // Interest chips
  const interests = document.getElementById("about-interests");

  interests.innerHTML = a.interests
    .map(item => `<span class="about-interest">${item}</span>`)
    .join("");

  // Button
  const btn = document.getElementById("about-btn");
  btn.innerHTML = `${a.resumeButton.label} <span aria-hidden="true">→</span>`;
}

/* ---------------- About Modal ---------------- */

function openAboutModal() {
  const a = SITE_DATA.about;
  const modal = document.getElementById("about-modal");

  document.getElementById("about-who").textContent = a.details.who;
  document.getElementById("about-interests-detail").textContent = a.details.interests;
  document.getElementById("about-thinking").textContent = a.details.thinking;
  document.getElementById("about-learning").textContent = a.details.learning;

  const tags = document.getElementById("about-focus-tags");

  tags.innerHTML = a.focus
    .map(item => `<span class="about-focus-tag">${item}</span>`)
    .join("");

  modal.classList.add("show");
  document.body.classList.add("modal-open");
}

function wireAboutModal() {
  const modal = document.getElementById("about-modal");
  const btn = document.getElementById("about-btn");
  const closeBtn = document.getElementById("close-about-modal");

  if (!modal || !btn || !closeBtn) return;

  btn.addEventListener("click", openAboutModal);

  closeBtn.addEventListener("click", () => {
    modal.classList.remove("show");
    document.body.classList.remove("modal-open");
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.remove("show");
      document.body.classList.remove("modal-open");
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("show")) {
      modal.classList.remove("show");
      document.body.classList.remove("modal-open");
    }
  });
}

/* ---------------- Skills ---------------- */
function renderSkills() {
  const wrap = document.getElementById("skills-groups");
  wrap.innerHTML = "";
  SITE_DATA.skills.forEach((group, i) => {
    const node = el(`
      <div class="skill-group" data-reveal>
        <p class="skill-group-label">${group.group}</p>
        <div class="skill-chips">
          ${group.items.map(item => `<span class="skill-chip">${item}</span>`).join("")}
        </div>
      </div>
    `);
    node.style.setProperty("--reveal-delay", `${i * 90}ms`);
    wrap.appendChild(node);
  });
}

/* ---------------- Education ---------------- */
function renderEducation() {
  const e = SITE_DATA.education;
  const logo = document.getElementById("edu-logo");
  logo.src = e.logo;
  logo.onerror = () => onImgError(logo, e.school);
  document.getElementById("edu-school").textContent = e.school;
  document.getElementById("edu-program").textContent = e.program;
  document.getElementById("edu-period").textContent = e.period;
  document.getElementById("edu-gpa").textContent = e.gpa;
}

/* ---------------- Certifications & Honors / Awards ----------------
   Two independent data sets, sharing the same card markup + a single
   "view all" modal. `category` ("certification" | "honor") decides
   which data set feeds a given grid or modal render. */

function certCardMarkup(item, i) {
  const card = el(`
    <button type="button" class="cert-card">
      <img alt="${item.title}">
      ${item.type ? `<span class="cert-type-tag">${item.type}</span>` : ""}
      <span class="cert-title">${item.title}</span>
    </button>
  `);
  if (typeof i === "number") {
    card.setAttribute("data-reveal", "");
    card.style.setProperty("--reveal-delay", `${(i % 6) * 70}ms`);
  }
  const img = card.querySelector("img");
  img.src = item.image;
  img.onerror = () => onImgError(img, item.title);
  card.addEventListener("click", () => openCertLightbox(item));
  return card;
}

function certDataFor(category) {
  return category === "honor" ? SITE_DATA.honors : SITE_DATA.certifications;
}

function renderCertGroup(containerId, category, limit) {
  const wrap = document.getElementById(containerId);
  wrap.innerHTML = "";
  const items = certDataFor(category);

  if (items.length === 0) {
    const emptyText = category === "honor"
      ? "No honors or awards added yet — add one in data.js."
      : "No certifications added yet — add your BNSP or other competency certificates in data.js.";
    wrap.appendChild(el(`<p class="text-muted cert-empty">${emptyText}</p>`));
    return;
  }

  items.slice(0, limit).forEach((item, i) => wrap.appendChild(certCardMarkup(item, i)));
}

function openCertModal(category) {
  const modal = document.getElementById("cert-modal");
  const title = document.getElementById("cert-modal-title");
  const grid = document.getElementById("cert-modal-grid");
  const items = certDataFor(category);

  title.textContent = category === "honor" ? "All Honors & Awards" : "All Certifications";
  grid.innerHTML = "";

  if (items.length === 0) {
    grid.appendChild(el(`<p class="text-muted cert-empty">Nothing here yet.</p>`));
  } else {
    items.forEach(item => grid.appendChild(certCardMarkup(item)));
  }

  modal.classList.add("show");
}

/* ---------------- Certificate / honor image lightbox ---------------- */
function openCertLightbox(item) {
  const lightbox = document.getElementById("cert-lightbox");
  const img = document.getElementById("cert-lightbox-img");
  const caption = document.getElementById("cert-lightbox-caption");
  const link = document.getElementById("cert-lightbox-link");

  img.src = item.image;
  img.alt = item.title;
  img.onerror = () => onImgError(img, item.title);
  caption.textContent = item.title;

  if (item.link && item.link !== "#") {
    link.href = item.link;
    link.style.display = "inline-flex";
  } else {
    link.style.display = "none";
  }

  lightbox.classList.add("show");
}

function wireCertLightbox() {
  const lightbox = document.getElementById("cert-lightbox");
  document.getElementById("close-cert-lightbox").addEventListener("click", () => {
    lightbox.classList.remove("show");
  });
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) lightbox.classList.remove("show");
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") lightbox.classList.remove("show");
  });
}

/* ---------------- Project pop-out: carousel + caption ---------------- */
let projectCarouselState = { images: [], index: 0 };

function renderCarouselFrame() {
  const img = document.getElementById("project-carousel-img");
  const video = document.getElementById("project-carousel-video");
  const videoSource = document.getElementById("project-carousel-video-source");
  const dotsWrap = document.getElementById("carousel-dots");

  const { images, index } = projectCarouselState;
  const currentMedia = images[index];

  const isVideo = /\.(mp4|webm|ogg)$/i.test(currentMedia);

  // Reset previous media
  img.style.display = "none";
  video.style.display = "none";

  // Pause video whenever carousel changes
  video.pause();
  video.currentTime = 0;

  if (isVideo) {
    // ---------------- VIDEO ----------------
    video.style.display = "block";
    videoSource.src = currentMedia;
    video.load();

  } else {
    // ---------------- IMAGE ----------------
    img.style.display = "block";
    img.style.opacity = "0";

    window.setTimeout(() => {
      img.src = currentMedia;
      img.alt = "Project image";
      img.onerror = () => onImgError(img, "Project image");
      img.onload = () => {
        img.style.opacity = "1";
      };
    }, 0);
  }

  // ---------------- CAROUSEL DOTS ----------------
  dotsWrap.innerHTML = "";

  if (images.length > 1) {
    images.forEach((media, i) => {
      const mediaIsVideo = /\.(mp4|webm|ogg)$/i.test(media);

      const dot = el(`
        <button
          type="button"
          class="carousel-dot${i === index ? " active" : ""}"
          aria-label="${mediaIsVideo ? "Video" : "Image"} ${i + 1}">
        </button>
      `);

      dot.addEventListener("click", () => {
        projectCarouselState.index = i;
        renderCarouselFrame();
      });

      dotsWrap.appendChild(dot);
    });
  }

  // ---------------- NAVIGATION ----------------
  const multi = images.length > 1;

  document.getElementById("carousel-prev").style.display =
    multi ? "flex" : "none";

  document.getElementById("carousel-next").style.display =
    multi ? "flex" : "none";

  document
    .querySelector(".carousel-viewport")
    .classList.toggle("is-swipeable", multi);
}

function openProjectModal(project) {
  const modal = document.getElementById("project-modal");
  const images = (project.images && project.images.length ? project.images : [project.image]).filter(Boolean);
  projectCarouselState = { images, index: 0 };
  renderCarouselFrame();

  document.getElementById("project-modal-type").textContent = project.type || "";
  document.getElementById("project-modal-title").textContent = project.title;
  document.getElementById("project-modal-year").textContent = project.year || "";

  const captionEl = document.getElementById("project-modal-caption");
  if (project.caption && project.caption.trim()) {
    captionEl.textContent = project.caption;
    captionEl.classList.remove("is-placeholder");
  } else {
    captionEl.textContent = "Add a description for this project in data.js (the \"caption\" field) — what it is, your role, tools used, and the outcome.";
    captionEl.classList.add("is-placeholder");
  }

  const actions = document.getElementById("project-modal-actions");

  actions.innerHTML = "";

  if (project.links && project.links.length) {
    project.links.forEach(link => {
      if (!link.href || link.href === "#") return;

      const button = el(`
      <a
        class="btn-outline project-modal-link"
        href="${link.href}"
        target="_blank"
        rel="noopener noreferrer">
        ${link.label} →
      </a>
    `);

      actions.appendChild(button);
    });
  }

  modal.classList.add("show");
}

function wireProjectModal() {
  const modal = document.getElementById("project-modal");
  const viewport = document.querySelector(".carousel-viewport");

  document.getElementById("carousel-prev").addEventListener("click", () => {
    const { images, index } = projectCarouselState;
    projectCarouselState.index = (index - 1 + images.length) % images.length;
    renderCarouselFrame();
  });

  document.getElementById("carousel-next").addEventListener("click", () => {
    const { images, index } = projectCarouselState;
    projectCarouselState.index = (index + 1) % images.length;
    renderCarouselFrame();
  });

  // Swipe / drag support (touch and mouse) for the carousel image.
  let dragStartX = null;
  viewport.addEventListener("pointerdown", (e) => {
    if (projectCarouselState.images.length < 2) return;
    dragStartX = e.clientX;
  });
  viewport.addEventListener("pointerup", (e) => {
    if (dragStartX === null) return;
    const delta = e.clientX - dragStartX;
    dragStartX = null;
    if (Math.abs(delta) < 40) return; // treat as a tap, not a swipe
    if (delta < 0) {
      document.getElementById("carousel-next").click();
    } else {
      document.getElementById("carousel-prev").click();
    }
  });
  viewport.addEventListener("pointercancel", () => { dragStartX = null; });
  viewport.addEventListener("pointerleave", () => { dragStartX = null; });

  document.getElementById("close-project-modal").addEventListener("click", () => {
    modal.classList.remove("show");

    const video = document.getElementById("project-carousel-video");
    video.pause();
    video.currentTime = 0;
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.remove("show");

      const video = document.getElementById("project-carousel-video");
      video.pause();
      video.currentTime = 0;
    }
  });

  document.addEventListener("keydown", (e) => {
    if (!modal.classList.contains("show")) return;
    if (e.key === "Escape") modal.classList.remove("show");
    if (e.key === "ArrowLeft") document.getElementById("carousel-prev").click();
    if (e.key === "ArrowRight") document.getElementById("carousel-next").click();
  });
}

function wireCertModal() {
  const modal = document.getElementById("cert-modal");

  document.querySelectorAll("[data-open-modal]").forEach(btn => {
    btn.addEventListener("click", () => openCertModal(btn.dataset.category));
  });

  document.getElementById("close-cert-modal").addEventListener("click", () => {
    modal.classList.remove("show");
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("show");
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") modal.classList.remove("show");
  });
}

/* ---------------- Contact ---------------- */
function renderContact() {
  const c = SITE_DATA.contact;

  document.getElementById("contact-heading").textContent = c.heading;
  document.getElementById("contact-body").textContent = c.body;

  // Email
  const email = document.getElementById("contact-email");
  email.textContent = c.email;
  email.closest(".contact-item").href = "mailto:" + c.email;

  // LinkedIn
  const linkedin = document.getElementById("contact-linkedin");
  linkedin.textContent = c.linkedinLabel;
  linkedin.closest(".contact-item").href = c.linkedinHref;
  linkedin.closest(".contact-item").target = "_blank";
  linkedin.closest(".contact-item").rel = "noopener noreferrer";

  // GitHub
  const github = document.getElementById("contact-github");
  github.textContent = c.githubLabel;
  github.closest(".contact-item").href = c.githubHref;
  github.closest(".contact-item").target = "_blank";
  github.closest(".contact-item").rel = "noopener noreferrer";

  // Location
  document.getElementById("contact-location").textContent = c.location;
}

/* ---------------- Contact form (EmailJS) ----------------
   Sends the form straight to SITE_DATA.contact.email using EmailJS —
   no backend server required. Configure serviceId/templateId/publicKey
   in data.js (see the comment block above SITE_DATA.contact.emailjs). */
function wireContactForm() {
  const cfg = SITE_DATA.contact.emailjs || {};
  const form = document.getElementById("contact-form");
  const submitBtn = document.getElementById("cf-submit-btn");
  const submitLabel = document.getElementById("cf-submit-label");
  const status = document.getElementById("cf-status");
  const isConfigured = cfg.serviceId && cfg.templateId && cfg.publicKey
    && !String(cfg.serviceId).startsWith("YOUR_")
    && !String(cfg.templateId).startsWith("YOUR_")
    && !String(cfg.publicKey).startsWith("YOUR_");

  function setStatus(message, kind) {
    status.textContent = message;
    status.classList.remove("is-success", "is-error");
    if (kind) status.classList.add(kind === "success" ? "is-success" : "is-error");
  }

  if (typeof emailjs !== "undefined" && isConfigured) {
    emailjs.init({ publicKey: cfg.publicKey });
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    // Honeypot: if this hidden field got filled, it was a bot — silently drop.
    if (form.website.value.trim() !== "") {
      form.reset();
      return;
    }

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    if (!isConfigured) {
      setStatus(
        `Form belum tersambung ke EmailJS. Isi serviceId/templateId/publicKey di data.js, atau kirim manual ke ${SITE_DATA.contact.email}.`,
        "error"
      );
      return;
    }

    submitBtn.disabled = true;
    submitLabel.textContent = "Sending...";
    setStatus("", null);

    try {
      await emailjs.send(cfg.serviceId, cfg.templateId, {
        from_name: form.from_name.value.trim(),
        from_email: form.from_email.value.trim(),
        message: form.message.value.trim(),
        to_email: SITE_DATA.contact.email
      });
      setStatus("Thanks! Your message has been sent — I'll get back to you soon.", "success");
      form.reset();
    } catch (err) {
      console.error("EmailJS send failed:", err);
      setStatus(
        `Something went wrong sending your message. Please try again, or email me directly at ${SITE_DATA.contact.email}.`,
        "error"
      );
    } finally {
      submitBtn.disabled = false;
      submitLabel.textContent = "Send Message";
    }
  });
}

/* ---------------- Footer ---------------- */
function renderFooter() {
  const f = SITE_DATA.footer;

  document.getElementById("footer-tagline").innerHTML =
    f.tagline.map(l => `${l}`).join("<br>");

  document.getElementById("footer-nav").innerHTML =
    SITE_DATA.nav.map(n =>
      `<li><a href="${n.href}">${n.label}</a></li>`
    ).join("");

  const socials = document.getElementById("footer-socials");
  socials.innerHTML = "";

  f.socials.forEach(s => {
    socials.appendChild(el(`
      <a
        class="social-icon"
        href="${s.href}"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="${s.icon}">
        ${SOCIAL_ICONS[s.icon] || ""}
      </a>
    `));
  });

  document.getElementById("footer-copyright").textContent = f.copyright;
}

/* ---------------- Theme toggle ---------------- */
function wireThemeToggle() {
  const toggle = document.getElementById("theme-toggle");
  const root = document.documentElement;
  let activeTransition = null;

  const updateToggle = theme => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    toggle.setAttribute("aria-pressed", String(theme === "dark"));
    toggle.setAttribute("aria-label", `Switch to ${nextTheme} mode`);
    toggle.setAttribute("title", `Switch to ${nextTheme} mode`);

    const heroPhoto = document.getElementById("hero-photo");
    if (heroPhoto && heroPhoto.dataset.lightSrc && heroPhoto.dataset.darkSrc) {
      heroPhoto.src = theme === "dark" ? heroPhoto.dataset.darkSrc : heroPhoto.dataset.lightSrc;
    }

    const aboutPhoto = document.getElementById("about-photo");
    if (aboutPhoto && aboutPhoto.dataset.lightSrc && aboutPhoto.dataset.darkSrc) {
      aboutPhoto.src = theme === "dark" ? aboutPhoto.dataset.darkSrc : aboutPhoto.dataset.lightSrc;
    }

    const heroWatermark = document.getElementById("hero-watermark");
    if (heroWatermark && heroWatermark.dataset.lightSrc && heroWatermark.dataset.darkSrc) {
      heroWatermark.src = theme === "dark"
        ? heroWatermark.dataset.darkSrc
        : heroWatermark.dataset.lightSrc;
    }
  };

  const initialTheme = root.dataset.theme || "light";
  root.dataset.theme = initialTheme;
  updateToggle(initialTheme);

  toggle.addEventListener("click", () => {
    const theme = root.dataset.theme === "dark" ? "light" : "dark";
    const applyTheme = () => {
      root.dataset.theme = theme;
      updateToggle(theme);

      try {
        localStorage.setItem("kck-theme", theme);
      } catch (error) {
        console.warn("Unable to save the theme preference.", error);
      }
    };

    if (activeTransition) {
      const transition = activeTransition;
      activeTransition = null;
      transition.skipTransition();
      applyTheme();
      return;
    }

    const canAnimateTransition =
      typeof document.startViewTransition === "function" &&
      document.visibilityState === "visible" &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!canAnimateTransition) {
      applyTheme();
      return;
    }

    const transition = document.startViewTransition(applyTheme);
    activeTransition = transition;
    transition.finished.then(
      () => {
        if (activeTransition === transition) activeTransition = null;
      },
      () => {
        if (activeTransition === transition) activeTransition = null;
      }
    );
  });
}

/* ---------------- Mobile nav toggle ---------------- */
function wireMobileNav() {
  const toggle = document.getElementById("nav-toggle");
  const menu = document.getElementById("nav-links");
  toggle.addEventListener("click", () => {
    menu.classList.toggle("open");
    toggle.classList.toggle("open");
  });
  menu.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      menu.classList.remove("open");
      toggle.classList.remove("open");
    }
  });
}

/* ---------------- Scroll-spy: highlight active nav link ---------------- */
function wireScrollSpy() {
  const sections = SITE_DATA.nav
    .map(n => document.querySelector(n.href))
    .filter(Boolean);
  const links = () => Array.from(document.querySelectorAll("#nav-links a"));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = "#" + entry.target.id;
        links().forEach(l => l.classList.toggle("active", l.getAttribute("href") === id));
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });

  sections.forEach(s => observer.observe(s));
}

/* ---------------- Scroll-reveal: gentle fade/rise for cards & sections ---------------- */
function wireScrollReveal() {
  const targets = document.querySelectorAll("[data-reveal]");
  if (!targets.length) return;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -60px 0px" });

  targets.forEach(t => observer.observe(t));
}

/* ---------------- Scroll progress bar ---------------- */
function wireScrollProgress() {
  const bar = document.getElementById("scroll-progress");
  if (!bar) return;
  const update = () => {
    const scrollable = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const pct = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    bar.style.width = pct + "%";
  };
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
}

/* ---------------- Hero cursor spotlight (desktop only) ---------------- */
function wireHeroSpotlight() {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  const hero = document.querySelector(".hero");
  if (!hero) return;
  hero.addEventListener("pointermove", (e) => {
    const rect = hero.getBoundingClientRect();
    hero.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    hero.style.setProperty("--my", `${e.clientY - rect.top}px`);
  });
}

/* ---------------- Subtle 3D tilt on project & cert cards (desktop only) ---------------- */
function wireCardTilt() {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  document.querySelectorAll(".project-card, .cert-card").forEach(card => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width;
      const relY = (e.clientY - rect.top) / rect.height;
      const rotateY = (relX - 0.5) * 10;
      const rotateX = (relY - 0.5) * -10;
      card.style.transition = "transform 0.05s linear";
      card.style.transform = `perspective(700px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });
    card.addEventListener("pointerleave", () => {
      card.style.transition = "transform 0.4s ease";
      card.style.transform = "";
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderNav();
  renderHero();
  renderExperience();
  renderProjectGrid("dev-projects-grid", "development");
  renderProjectGrid("design-projects-grid", "design");
  renderAbout();
  renderSkills();
  renderEducation();
  renderCertGroup("certifications-grid", "certification", 3);
  renderCertGroup("honors-grid", "honor", 4);
  renderContact();
  wireContactForm();
  renderFooter();
  wireThemeToggle();
  wireMobileNav();
  wireScrollSpy();
  wireCvModal();
  wireCertModal();
  wireCertLightbox();
  wireProjectModal();
  wireAboutModal();
  wireScrollReveal();
  wireScrollProgress();
  wireHeroSpotlight();
  wireCardTilt();
});
