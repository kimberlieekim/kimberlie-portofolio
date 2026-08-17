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

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#6e131f"/>
        <stop offset="1" stop-color="#300006"/>
      </linearGradient>
    </defs>
    <rect width="400" height="400" fill="url(#g)"/>
    <text x="200" y="212" font-family="Georgia, serif" font-size="120" fill="#ffffff"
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
  const cv = document.getElementById("cv-download");
  cv.href = SITE_DATA.hero.cvFile;
}

/* ---------------- Hero ---------------- */
function renderHero() {
  const h = SITE_DATA.hero;
  document.getElementById("hero-greeting").textContent = h.greeting;
  document.getElementById("hero-name").textContent = h.name;
  document.getElementById("hero-role").textContent = h.role;
  const watermark = document.getElementById("hero-watermark");
  watermark.src = h.watermark;

  const primary = document.getElementById("hero-primary-btn");
  primary.textContent = h.primaryButton.label + " ";
  primary.href = h.primaryButton.href;
  primary.insertAdjacentHTML("beforeend", '<span aria-hidden="true">&rarr;</span>');

  const secondary = document.getElementById("hero-secondary-btn");
  secondary.textContent = h.secondaryButton.label + " ";
  secondary.href = h.secondaryButton.href;
  secondary.insertAdjacentHTML("beforeend", '<span aria-hidden="true">&rarr;</span>');

  const img = document.getElementById("hero-photo");
  img.src = h.photo;
  img.alt = h.name;
  img.onerror = () => onImgError(img, h.name);
}

/* ---------------- Experience ---------------- */
function renderExperience() {
  const track = document.getElementById("timeline-track");
  const cards = document.getElementById("experience-cards");
  track.innerHTML = "";
  cards.innerHTML = "";

  SITE_DATA.experience.forEach((item, i) => {
    track.appendChild(el(`
      <div class="timeline-node">
        <span class="timeline-dot"></span>
        <span class="timeline-year">${item.year}</span>
      </div>
    `));

    cards.appendChild(el(`
  <div class="experience-card">
    <h3 class="exp-company">${item.company}</h3>
    <p class="exp-role">${item.role}</p>
    <p class="exp-desc">${item.description}</p>
  </div>
`));
  });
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

  items.forEach(p => {
    const card = el(`
      <div class="col-12 col-sm-6 col-lg-4">
        <a class="project-card" href="${p.link}">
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
        </a>
      </div>
    `);
    const img = card.querySelector("img");
    img.src = p.image;
    img.onerror = () => onImgError(img, p.title);
    container.appendChild(card);
  });
}

/* ---------------- About ---------------- */
function renderAbout() {
  const a = SITE_DATA.about;
  const img = document.getElementById("about-photo");
  img.src = a.photo;
  img.onerror = () => onImgError(img, SITE_DATA.hero.name);

  const p = document.getElementById("about-paragraphs");
  p.innerHTML = a.paragraphs.map(text => `<p>${text}</p>`).join("");

  const btn = document.getElementById("about-btn");
  btn.textContent = a.resumeButton.label + " ";
  btn.href = a.resumeButton.href;
  btn.insertAdjacentHTML("beforeend", '<span aria-hidden="true">&rarr;</span>');
}

/* ---------------- Skills ---------------- */
function renderSkills() {
  const wrap = document.getElementById("skills-groups");
  wrap.innerHTML = "";
  SITE_DATA.skills.forEach(group => {
    wrap.appendChild(el(`
      <div class="skill-group">
        <p class="skill-group-label">${group.group}</p>
        <div class="skill-chips">
          ${group.items.map(i => `<span class="skill-chip">${i}</span>`).join("")}
        </div>
      </div>
    `));
  });
}

/* ---------------- Education & Certificates ---------------- */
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

function renderCertificates() {
  const wrap = document.getElementById("cert-grid");
  wrap.innerHTML = "";

  SITE_DATA.certificates
    .slice(0, 3)
    .forEach(c => {

      const card = el(`
        <a class="cert-card" href="${c.link}">
          <img alt="${c.title}">
          <span class="cert-title">${c.title}</span>
        </a>
      `);

      const img = card.querySelector("img");
      img.src = c.image;
      img.onerror = () => onImgError(img, c.title);

      wrap.appendChild(card);

    });
}

const modalGrid = document.getElementById("cert-modal-grid");

SITE_DATA.certificates.forEach(cert => {

    modalGrid.innerHTML += `
        <a class="cert-card" href="${cert.link}" target="_blank">
            <img src="${cert.image}">
            <span class="cert-title">${cert.title}</span>
        </a>
    `;

});

const modal = document.getElementById("cert-modal");

document
.getElementById("open-cert-modal")
.addEventListener("click",()=>{

    modal.classList.add("show");

});

document
.getElementById("close-cert-modal")
.addEventListener("click",()=>{

    modal.classList.remove("show");

});

modal.addEventListener("click",(e)=>{

    if(e.target===modal){

        modal.classList.remove("show");

    }

});

/* ---------------- Contact ---------------- */
function renderContact() {
  const c = SITE_DATA.contact;
  document.getElementById("contact-heading").textContent = c.heading;
  document.getElementById("contact-body").textContent = c.body;

  const btn = document.getElementById("contact-cta-btn");
  btn.textContent = c.ctaButton.label + " ";
  btn.href = c.ctaButton.href;
  btn.insertAdjacentHTML("beforeend", SOCIAL_ICONS.mail);

  document.getElementById("contact-email").textContent = c.email;
  document.getElementById("contact-email").parentElement.href = "mailto:" + c.email;

  document.getElementById("contact-linkedin").textContent = c.linkedinLabel;
  document.getElementById("contact-linkedin").parentElement.href = c.linkedinHref;

  document.getElementById("contact-github").textContent = c.githubLabel;
  document.getElementById("contact-github").parentElement.href = c.githubHref;

  document.getElementById("contact-location").textContent = c.location;
}

/* ---------------- Footer ---------------- */
function renderFooter() {
  const f = SITE_DATA.footer;
  document.getElementById("footer-tagline").innerHTML = f.tagline.map(l => `${l}`).join("<br>");
  document.getElementById("footer-nav").innerHTML = SITE_DATA.nav.map(n =>
    `<li><a href="${n.href}">${n.label}</a></li>`
  ).join("");
  const socials = document.getElementById("footer-socials");
  socials.innerHTML = "";
  f.socials.forEach(s => {
    socials.appendChild(el(`<a class="social-icon" href="${s.href}" aria-label="${s.icon}">${SOCIAL_ICONS[s.icon] || ""}</a>`));
  });
  document.getElementById("footer-copyright").textContent = f.copyright;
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

document.addEventListener("DOMContentLoaded", () => {
  renderNav();
  renderHero();
  renderExperience();
  renderProjectGrid("dev-projects-grid", "development");
  renderProjectGrid("design-projects-grid", "design");
  renderAbout();
  renderSkills();
  renderEducation();
  renderCertificates();
  renderContact();
  renderFooter();
  wireMobileNav();
  wireScrollSpy();
});