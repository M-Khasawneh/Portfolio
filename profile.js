window.portfolioProfile = {
  name: "Mohammad Khasawneh",
  role: "Full Stack Developer",
  intro: "Building web applications with .NET and React, from sourcing and tenders to travel booking — Amman, Jordan.",
  bio: [
    "I’m a Computer Science graduate and full stack developer based in Amman, Jordan.",
    "I build responsive interfaces, model relational data, and implement authorization and workflows for web applications. My projects include procurement software built with ASP.NET Core MVC and a tourism booking platform with a React frontend.",
  ],
  skillGroups: [
    { title: "Frontend", items: ["HTML", "CSS", "JavaScript", "React", "Bootstrap", "Tailwind CSS"] },
    { title: "Backend", items: ["C#", ".NET", "ASP.NET Core MVC", "EF Core", "LINQ"] },
    { title: "Data & tools", items: ["SQL Server", "Git"] },
  ],
  experience: [
    {
      title: "Web Development Trainee",
      organization: "Coders",
      period: "2 months",
      description: "Trained in C#, .NET, ASP.NET MVC, Entity Framework, and SQL.",
    },
  ],
  education: [
    {
      title: "Bachelor of Computer Science",
      organization: "Al-Balqa Applied University",
      period: "2022 – 2026",
      description: "Built Triplus, a tourism booking platform, as a graduation project.",
    },
  ],
  projects: [
    {
      title: "STMS",
      type: "Procurement & tender management",
      description: "A procurement platform that connects purchase approvals, tender creation, supplier bidding, and award decisions.",
      details: [
        "Supports seven roles with distinct responsibilities and permissions.",
        "Manages supplier invitations, bid evaluation, notifications, and exportable reports.",
      ],
      image: "media/stms.png",
      imageAlt: "STMS administration dashboard in dark mode",
      tags: ["C#", "ASP.NET Core MVC", "EF Core", "SQL Server"],
      links: [
        { label: "Open STMS live demo", icon: "external", url: "https://stms-khasawneh.runasp.net/" },
        { label: "Open STMS GitHub repository", icon: "github", url: "https://github.com/M-Khasawneh/STMS" },
      ],
    },
    {
      title: "Triplus",
      type: "Graduation project",
      description: "A tourism booking platform where travelers can discover destinations, browse packages, and manage reservations.",
      details: [
        "Includes offers, bookings and cancellations, favorites, and reviews.",
        "Provides dedicated dashboards for tourism companies and administrators.",
      ],
      image: "media/triplus.png",
      imageAlt: "Triplus tourism platform homepage",
      tags: ["React", "Inertia.js", "HTML", "CSS", "Laravel", "PHP", "MySQL"],
      links: [
        { label: "Open Triplus GitHub repository", icon: "github", url: "https://github.com/M-Khasawneh/Graduation-Project" },
      ],
    },
    {
      title: "Mirhal (مرحال)",
      type: "Car rental marketplace",
      status: "In development",
      description: "A marketplace in development to help customers find rental vehicles, compare prices, and make reservations online.",
      details: [
        "Planned tools for customers to browse available cars and book online.",
        "Planned dashboards for rental companies to manage vehicles, prices, and reservations.",
      ],
      image: "media/mirhal.svg",
      imageAlt: "Mirhal artwork showing a rental car and location pin",
      tags: [".NET 10", "ASP.NET Core MVC", "EF Core", "SQL Server"],
      links: [],
    },
  ],
  contact: [
    { label: "LinkedIn", value: "Mohammad Khasawneh", icon: "linkedin", url: "https://www.linkedin.com/in/mohammad-khasawneh/" },
    { label: "Email", value: "m.khasawneh.a@gmail.com", icon: "mail", url: "mailto:m.khasawneh.a@gmail.com" },
    { label: "GitHub", value: "M-Khasawneh", icon: "github", url: "https://github.com/M-Khasawneh" },
  ],
  resume: { label: "View CV", icon: "file", url: "media/resume.pdf" },
};
