# Solaris — Deep Space Observatory

A planetary data observatory with accessible tab navigation. Eight
planets, verified astronomical data, and a color system that shifts
the entire interface to match each planet's signature hue.

Built as an original reimagining of the freeCodeCamp Planets Tablist
project.

## Live Demo

[View Live](https://simeonatarr231.github.io/solaris/)

---

## About

Solaris presents each planet of the solar system as a mission briefing
in a deep-space observatory log. Switching tabs updates the entire
interface color to match the active planet — from Mercury's warm grey
to Neptune's deep blue. All data is verified via NASA Solar System
Exploration and Space.com.

---

## Features

- Eight planets with verified astronomical data
- Full ARIA tab pattern — role, aria-selected, aria-controls
- Keyboard navigation — arrow keys, Home, End
- Per-planet color system bleeding into header, footer, and tabs
- Animated panel fade-in on tab switch
- Full light and dark mode
- Responsive down to mobile

---

## Built With

- HTML5 — semantic structure with ARIA roles
- CSS3 — dynamic custom property injection, color-mix(), grid
- Vanilla JavaScript — tab state, ARIA management, keyboard navigation
- Google Fonts — Orbitron, Inter

---

## JavaScript Concepts Practiced

- Tab state with one-active-at-a-time constraint
- ARIA attribute management via JavaScript
- Keyboard navigation with arrow keys, Home, End
- Modular wrapping with modulo operator
- Dynamic CSS custom property injection via setProperty()
- Template literal HTML generation with Array.map().join()
- Render function separation (renderTabs vs renderPanel)

---

## Project Structure
solaris/
├── index.html
├── style.css
├── script.js
└── README.md

---

## Local Setup

```bash
git clone https://github.com/SimeonATarr231/solaris.git
cd solaris
```

---

## Designed & Built by [Simeon Aseon Tarr](https://github.com/SimeonATarr231)

© 2025 Tarr. All rights reserved.