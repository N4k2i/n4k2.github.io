(() => {
  "use strict";

  function escapeHTML(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function createCard(project, index) {
    const article = document.createElement("article");
    article.className = "project-card reveal is-visible";
    article.dataset.projectId = project.id;

    const tags = (project.tags || [])
      .map((tag) => `<span>${escapeHTML(tag.toUpperCase())}</span>`)
      .join("");

    article.innerHTML = `
      <div class="project-meta">
        <span>PROJECT_${String(index + 1).padStart(2, "0")}</span>
        <span>${escapeHTML(project.status)}</span>
      </div>

      <h3>${escapeHTML(project.title)}</h3>
      <p>${escapeHTML(project.summary)}</p>

      <div class="tag-cloud">
        ${tags}
      </div>

      <button class="button button-ghost" type="button" data-open-project="${escapeHTML(project.id)}">
        OPEN RECORD
      </button>
    `;

    return article;
  }

  function renderProjects() {
    const grid = document.getElementById("projectGrid");
    const empty = document.getElementById("projectEmpty");
    if (!grid || !window.NAKI_SITE) return;

    const projects = window.NAKI_SITE.projects || [];
    const matcher = window.NakiProjectSearch?.matches || (() => true);
    const visible = projects.filter(matcher);

    grid.replaceChildren();

    visible.forEach((project, index) => {
      grid.appendChild(createCard(project, index));
    });

    if (empty) {
      empty.hidden = visible.length !== 0;
    }
  }

  function openProject(id) {
    const project = window.NAKI_SITE?.projects?.find((item) => item.id === id);
    const dialog = document.getElementById("projectDialog");
    const content = document.getElementById("dialogContent");

    if (!project || !dialog || !content) return;

    const tags = (project.tags || [])
      .map((tag) => `<span>${escapeHTML(tag.toUpperCase())}</span>`)
      .join("");

    content.innerHTML = `
      <div class="dialog-inner">
        <p class="eyebrow">PROJECT RECORD</p>
        <h2>${escapeHTML(project.title)}</h2>
        <p>${escapeHTML(project.details || project.summary)}</p>

        <div class="dialog-meta">
          <div>
            <small>TYPE</small>
            <strong>${escapeHTML(project.type)}</strong>
          </div>
          <div>
            <small>STATUS</small>
            <strong>${escapeHTML(project.status)}</strong>
          </div>
        </div>

        <div class="tag-cloud">
          ${tags}
        </div>
      </div>
    `;

    dialog.showModal();
  }

  function setupDialog() {
    const dialog = document.getElementById("projectDialog");
    const close = document.getElementById("dialogClose");

    if (!dialog) return;

    document.addEventListener("click", (event) => {
      const trigger = event.target.closest("[data-open-project]");
      if (!trigger) return;

      openProject(trigger.dataset.openProject);
    });

    close?.addEventListener("click", () => dialog.close());

    dialog.addEventListener("click", (event) => {
      const rect = dialog.getBoundingClientRect();
      const isBackdrop =
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom;

      if (isBackdrop) dialog.close();
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderProjects();
    setupDialog();
  });

  window.addEventListener("naki:project-filter", renderProjects);
})();
