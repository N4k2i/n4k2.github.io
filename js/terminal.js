(() => {
  "use strict";

  const lines = [
    { text: "> locating identity record...", delay: 120 },
    { text: "> loading profile...", delay: 430 },
    { text: "> loading projects...", delay: 760 },
    { text: "> loading lore database...", delay: 1080 },
    { text: "> checking project scope...", delay: 1400 },
    { text: "> warning: scope exceeds recommended limits.", delay: 1730 },
    { text: "> system ready.", delay: 2050, ok: true }
  ];

  function renderBootSequence() {
    const target = document.getElementById("bootLines");
    const button = document.getElementById("enterSite");
    const screen = document.getElementById("bootScreen");

    if (!target || !button || !screen) return;

    button.style.opacity = "0";
    button.style.pointerEvents = "none";

    lines.forEach((line) => {
      window.setTimeout(() => {
        const p = document.createElement("p");
        p.textContent = line.text;
        if (line.ok) p.classList.add("ok");
        target.appendChild(p);
      }, line.delay);
    });

    window.setTimeout(() => {
      button.style.opacity = "1";
      button.style.pointerEvents = "auto";
      button.focus({ preventScroll: true });
    }, 2250);

    const enter = () => {
      screen.classList.add("is-hidden");
      document.body.classList.remove("no-scroll");
      sessionStorage.setItem("naki-boot-seen", "1");
    };

    button.addEventListener("click", enter);

    if (sessionStorage.getItem("naki-boot-seen") === "1") {
      screen.classList.add("is-hidden");
      document.body.classList.remove("no-scroll");
    } else {
      document.body.classList.add("no-scroll");
    }
  }

  document.addEventListener("DOMContentLoaded", renderBootSequence);
})();
