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
    role: "UI/UX Design & Researcher | Mobile Development Enthusiast",
    watermark: "assets/bg2.svg", // big faint background text
    photo: "assets/profil3.svg", // replace with your own photo, keep portrait orientation
    primaryButton: { label: "Contact Me", href: "#contact" },
    secondaryButton: { label: "View Projects", href: "#projects" },
    tertiaryButton: { label: "Portfolio", href: "https://bit.ly/KimberliesPortfolio" },
    cvOptions: [
      { label: "UI/UX", file: "assets/CV-Kimberlie_UIUX.pdf" },
      { label: "Mobile", file: "assets/CV-Kimberlie_Mobile.pdf" },
      { label: "UX Research", file: "assets/CV-Kimberlie_UXResearch.pdf" },
      { label: "Product Analyst", file: "assets/CV-Kimberlie_ProductAnalyst.pdf" }
    ] // Add or remove options here; each file path should point to a PDF in assets.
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
      year: "Sep 2026 - Present",
      company: "PT Midi Utama Indonesia Tbk (Alfamidi)",
      role: "Product Development Analyst Intern",
      description: "Built an internal dashboard to streamline data recapitulation and reporting for the Product Analyst team, making product requirement tracking faster and more organized."
    },

    {
      category: "work",
      year: "Mar 2025 - June 2025",
      company: "Dinas Komunikasi dan Informatika Provinsi Jawa Timur",
      role: "Back-end Developer",
      description: "Contributed to refactoring and optimizing the SIMA web application using Laravel and PHP, with a focus on backend architecture, debugging, and functional testing."
    },

    {
      category: "work",
      year: "Mar 2025 - Jul 2025",
      company: "Freelance Graphic Designer",
      role: "Social Media Content Design",
      description: "Designed promotional and holiday-themed Instagram content using Canva while following brand guidelines and incorporating client feedback."
    },
    
    {
      category: "organizational",
      year: "January 2024",
      company: "SMAGA Campus Fair 2024",
      role: "Member of Public Relations Division",
      description: "Created promotional content for Instagram, maintained communication with external stakeholders, and coordinated event activities at the school venue."
    },

    {
      category: "organizational",
      year: "October 2023 - January 2024",
      company: "Fasilkom Fest 2023 UPN “Veteran” East Java",
      role: "Member of E-Sport Division",
      description: "Served as the Master of Ceremony for the Magic Chess technical meeting, prepared the event rundown, and created a competition guidebook for participants."
    },

    {
      category: "organizational",
      year: "July 2023 - August 2023",
      company: "Information System Competition UPN “Veteran” East Java",
      role: "Member of Public Relations Division",
      description: "Prepared publication and promotion budgets, organized event documents, and coordinated with external parties involved in the event."
    },

    {
      category: "organizational",
      year: "June 2023 - July 2023",
      company: "Dies Natalis Sistem Informasi 2023 UPN “Veteran” East Java",
      role: "Member of Public Relations Division",
      description: "Developed event publication concepts, coordinated with lecturers and external parties, arranged room rentals, and managed event-related data and publication needs."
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
      title: "Knowit Game App",
      category: "development",
      type: "Mobile Application - Personal Project",
      year: "2026 - Present",
      images: ["assets/dev-projects/knowit.svg"],
      caption: `🔜 Coming Soon`,
      links: [
        {
          label: "View GitHub",
          href: "https://github.com/kimberlieekim/"
        }
      ]
    },
    {
      title: "Sertifikasi Halal Website",
      category: "development",
      type: "Website - PT Midi Utama Indonesia Tbk (Alfamidi) Internship Project",
      year: "2026 - Present",
      images: ["assets/dev-projects/sertifikasihalal.svg"],
      caption: `🔜 Coming Soon`,
      links: [
        {
          label: "View GitHub",
          href: "https://github.com/kimberlieekim/"
        }
      ]
    },
    {
      title: "Impromptu Speaking App",
      category: "development",
      type: "Mobile Application - Personal Project",
      year: "2026",
      images: ["assets/dev-projects/impromptu.svg", "assets/dev-projects/1.svg", "assets/dev-projects/2.png", "assets/dev-projects/3.svg", "assets/dev-projects/4.svg", "assets/dev-projects/5.svg", "assets/dev-projects/6.png", "assets/dev-projects/demo.mp4",],
      caption: `🚀 Inspired by a web experience, built as a mobile app.

Impromptu Speaking App is a personal Flutter project inspired by Baby Steps to the Mic, a web platform for practicing impromptu speaking. I enjoyed the experience but wanted to explore how it could be adapted into a more convenient mobile experience.

I designed and developed my own interpretation of the experience from concept to implementation, using the project as an opportunity to explore mobile UI/UX and strengthen my Flutter development skills.

For this project, I focused on:

✨ Designing the mobile interface in Figma
📱 Developing the application using Flutter
🎯 Creating an interactive impromptu speaking experience
🔄 Translating the concept into a functional mobile application

The project was built as a self-directed challenge while I was working on my thesis, with the goal of completing the first version within two days.

There are still several areas I'd like to improve, including sound consistency, animations, and micro-interactions. These are also opportunities for me to continue exploring how small details can make a mobile experience feel more engaging and polished.

This project represents an important step in combining my interests in UI/UX Design and Flutter development — turning a design idea into something functional and interactive.

Inspired by Baby Steps to the Mic. This project is my personal interpretation of how the experience could feel on mobile.`,
      links: [
        {
          label: "View GitHub",
          href: "https://github.com/kimberlieekim/impromptu_app"
        },
        {
          label: "Prototype",
          href: "https://www.figma.com/proto/f8qJVsrYfW6prylmwJRIE6/My-Application?node-id=1001-3&p=f&t=c1RK92DoGfD45O7E-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1001%3A3"
        }
      ]
    },
    {
      title: "GOPAPA — Tourism App",
      category: "design",
      type: "UI/UX Case Study",
      year: "2023",
      images: ["assets/dev-projects/gopapa.svg"],
      caption: `📱 Padusan Pacet is a popular tourism destination, yet visitors frequently experience inconveniences due to fragmented information and manual ticket purchasing processes.
      
      Using the Design Thinking framework, our team conducted user interviews and questionnaires to uncover visitor pain points and identify opportunities to improve the overall tourism experience.
      
      The research indicated that visitors needed a centralized platform to seamlessly access destination insights and simplify ticket purchases.
      
      In response, GOPAPA was designed as an integrated tourism application that helps visitors discover destinations, view attraction details, navigate locations, and purchase tickets digitally through a single platform.`,
      links: [
        {
          label: "View Prototype",
          href: "https://www.figma.com/proto/JlpRVZv5XK0tf60YR07K7u/GoPaPa?node-id=42-1329&p=f&t=rYopwrfCKaDQxmld-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=258%3A1170"
        }
      ]
    },
    {
      title: "Reziq Laundry & Wetclean",
      category: "design",
      type: "UI/UX Case Study",
      year: "2024",
      images: ["assets/dev-projects/reziq.svg"],
      caption: `🧺 Reziq Laundry & Wetclean relied entirely on manual processes via phone calls and WhatsApp, requiring customers to coordinate every detail from sharing pickup locations to tracking their order status.
      
      Through owner interviews, our team discovered that customers needed a self-sufficient way to place orders, schedule pickups, complete payments, and monitor laundry status without back-and-forth communication.
      
      In response, we designed a mobile application that enables customers to select laundry services, set pickup locations, choose service schedules, complete digital payments, and track order progress through real-time status updates.`,
      links: [
        {
          label: "View Prototype",
          href: "https://www.figma.com/proto/D06dOYKNQ5QL11wwBFfO6w/Kelompok-5-Laundry?node-id=229-1523&starting-point-node-id=229%3A1523&t=xK9yzLmMgVsE52h1-1"
        }
      ]
    },
    {
      title: "GOBIS Suroboyo App",
      category: "development",
      type: "Mobile Application - Thesis Project",
      year: "2025",
      images: ["assets/dev-projects/gobis.svg"],
      caption: `💡 The original GOBIS Suroboyo application was developed using Cordova and PHP. As part of my thesis project, I re-engineered the application into a Flutter-based mobile application.
      
      The UI/UX design was adapted from an existing GOBIS Suroboyo redesign study published in a previous research project. Based on this design reference, I implemented the redesigned interface and user flows into a functional mobile application using Flutter.
      
      I also implemented key features including digital tickets, top-up, nearby bus stops, integrated maps, issue reporting, notifications, and user profiles, with Firebase used for authentication and data management.`,
      links: [
        {
          label: "View GitHub",
          href: "https://github.com/kimberlieekim/gobis_app"
        }
      ]
    },
    
    {
      title: "Graphic Design - Social Media Post",
      category: "design",
      type: "Graphic Design - Freelance",
      year: "2025",
      images: ["assets/des-projects/amanbali.svg", "assets/des-projects/1.svg", "assets/des-projects/2.svg", "assets/des-projects/3.svg", "assets/des-projects/4.svg", "assets/des-projects/5.svg", "assets/des-projects/6.svg", "assets/des-projects/7.svg", "assets/des-projects/8.svg"],
      caption: "✨ This freelance project involved designing social media content for Aman Bali Visa. I was responsible for transforming the provided content into visually engaging, informative designs while maintaining consistency with the brand's visual identity.",
      link: "#"
    },
    {
      title: "2nd Place Poster Competition - Global Language Club UPN Veteran East Java",
      category: "design",
      type: "Competition - Poster Design",
      year: "2023",
      images: ["assets/des-projects/poster.svg", "assets/des-projects/poster1.svg"],
      caption: "🏆 This poster design was created for the Global Language Club UPN Veteran East Java competition. The design aimed to effectively communicate the event's theme and attract participants through a visually compelling layout.",
      link: "#"
    },
    {
      title: "1st Place Infographic Competition - SKV 2024 Universitas Brawijaya",
      category: "design",
      type: "Competition - Infographic Design",
      year: "2024",
      images: ["assets/des-projects/infographic.svg", "assets/des-projects/infographic1.svg"],
      caption: "🏆 This infographic design was created for the Global Language Club UPN Veteran East Java competition. The design aimed to effectively communicate the event's theme and attract participants through a visually compelling layout.",
      links: [
        {
          label: "View on Instagram",
          href: "https://www.instagram.com/p/DBVUMQJP_Sq/?utm_source=ig_web_copy_link&igsi=MzRlODBiNWFlZA=="
        }
      ]
    },
    {
      title: "SIMA (Sistem Informasi Magang) - Dinas Komunikasi dan Informatika Provinsi Jawa Timur",
      category: "development",
      type: "Back End Development - Internship Project",
      year: "2024",
      images: ["assets/dev-projects/sima.svg"],
      caption: "🔜 Coming Soon",
      links: [
        {
          label: "View GitHub",
          href: "https://github.com/Rayhannash/tabler1/tree/kimberlie",
        },
        {
          label: "Certificate",
          href: "https://drive.google.com/file/d/16txTzGf5yao2dpYj-tJjBwIMD7uLpezx/view?usp=drive_link",
        }
      ]
    },
    {
      title: "Point Of Sales (Nama Beauty Skincare) - BNSP (Badan Nasional Sertifikasi Profesi)",
      category: "development",
      type: "Certification of BNSP - Junior Web Programmer",
      year: "2024",
      images: ["assets/dev-projects/nama.svg"],
      caption: "🔜 Coming Soon",
      links: [
        {
          label: "View GitHub",
          href: "https://github.com/kimberlieekim/PointOfSales",
        }
      ]
    }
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
    photo: "assets/profil6.svg",
    darkPhoto: "assets/profil5.svg",

    paragraphs: [
      "Hi! I’m a UI/UX Designer with a background in Information Systems, passionate about creating digital experiences that are intuitive, meaningful, and user-centered."
    ],

    interests: [
      "UI/UX Design",
      "UX Research",
      "System Analysis",
      "Product Analysis",
      "Graphic Design",
      "Mobile Development",
    ],

    details: {
      who: "With a background in Information Systems, I enjoy looking at digital products from both creative and technical perspectives. I’m especially interested in how thoughtful design can make technology easier and more meaningful to use.",

      interests: "UI/UX Design is my main focus, while I’m also interested in UX Research, System Analysis, Product Analysis, Mobile Development, and Graphic Design. Exploring different areas helps me understand products from different perspectives and continuously expand my skills.",

      thinking: "I enjoy turning ideas and problems into clear, intuitive experiences. I like understanding the needs behind a product before thinking about how it should look, while keeping usability and visual clarity in mind.",

      learning: "I’m naturally curious and always open to learning something new. I enjoy exploring new tools, fields, and ways of working, and I see every new challenge as an opportunity to grow as a designer."
    },

    focus: [
      "UI/UX",
      "UX Research",
      "System Analysis",
      "Product Analysis",
      "Visual Design",
      "Mobile Development",
    ],

    resumeButton: {
      label: "Get to Know Me",
      href: "#"
    }
  },

  /* ---------- Skills & Tools — grouped into categories, each item just needs a label ---------- */
  skills: [
    {
      group: "Design",
      items: ["Figma", "Canva", "Adobe Ilustrator (Basic)"]
    },
    {
      group: "Development",
      items: [
        "Flutter",
        "Dart",
        "Laravel",
        "HTML",
        "CSS",
        "JavaScript",
        "MySQL",
        "Firebase"
      ]
    },
    {
      group: "Tools & Analysis",
      items: [
        "GitHub",
        "VS Code",
        "Android Studio",
        "StarUML",
        "Bizagi",
        "Microsoft Visio",
        "Draw.io",
        "Microsoft Excel"
      ]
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
      title: "Junior Web Programmer — BNSP",
      issuer: "Badan Nasional Sertifikasi Profesi",
      image: "assets/certs/bnsp.jpg",
      link: "#"
    },
    {
      title: "English Proficiency Test",
      issuer: "UPN Veteran East Java",
      image: "assets/certs/ept.jpg",
      link: "#"
    },
    {
      title: "Certificate of Completion - Data Analytics and Gen AI - Score: 96 [A]",
      issuer: "RevoU Tech Academy",
      image: "assets/certs/revou.jpg",
      link: "#"
    }
  ],

  /* ---------- Honors & Awards — competition wins, presenter credentials,
     webinar / seminar participation, and similar recognitions. ---------- */
  honors: [
    {
      title: "1st Place — Infographic Competition",
      type: "Competition",
      image: "assets/certs/infographic.png",
      link: "#"
    },
    {
      title: "2nd Place — Poster Competition",
      type: "Competition",
      image: "assets/certs/poster.png",
      link: "#"
    },
    {
      title: "Presenter — SITASI 2024",
      type: "Academic",
      image: "assets/certs/presenter.jpg",
      link: "#"
    },
    {
      title: "Finalist — UI/UX Design Competition, IT FEST POLNES 2023",
      type: "Competition",
      image: "assets/certs/finalis-itcomp.jpg",
      link: "#"
    },
    {
      title: "Finalist UI/UX Design, Fasilkom Fest 2023",
      type: "Competition",
      image: "assets/certs/finalis-ff.png",
      link: "#"
    },
    {
      title: "Public Relations Division Member, Dies Natalis UPN Veteran East Java 2023",
      type: "Organizations",
      image: "assets/certs/diesnatalis.jpg",
      link: "#"
    },
    {
      title: "Public Relations Division Member, Information System Competition 2023",
      type: "Organizations",
      image: "assets/certs/isc.png",
      link: "#"
    },
    {
      title: "Sport Division Member, Fasilkom Fest 2023/2024",
      type: "Organizations",
      image: "assets/certs/ff.png",
      link: "#"
    },
    {
      title: "Public Relations Division Member, SMAGA Campus Fair 2024",
      type: "Organizations",
      image: "assets/certs/scf.jpg",
      link: "#"
    },
    {
      title: "Certificate of Participation, Achieve Career Excellent 2023",
      type: "Webinar",
      image: "assets/certs/webinar.jpg",
      link: "#"
    },
  ],

  /* ---------- Contact ---------- */
  contact: {
    heading: "Let's Work Together!",
    body: "Whether you have an opportunity in mind or simply want to connect, I’d love to hear from you.",

    email: "kimberlieck08@gmail.com",

    linkedinLabel: "Kimberlie Cindy Kolopaking",
    linkedinHref: "https://www.linkedin.com/in/kimberlie-cindy-kolopaking-a02445290/",

    githubLabel: "kimberlieekim",
    githubHref: "https://github.com/kimberlieekim",

    location: "Surabaya, Indonesia",

    /* ---- Contact form (EmailJS) ----
       This form sends messages straight to `email` above, no backend needed.
       Setup (free, ~5 minutes):
       1. Sign up at https://www.emailjs.com
       2. Email Services → Add New Service → connect your Gmail
          (kimberlieck08@gmail.com) → copy the "Service ID" into serviceId below.
       3. Email Templates → Create New Template. Use these variable names
          in the template body so they match the form fields:
            {{from_name}}   {{from_email}}   {{message}}
          Set the template's "To email" to kimberlieck08@gmail.com.
          Copy the "Template ID" into templateId below.
       4. Account → General → copy your "Public Key" into publicKey below.
       5. (Recommended) Account → Security → restrict the Public Key to
          your own domain so nobody else can use your quota.
       Free plan = 200 emails/month, no credit card needed. */
    emailjs: {
      serviceId: "service_r04d25k",     // e.g. "service_abc1234"
      templateId: "template_thlzjgb",   // e.g. "template_xyz9876"
      publicKey: "NgRNKh_2cOA480PUb"      // e.g. "AbCdEfGhIjKlMnOp"
    }
  },

  /* ---------- Footer ---------- */
  footer: {
    tagline: [
      "Thank you for visiting my portfolio website!💗",
      "Let's connect and collaborate on exciting projects!",
      "This Portfolio is a work in progress — more to come!🛠️"
    ],
    socials: [
      { icon: "linkedin", href: "https://www.linkedin.com/in/kimberlie-cindy-kolopaking-a02445290/" },
      { icon: "github", href: "https://github.com/kimberlieekim" },
      { icon: "mail", href: "mailto:kimberlieck08@gmail.com" },
      { icon: "instagram", href: "https://instagram.com/kimberlieekim" }
    ],
    copyright: "2026 Kimberlie Cindy Kolopaking. All Right Reserved."
  }
};
