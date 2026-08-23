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
    { label: "Honors", href: "#honors" },
    { label: "Contact", href: "#contact" }
  ],

  /* ---------- Experience ----------
     category: "work" or "organizational" — controls which vertical timeline
     an entry appears under. */
  experience: [
    {
      category: "work",
      year: "Mar 2025 - June 2025",
      company: "Dinas Komunikasi dan Informatika Provinsi Jawa Timur",
      role: "Back-end Developer",
      description: "Maintained and refactored existing web applications using Laravel and PHP."
    },
    {
      category: "work",
      year: "Mar 2025 - Jul 2025",
      company: "Freelance Graphic Designer",
      role: "Social Media Content Design",
      description: "Designed Instagram post graphics using Canva based on client-provided content."
    },
    {
      category: "organizational",
      year: "June 2023 - July 2024",
      company: "Dies Natalis Sistem Informasi 2023 UPN Veteran Jawa Timur",
      role: "Member of Public Relations Division",
      description: "Managed activity-related data and Contacted lecturers and external parties for event coordination."
    },
    {
      category: "organizational",
      year: "July 2023 - August 2024",
      company: "Information System Competition UPN “Veteran” East Java",
      role: "Member of Public Relations Division",
      description: "Make a list of needs and budget related to event publication and promotion dan Helping administration in organizing and managing documents."
    },
    {
      category: "organizational",
      year: "October 2023 - January 2024",
      company: "Fasilkom Fest 2023 UPN “Veteran” East Java",
      role: "Member of E-Sport Division",
      description: "Managed activity-related data and Contacted lecturers and external parties for event coordination."
    },
    {
      category: "organizational",
      year: "January 2024",
      company: "SMAGA Campur Fair 2024 ",
      role: "Member of Public Relations Division",
      description: "Managed activity-related data and Contacted lecturers and external parties for event coordination."
    },

  ],

  /* ---------- Projects ----------
     category: "development" or "design" — controls which grid a card appears in.
     images: array of screenshots/mockups shown as a carousel in the project pop-out.
             the first one is also used as the grid thumbnail. You can pass just
             one image — the carousel will simply show a single frame.
     caption: free text shown next to the carousel in the pop-out. Add your own
              write-up here (what it is, your role, tools used, outcome, etc). */
  projects: [
    {
      title: "Impromptu Speaking App",
      category: "development",
      type: "Mobile Application - Personal Project",
      year: "2026",
      images: ["assets/dev-projects/impromptu.svg", "assets/dev-projects/1.svg", "assets/dev-projects/2.svg", "assets/dev-projects/3.svg", "assets/dev-projects/4.svg", "assets/dev-projects/5.svg", "assets/dev-projects/6.svg"],
      caption: "🚀 I design and develop my own interpretation of the experience, not only to make speaking practice more convenient, but also to challenge myself, explore my own design ideas, and strengthen my Flutter development skills. \n\nGitHub Repository: https://github.com/kimberlieekim/impromptu_app",
      link: "#"
    },
    {
      title: "GOPAPA — Tourism App",
      category: "design",
      type: "UI/UX Case Study",
      year: "2023",
      images: ["assets/dev-projects/gopapa.svg"],
      caption: "On Progress",
      link: "#"
    },
    {
      title: "Reziq Laundry & Wetclean",
      category: "design",
      type: "UI/UX Case Study",
      year: "2024",
      images: ["assets/dev-projects/reziq.svg"],
      caption: "On Progress",
      link: "#"
    },
    {
      title: "GOBIS Suroboyo App",
      category: "development",
      type: "Mobile Application - Thesis Project",
      year: "2025",
      images: ["assets/dev-projects/gobis.svg"],
      caption: "On Progress",
      link: "#"
    },
    {
      title: "Graphic Design - Social Media Post",
      category: "design",
      type: "Graphic Design - Freelance",
      year: "2025",
      images: ["assets/dev-projects/amanbali.svg"],
      caption: "On Progress",
      link: "#"
    },
    // {
    //   title: "Reziq Laundry & Wetclean",
    //   category: "design",
    //   type: "UI/UX Case Study",
    //   year: "2024",
    //   images: ["assets/projects/reziq-2.jpg", "assets/projects/reziq-3.jpg"],
    //   caption: "",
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

  /* ---------- Certifications — formal / competency certifications (e.g. BNSP).
     Add yours here as you earn them; the section will show a friendly empty
     state until this array has entries. ---------- */
  certifications: [
    {
      title: "Junior Mobile Programmer — BNSP",
      issuer: "Badan Nasional Sertifikasi Profesi",
      image: "assets/certs/bnsp.jpg",
      link: "#"
    },
    {
      title: "English Proficiency Test",
      issuer: "UPN Veteran East Java",
      image: "assets/certs/ept.jpg",
      link: "#"
    }
  ],

  /* ---------- Honors & Awards — competition wins, presenter credentials,
     webinar / seminar participation, and similar recognitions. ---------- */
  honors: [
    { title: "1st Place, Infographic Competition", type: "Competition", image: "assets/certs/infographic.png", link: "#" },
    { title: "2nd Place, Poster Competition", type: "Competition", image: "assets/certs/poster.png", link: "#" },
    { title: "Presenter, SITASI 2024", type: "Presenter", image: "assets/certs/presenter.jpg", link: "#" },
    { title: "Finalist UI/UX Design, IT FEST POLNES 2023", type: "Competition", image: "assets/certs/finalis-itcomp.jpg", link: "#" },
    { title: "Finalist UI/UX Design, Fasilkom Fest 2023", type: "Competition", image: "assets/certs/finalis-ff.png", link: "#" },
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
