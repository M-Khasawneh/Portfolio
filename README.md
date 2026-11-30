# Mohammad Khasawneh | Developer Portfolio

Full-stack developer based in Amman, Jordan. I build web applications with .NET and React. This portfolio brings together selected projects, technical skills, training, and education.

[Resume (PDF)](media/resume.pdf) · [LinkedIn](https://www.linkedin.com/in/mohammad-khasawneh/)

## Selected projects

| Project | Scope | Technologies |
| --- | --- | --- |
| [STMS](https://github.com/M-Khasawneh/STMS) | Procurement and tender management platform covering purchase approvals, supplier bidding, bid evaluation, and award decisions. | C#, ASP.NET Core MVC, EF Core, SQL Server |
| [Triplus](https://github.com/M-Khasawneh/Graduation-Project) | Tourism booking platform for browsing travel packages and managing reservations, with dashboards for tourism companies and administrators. | Laravel, PHP, MySQL, React, Inertia.js, HTML, CSS |
| **Mirhal (مرحال)** · In development | Car rental marketplace for comparing vehicles and prices, with customer reservations and rental company dashboards planned. | .NET 10, ASP.NET Core MVC, EF Core, SQL Server |

## Portfolio features

- Interactive Mission Control intro with an Amman clock, audio controls, and a skip option.
- Responsive layouts for the skills, experience, and project sections.
- Reduced-motion support for the intro and page transitions.

## Run locally

The portfolio uses HTML, CSS, and vanilla JavaScript. With Git and Python 3 installed, start a local server from the repository root.

```sh
git clone https://github.com/M-Khasawneh/Portfolio.git
cd Portfolio
python3 -m http.server 8000 --bind 127.0.0.1
```

On Windows, use `py -m http.server 8000 --bind 127.0.0.1`. Open the [local preview](http://127.0.0.1:8000/).

## Repository structure

| Path | Purpose |
| --- | --- |
| [`index.html`](index.html) and [`style.css`](style.css) | Page structure, layout, and animations. |
| [`profile.js`](profile.js) | Profile, skills, experience, project details, and contact links. |
| [`app.js`](app.js) | Renders portfolio content and handles the Work and Education tabs. |
| [`flight.js`](flight.js) | Intro playback, audio controls, and the Jordan-time clock. |
| [`media/`](media) and [`fonts/`](fonts) | Project visuals, resume, intro media, and local fonts. |

## Asset credits

Intro media by Hien Dao, used with permission. Font and technology icon license notices are included in [`fonts/`](fonts) and [`media/tech/`](media/tech).
