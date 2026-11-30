(() => {
  const profile = window.portfolioProfile;
  const $ = (selector) => document.querySelector(selector);
  const svgNamespace = "http://www.w3.org/2000/svg";
  const technologyMarks = new Map([
    ["C#", "csharp.svg"],
    [".NET", "dotnet.svg"],
    [".NET 10", "dotnet.svg"],
    ["ASP.NET Core MVC", "aspnet.svg"],
    ["Bootstrap", "bootstrap.svg"],
    ["CSS", "css3.svg"],
    ["EF Core", "ef-core.svg"],
    ["Git", "git.svg"],
    ["HTML", "html5.svg"],
    ["Inertia.js", "inertia.svg"],
    ["JavaScript", "javascript.svg"],
    ["Laravel", "laravel.svg"],
    ["LINQ", "dotnet.svg"],
    ["MySQL", "mysql.svg"],
    ["PHP", "php.svg"],
    ["React", "react.svg"],
    ["SQL Server", "sql-server.svg"],
    ["Tailwind CSS", "tailwindcss.svg"],
  ]);

  function element(tag, content = "", className = "") {
    const node = document.createElement(tag);
    node.textContent = content;
    if (className) node.className = className;
    return node;
  }

  function icon(name) {
    const svg = document.createElementNS(svgNamespace, "svg");
    svg.setAttribute("class", "icon");
    svg.setAttribute("aria-hidden", "true");
    const use = document.createElementNS(svgNamespace, "use");
    use.setAttribute("href", `#icon-${name}`);
    svg.append(use);
    return svg;
  }

  function link(item) {
    const anchor = element("a");
    anchor.href = item.url;
    if (new URL(item.url, location.href).protocol !== "mailto:") {
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
    }
    return anchor;
  }

  function iconLink(item) {
    const anchor = link(item);
    anchor.className = "icon-link";
    anchor.setAttribute("aria-label", item.label);
    anchor.title = item.label;
    anchor.append(icon(item.icon));
    return anchor;
  }

  function technologyList(items, className) {
    const list = element("ul", "", className);
    for (const item of items) {
      const entry = element("li", item);
      const mark = technologyMarks.get(item);
      if (mark) {
        const image = element("img", "", "technology-mark");
        image.src = `media/tech/${mark}`;
        image.alt = "";
        image.width = image.height = 18;
        image.loading = "lazy";
        entry.prepend(image);
      }
      list.append(entry);
    }
    return list;
  }

  for (const node of document.querySelectorAll("[data-profile]")) {
    node.textContent = profile[node.dataset.profile];
  }
  $("[data-year]").textContent = new Date().getFullYear();
  $("[data-bio]").append(...profile.bio.map((paragraph) => element("p", paragraph)));
  const skillGroups = $("[data-skill-groups]");
  for (const { title, items } of profile.skillGroups) {
    const group = element("div", "", "tech-group");
    group.append(element("h4", title), technologyList(items, "tech-list"));
    skillGroups.append(group);
  }
  $("[data-socials]").append(...["github", "linkedin", "mail"].map((name) =>
    iconLink(profile.contact.find((contact) => contact.icon === name))));
  if (profile.resume) {
    const cv = link(profile.resume);
    cv.className = "pill cv-link";
    cv.append(icon(profile.resume.icon), profile.resume.label);
    $(".hero-actions .pill-light").after(cv);
  }

  for (const item of profile.contact) {
    const anchor = link(item);
    anchor.className = "contact-card";
    const mark = element("span", "", "icon-link");
    mark.append(icon(item.icon));
    anchor.append(mark, element("span", item.value, "contact-value"), element("span", item.label, "eyebrow contact-type"));
    $("[data-contact]").append(anchor);
  }

  const projects = $("[data-projects]");
  for (const project of profile.projects) {
    const card = element("article", "", "project-card");
    const cover = element("div", "", "project-cover");
    if (project.image) {
      const image = element("img");
      image.src = project.image;
      image.alt = project.imageAlt;
      image.loading = "lazy";
      cover.append(image);
    } else {
      cover.setAttribute("aria-hidden", "true");
      cover.append(element("span", project.mark, "cover-mark"));
    }
    const body = element("div", "", "project-body");
    const meta = element("div", "", "project-meta");
    meta.append(element("p", project.type, "eyebrow"));
    if (project.status) meta.append(element("span", project.status, "project-status"));
    const details = element("ul", "", "project-details");
    details.append(...project.details.map((detail) => element("li", detail)));
    body.append(
      meta,
      element("h3", project.title),
      element("p", project.description, "project-description"),
      element("p", "Technologies used", "eyebrow project-tech-title"),
      technologyList(project.tags, "tags"),
      element("p", "Details", "eyebrow project-tech-title"),
      details,
    );
    if (project.links.length) {
      const links = element("div", "", "project-links");
      links.append(...project.links.map(iconLink));
      body.append(links);
    }
    card.append(cover, body);
    projects.append(card);
  }

  function renderTimeline(panel, items) {
    for (const item of items) {
      const entry = element("article", "", "timeline-item");
      const meta = element("div", "", "timeline-meta");
      meta.append(element("p", item.period, "eyebrow"));
      if (item.location) meta.append(element("p", item.location, "timeline-location"));
      entry.append(meta, element("h3", item.title), element("p", item.organization, "organization"), element("p", item.description, "timeline-text"));
      panel.append(entry);
    }
  }

  renderTimeline($("#work-panel"), profile.experience);
  renderTimeline($("#education-panel"), profile.education);
  const tabs = [...document.querySelectorAll('[role="tab"]')];
  function selectTab(active) {
    for (const tab of tabs) {
      const selected = tab === active;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      document.getElementById(tab.getAttribute("aria-controls")).hidden = !selected;
    }
  }
  for (const [index, tab] of tabs.entries()) {
    tab.addEventListener("click", () => selectTab(tab));
    tab.addEventListener("keydown", (event) => {
      const targets = { ArrowRight: (index + 1) % tabs.length, ArrowLeft: (index + tabs.length - 1) % tabs.length, Home: 0, End: tabs.length - 1 };
      const next = tabs[targets[event.key]];
      if (!next) return;
      event.preventDefault();
      selectTab(next);
      next.focus();
    });
  }

  const nav = [...document.querySelectorAll(".main-nav li a")];
  const sections = [...document.querySelectorAll("main > section[id]")];
  let navFrame;
  function updateNavigation() {
    cancelAnimationFrame(navFrame);
    navFrame = requestAnimationFrame(() => {
      const marker = Math.min(200, innerHeight * .33);
      const current = sections.findLast((section) => section.getBoundingClientRect().top <= marker);
      for (const anchor of nav) {
        if (anchor.hash === `#${current?.id}`) anchor.setAttribute("aria-current", "location");
        else anchor.removeAttribute("aria-current");
      }
    });
  }
  window.addEventListener("scroll", updateNavigation, { passive: true });
  window.addEventListener("resize", updateNavigation);
  if (location.hash === "#work") history.replaceState(history.state, "", "#projects");
  if (location.hash) {
    window.addEventListener("load", () => {
      const destination = document.getElementById(location.hash.slice(1));
      if (destination) requestAnimationFrame(() => destination.scrollIntoView({ behavior: "instant" }));
    }, { once: true });
  }
  updateNavigation();
})();
