(() => {
  "use strict";

  const state = {
    query: "",
    filter: "all"
  };

  function normalize(value) {
    return String(value || "").trim().toLowerCase();
  }

  function projectMatches(project) {
    const query = normalize(state.query);
    const filter = normalize(state.filter);

    const searchable = [
      project.title,
      project.type,
      project.status,
      project.summary,
      project.details,
      ...(project.tags || [])
    ].join(" ").toLowerCase();

    const matchesQuery = !query || searchable.includes(query);
    const matchesFilter = filter === "all" ||
      (project.tags || []).some((tag) => normalize(tag) === filter) ||
      normalize(project.type).includes(filter);

    return matchesQuery && matchesFilter;
  }

  function emitChange() {
    window.dispatchEvent(new CustomEvent("naki:project-filter", {
      detail: { ...state }
    }));
  }

  document.addEventListener("DOMContentLoaded", () => {
    const input = document.getElementById("projectSearch");
    const filters = document.getElementById("projectFilters");

    if (input) {
      input.addEventListener("input", () => {
        state.query = input.value;
        emitChange();
      });
    }

    if (filters) {
      filters.addEventListener("click", (event) => {
        const button = event.target.closest("[data-filter]");
        if (!button) return;

        state.filter = button.dataset.filter || "all";

        filters.querySelectorAll("[data-filter]").forEach((item) => {
          item.classList.toggle("is-active", item === button);
        });

        emitChange();
      });
    }
  });

  window.NakiProjectSearch = {
    matches: projectMatches,
    state
  };
})();
