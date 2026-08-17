/* ==========================================================================
   PORTFOLIO CONTENT — edit everything here.
   This is the only file you should need to touch to update your site.
   Save the file after editing, then refresh index.html in your browser.
   ========================================================================== */

const SITE_DATA = {

  /* ---------- Top-level identity, shown in navbar + footer ---------- */
  brand: "KCK",

  /* ---------- Hero section ---------- */
  hero: {
    greeting: "Hello,",
    name: "I'm Kimberlie Cindy Kolopaking",
    role: "UI/UX Designer & Mobile Development Enthusiast",
    watermark: "assets/bg2.svg", // big faint background text
    photo: "assets/profil.svg", // replace with your own photo, keep portrait orientation
    primaryButton: { label: "View Projects", href: "#projects" },
    secondaryButton: { label: "Contact Me", href: "#contact" },
    cvFile: "assets/CV-Kimberlie.pdf" // used by the "Download CV" button in the navbar
  },

  /* ---------- Nav links: label must match a section id below ---------- */
  nav: [
    { label: "Home", href: "#home" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "About", href: "#about" },
    { label: "Education", href: "#education" },
    { label: "Contact", href: "#contact" }
  ],

  /* ---------- Experience timeline ---------- */
  experience: [
    {
      year: "Mar 2025 - June 2025",
      company: "Dinas Komunikasi dan Informatika Provinsi Jawa Timur",
      role: "Back-end Developer",
      description: "Maintained and refactored existing web applications using Laravel and PHP."
    },
    {
      year: "Mar 2025 - Jul 2025",
      company: "Freelance Graphic Designer",
      role: "Social Media Content Design",
      description: "Designed Instagram post graphics using Canva based on client-provided content."
    },
    // {
    //   year: "2023",
    //   company: "Dinas Komunikasi dan Informatika Provinsi Jawa Timur",
    //   role: "Back-end Developer",
    //   description: "Assisted in maintaining and refactoring existing web applications."
    // }
  ],

  /* ---------- Projects ----------
     category: "development" or "design" — controls which grid a card appears in.
     image: path to a screenshot/mockup. link: where the card should go (case study, repo, etc). */
  projects: [
    {
      title: "Impromptu Speaking App",
      category: "development",
      type: "Mobile Application - Personal Project",
      year: "2026",
      image: "assets/dev-projects/impromptu.svg",
      link: "#"
    },
    {
      title: "GOPAPA — Tourism App",
      category: "design",
      type: "UI/UX Case Study",
      year: "2023",
      image: "assets/dev-projects/gopapa.svg",
      link: "#"
    },
    {
      title: "Reziq Laundry & Wetclean",
      category: "design",
      type: "UI/UX Case Study",
      year: "2024",
      image: "assets/dev-projects/reziq.svg",
      link: "#"
    },
    {
      title: "GOBIS Suroboyo App",
      category: "development",
      type: "Mobile Application - Thesis Project",
      year: "2025",
      image: "assets/dev-projects/gobis.svg",
      link: "#"
    },
    {
      title: "Graphic Design - Social Media Post",
      category: "design",
      type: "Graphic Design - Freelance",
      year: "2025",
      image: "assets/dev-projects/amanbali.svg",
      link: "#"
    },
    // {
    //   title: "Reziq Laundry & Wetclean",
    //   category: "design",
    //   type: "UI/UX Case Study",
    //   year: "2024",
    //   image: "assets/projects/reziq-2.jpg",
    //   link: "#"
    // }
  ],

  /* ---------- About Me ---------- */
  about: {
    photo: "assets/profil2.png",
    paragraphs: [
      "Fresh graduate of Information System from UPN Veteran East Java. I enjoy creating intuitive and visually appealing digital experiences and turning ideas into functional solutions.",
      "I'm passionate about UI/UX Design, Mobile Development, and Front-End Development. I love learning new things and bringing value through design and technology."
    ],
    resumeButton: { label: "More About Me", href: "#contact" }
  },

  /* ---------- Skills & Tools — grouped into categories, each item just needs a label ---------- */
  skills: [
    {
      group: "Design",
      items: ["Figma", "Canva"]
    },
    {
      group: "Development",
      items: ["Flutter", "Laravel", "HTML", "CSS", "JavaScript"]
    },
    {
      group: "Tools",
      items: ["VS Code", "GitHub", "Postman"]
    }
  ],

  /* ---------- Education ---------- */
  education: {
    logo: "assets/logoupn.png",
    school: "UPN \u201cVeteran\u201d Jawa Timur",
    program: "Information System",
    period: "2022 \u2013 2026",
    gpa: "GPA: 3.77 / 4.00"
  },

  /* ---------- Certificates — image + optional link to the credential ---------- */
  certificates: [
    { title: "1st Place Infographic Competition", image: "assets/certs/infographic.png", link: "#" },
    { title: "2nd Place Poster Competition", image: "assets/certs/poster.png", link: "#" },
    { title: "Certification of Presenter | SITASI 2024", image: "assets/certs/presenter.jpg", link: "#" },
    { title: "Certification of Presenter | SITASI 2024", image: "assets/certs/presenter.jpg", link: "#" },
  ],

  /* ---------- Contact ---------- */
  contact: {
    heading: "Let's Work Together!",
    body: "Feel free to reach out if you have any project in mind or just want to say hello.",
    ctaButton: {
      label: "Get in touch", href: "https://mail.google.com/mail/?view=cm&fs=1&to=kimberlieck08@gmail.com"
    },
    email: "kimberlieck08@gmail.com",
    linkedinLabel: "Kimberlie Cindy Kolopaking",
    linkedinHref: "https://www.linkedin.com/in/kimberlie-cindy-kolopaking-a02445290/",
    githubLabel: "kimberlieekim",
    githubHref: "https://github.com/kimberlieekim",
    location: "Surabaya, Indonesia"
  },

  /* ---------- Footer ---------- */
  footer: {
    tagline: ["Designing Experiences.", "Building Solutions."],
    socials: [
      { icon: "linkedin", href: "https://www.linkedin.com/in/kimberlie-cindy-kolopaking-a02445290/" },
      { icon: "github", href: "https://github.com/kimberlieekim" },
      { icon: "mail", href: "mailto:kimberlieck08@gmail.com" },
      { icon: "instagram", href: "https://instagram.com/kimberlieekim" }
    ],
    copyright: "2026 Kimberlie Cindy Kolopaking. All Right Reserved."
  }
};
