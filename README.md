# Mohammad Khasawneh | Portfolio

Personal portfolio of Mohammad Khasawneh, a full stack developer based in Amman, Jordan. The site has an interactive space-themed intro, a project showcase, and links to my résumé and profiles.

[View the live portfolio](https://m-khasawneh.github.io/Portfolio/)

## Featured projects

| Project | Description |
| --- | --- |
| [STMS](https://github.com/M-Khasawneh/STMS) | Procurement and tender management, from purchase requests to award decisions. |
| [Triplus](https://github.com/M-Khasawneh/Graduation-Project) | A tourism booking platform for discovering destinations, browsing packages, and managing reservations. |
| Mirhal (مرحال) | A car rental marketplace in development. |

## Run locally

The site uses plain HTML, CSS, and JavaScript. It can be served directly from the repository root.

```sh
git clone https://github.com/M-Khasawneh/Portfolio.git
cd Portfolio
python -m http.server 8000
```

Open [the local preview](http://localhost:8000/) in your browser. Select **Engage Blackhole Run** to play the intro, or open the [projects section](http://localhost:8000/#projects) directly.

To update the portfolio content, edit [`profile.js`](profile.js). The page structure and styles are in [`index.html`](index.html) and [`style.css`](style.css), and the intro is implemented in [`flight.js`](flight.js).

## Credits

The intro media comes from [Hien Dao’s portfolio](https://hiendao.dev/) and is used with permission. Font and technology logo licenses are included in [`fonts`](fonts) and [`media/tech`](media/tech).
