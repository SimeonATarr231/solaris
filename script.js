// SOLARIS — DATA LAYER
const planets = [
  {
    id:          "mercury",
    name:        "Mercury",
    tagline:     "The Swift Planet",
    color:       "#A89880",
    description: "The smallest planet in our solar system and closest to the Sun. Mercury has no atmosphere to retain heat, causing extreme temperature swings between scorching days and freezing nights.",
    data: [
      { label: "Diameter",    value: "4,879 km" },
      { label: "Mass",        value: "3.30 × 10²³ kg" },
      { label: "Distance",    value: "0.39 AU" },
      { label: "Day Length",  value: "58.6 Earth days" },
      { label: "Year Length", value: "88 Earth days" },
      { label: "Moons",       value: "0" },
      { label: "Temp Range",  value: "-180°C to 430°C" },
      { label: "Atmosphere",  value: "Trace — O₂, Na, H₂" },
    ],
  },
  {
    id:          "venus",
    name:        "Venus",
    tagline:     "Earth's Twin — The Inferno",
    color:       "#E8C878",
    description: "The hottest planet in the solar system despite not being closest to the Sun. Venus has a thick atmosphere of carbon dioxide that traps heat in a runaway greenhouse effect.",
    data: [
      { label: "Diameter",    value: "12,104 km" },
      { label: "Mass",        value: "4.87 × 10²⁴ kg" },
      { label: "Distance",    value: "0.72 AU" },
      { label: "Day Length",  value: "243 Earth days" },
      { label: "Year Length", value: "225 Earth days" },
      { label: "Moons",       value: "0" },
      { label: "Temp Range",  value: "465°C avg" },
      { label: "Atmosphere",  value: "CO₂, N₂, SO₂" },
    ],
  },
  {
    id:          "earth",
    name:        "Earth",
    tagline:     "The Blue Marble",
    color:       "#4A9EE8",
    description: "The only known planet to harbor life. Earth's liquid water, protective magnetic field, and oxygen-rich atmosphere create the perfect conditions for complex organisms to thrive.",
    data: [
      { label: "Diameter",    value: "12,742 km" },
      { label: "Mass",        value: "5.97 × 10²⁴ kg" },
      { label: "Distance",    value: "1.00 AU" },
      { label: "Day Length",  value: "23h 56m" },
      { label: "Year Length", value: "365.25 days" },
      { label: "Moons",       value: "1" },
      { label: "Temp Range",  value: "-88°C to 58°C" },
      { label: "Atmosphere",  value: "N₂, O₂, Ar" },
    ],
  },
  {
    id:          "mars",
    name:        "Mars",
    tagline:     "The Red Planet",
    color:       "#D45830",
    description: "A cold desert world with the tallest volcano and deepest canyon in the solar system. Mars shows evidence of ancient liquid water and remains humanity's primary target for future colonization.",
    data: [
      { label: "Diameter",    value: "6,779 km" },
      { label: "Mass",        value: "6.39 × 10²³ kg" },
      { label: "Distance",    value: "1.52 AU" },
      { label: "Day Length",  value: "24h 37m" },
      { label: "Year Length", value: "687 Earth days" },
      { label: "Moons",       value: "2" },
      { label: "Temp Range",  value: "-125°C to 20°C" },
      { label: "Atmosphere",  value: "CO₂, N₂, Ar" },
    ],
  },
  {
    id:          "jupiter",
    name:        "Jupiter",
    tagline:     "The Gas Giant",
    color:       "#C89858",
    description: "The largest planet in the solar system — more than twice the mass of all other planets combined. Jupiter's Great Red Spot is a storm that has raged for over 350 years.",
    data: [
      { label: "Diameter",    value: "139,820 km" },
      { label: "Mass",        value: "1.90 × 10²⁷ kg" },
      { label: "Distance",    value: "5.20 AU" },
      { label: "Day Length",  value: "9h 56m" },
      { label: "Year Length", value: "11.9 Earth years" },
      { label: "Moons",       value: "95" },
      { label: "Temp Range",  value: "-108°C cloud top" },
      { label: "Atmosphere",  value: "H₂, He, CH₄" },
    ],
  },
  {
    id:          "saturn",
    name:        "Saturn",
    tagline:     "Lord of the Rings",
    color:       "#D4B878",
    description: "The jewel of the solar system. Saturn's iconic ring system spans 282,000 km but is only about 10 meters thick on average. It is the least dense planet — it would float on water.",
    data: [
      { label: "Diameter",    value: "116,460 km" },
      { label: "Mass",        value: "5.68 × 10²⁶ kg" },
      { label: "Distance",    value: "9.58 AU" },
      { label: "Day Length",  value: "10h 42m" },
      { label: "Year Length", value: "29.5 Earth years" },
      { label: "Moons",       value: "146" },
      { label: "Temp Range",  value: "-178°C avg" },
      { label: "Atmosphere",  value: "H₂, He, NH₃" },
    ],
  },
  {
    id:          "uranus",
    name:        "Uranus",
    tagline:     "The Ice Giant",
    color:       "#78D4D4",
    description: "Uranus rotates on its side with an axial tilt of 98 degrees — likely the result of a massive collision early in the solar system's history. It is the coldest planetary atmosphere at -224°C.",
    data: [
      { label: "Diameter",    value: "50,724 km" },
      { label: "Mass",        value: "8.68 × 10²⁵ kg" },
      { label: "Distance",    value: "19.2 AU" },
      { label: "Day Length",  value: "17h 14m" },
      { label: "Year Length", value: "84 Earth years" },
      { label: "Moons",       value: "28" },
      { label: "Temp Range",  value: "-224°C avg" },
      { label: "Atmosphere",  value: "H₂, He, CH₄" },
    ],
  },
  {
    id:          "neptune",
    name:        "Neptune",
    tagline:     "The Windswept World",
    color:       "#4878D4",
    description: "The windiest planet in the solar system with gusts reaching 2,100 km/h. Neptune was predicted mathematically before it was observed — its position was calculated from gravitational disturbances to Uranus.",
    data: [
      { label: "Diameter",    value: "49,244 km" },
      { label: "Mass",        value: "1.02 × 10²⁶ kg" },
      { label: "Distance",    value: "30.1 AU" },
      { label: "Day Length",  value: "16h 6m" },
      { label: "Year Length", value: "165 Earth years" },
      { label: "Moons",       value: "16" },
      { label: "Temp Range",  value: "-214°C avg" },
      { label: "Atmosphere",  value: "H₂, He, CH₄" },
    ],
  },
];


