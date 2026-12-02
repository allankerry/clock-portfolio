<div align="center">

# Allan Kerry — The Portfolio Clock

**A chunky octagon wall clock that tells the real time and spells PORTFOLIO. Every letter is a piece of Allan's work.**

![HTML5](https://img.shields.io/badge/HTML5-orange?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-blue?logo=css3&logoColor=white)
![Vanilla JS](https://img.shields.io/badge/Vanilla_JS-yellow?logo=javascript&logoColor=black)
![No dependencies](https://img.shields.io/badge/dependencies-none-brightgreen)

![Desktop view](assets/screenshots/desktop.png)

</div>

## About

Allan Kerry is a web designer and developer. The page is a lemon-yellow hero with a big octagon clock: eight glossy black bars frame a white face, and ten chunky 3D shapes spell **P O R T F O L I O ★** clockwise from the top. The hands follow the visitor's real time; click a letter and they swing round to point at it while a card shows that piece of work.

## What the letters hold

| Letter | Card |
| --- | --- |
| P | Hello |
| O R T F O | The five concept/demo websites: hotel, restaurant, real estate, corporate, school (not client work) |
| L I O | What Allan does: website design, responsive development, business websites and improvements |
| ★ | Contact (email) |
| "Time 2 build" tag | Process |

## Features

- Inline SVG shapes, CSS 3D frame and a spring-physics hand system; no libraries or images.
- Click a letter, press Enter on it, or **drag the face** and the hands follow; "Spin the clock" visits every letter, P to ★.
- After 12 seconds idle, "Back to now" or Escape, the hands return to real time.
- The clock tilts gently after the mouse. A progress row fills as letters are visited.
- Responsive (checked at 1440×900, 768px and 390px) and `prefers-reduced-motion` aware.

## Screenshots

| Desktop | Phone |
| :---: | :---: |
| ![Desktop](assets/screenshots/desktop.png) | ![Phone](assets/screenshots/mobile.png) |

## Run it

Open `index.html` in a browser, or:

```bash
python3 -m http.server 8000
```

Fonts (Clash Display, Cabinet Grotesk, Instrument Serif) load from Fontshare and Google Fonts; offline the page uses system fonts.

## Project structure

```
.
├── index.html
├── css/styles.css   Layout, frame, face, shapes, hands, keycaps
├── js/main.js       Shapes, card content, hands physics, drag, spin, tilt
├── assets/          favicon and screenshots
└── deploy.sh        Asks for a repo name and commit message, then pushes
```

## Customise

Card text is in the `CARDS` array at the top of `js/main.js`; the contact address is the `EMAIL` constant.

## Deploy

```bash
bash deploy.sh
```

Needs Git and the GitHub CLI (`gh auth login`).

Contact: [allankerry100@gmail.com](mailto:allankerry100@gmail.com) · © 2026 Allan Kerry. All rights reserved.