// STATE
let activeTab = "earth";


// DOM REFERENCES
const tabStrip      = document.getElementById("tabStrip");
const panelContainer = document.getElementById("panelContainer");
const themeToggle   = document.getElementById("themeToggle");


// PLANET COLOR INJECTION
function setPlanetColor(color) {
  document.documentElement.style.setProperty("--planet-color", color);
}


// RENDER TABS
function renderTabs() {
  tabStrip.innerHTML = "";

  planets.forEach((planet) => {
    const btn = document.createElement("button");
    btn.className    = `tab-btn${planet.id === activeTab ? " is-active" : ""}`;
    btn.dataset.id   = planet.id;
    btn.textContent  = planet.name;
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-selected", planet.id === activeTab ? "true" : "false");
    btn.setAttribute("aria-controls", `panel-${planet.id}`);
    btn.setAttribute("id", `tab-${planet.id}`);
    btn.setAttribute("tabindex", planet.id === activeTab ? "0" : "-1");

    tabStrip.appendChild(btn);
  });
}


// RENDER PANEL
function renderPanel(planetId) {
  const planet = planets.find((p) => p.id === planetId);
  if (!planet) return;

  panelContainer.innerHTML = `
    <div
      class="planet-panel is-active"
      role="tabpanel"
      id="panel-${planet.id}"
      aria-labelledby="tab-${planet.id}"
    >
      <div class="panel-hero">
        <div class="planet-orb"></div>
        <div class="panel-title-block">
          <h2 class="panel-planet-name">${planet.name}</h2>
          <span class="panel-tagline">${planet.tagline}</span>
        </div>
      </div>

      <p class="panel-description">${planet.description}</p>

      <div class="data-grid">
        ${planet.data.map((item) => `
          <div class="data-cell">
            <span class="data-label">${item.label}</span>
            <span class="data-value">${item.value}</span>
          </div>
        `).join("")}
      </div>
    </div>
  `;

  setPlanetColor(planet.color);
}


// ACTIVATE TAB
function activateTab(planetId) {
  activeTab = planetId;
  renderTabs();
  renderPanel(planetId);
}


// KEYBOARD NAVIGATION
function handleTabKeydown(event) {
  const tabs = [...tabStrip.querySelectorAll(".tab-btn")];
  const currentIndex = tabs.findIndex((t) => t.dataset.id === activeTab);

  let nextIndex = null;

  if (event.key === "ArrowRight") {
    nextIndex = (currentIndex + 1) % tabs.length;
  } else if (event.key === "ArrowLeft") {
    nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
  } else if (event.key === "Home") {
    nextIndex = 0;
  } else if (event.key === "End") {
    nextIndex = tabs.length - 1;
  }

  if (nextIndex !== null) {
    event.preventDefault();
    activateTab(tabs[nextIndex].dataset.id);
    tabStrip.querySelector(`[data-id="${tabs[nextIndex].dataset.id}"]`).focus();
  }
}


// EVENT LISTENERS
tabStrip.addEventListener("click", (event) => {
  const btn = event.target.closest(".tab-btn");
  if (!btn) return;
  activateTab(btn.dataset.id);
});

tabStrip.addEventListener("keydown", handleTabKeydown);

themeToggle.addEventListener("click", () => {
  const root    = document.documentElement;
  const current = root.getAttribute("data-theme");
  const next    = current === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  themeToggle.textContent = next === "light" ? "☀" : "☾";
});


// INITIALISE
renderTabs();
renderPanel(activeTab);