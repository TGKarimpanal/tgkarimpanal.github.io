const announcements = document.querySelector("[data-announcements]");
if (announcements) {
  const list = announcements.querySelector(".news-list");
  const slides = [...announcements.querySelectorAll(".news-list > li:not([hidden])")];
  const controls = announcements.querySelector(".news-controls");
  const position = announcements.querySelector("[data-news-position]");
  const status = announcements.querySelector("[data-news-status]");
  const toggle = announcements.querySelector("[data-news-toggle]");
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let index = 0;
  let timer;
  let playing = !motion.matches;
  let hovering = false;
  let focused = false;

  function showAnnouncement(nextIndex) {
    index = (nextIndex + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      slide.toggleAttribute("data-active", slideIndex === index);
      slide.inert = slideIndex !== index;
    });
    position.textContent = `${index + 1} / ${slides.length}`;
  }

  function scheduleAnnouncement() {
    window.clearTimeout(timer);
    if (playing && !hovering && !focused && !document.hidden) {
      timer = window.setTimeout(() => {
        showAnnouncement(index + 1);
        scheduleAnnouncement();
      }, 7000);
    }
  }

  function moveAnnouncement(offset) {
    showAnnouncement(index + offset);
    status.textContent = `Announcement ${index + 1} of ${slides.length}. ${slides[index].querySelector("p").textContent}`;
    scheduleAnnouncement();
  }

  function updatePlayback() {
    toggle.textContent = playing ? "Pause" : "Play";
    toggle.setAttribute("aria-label", playing ? "Pause announcement rotation" : "Play announcement rotation");
    scheduleAnnouncement();
  }

  if (slides.length > 1) {
    announcements.querySelector("[data-news-back]").addEventListener("click", () => moveAnnouncement(-1));
    announcements.querySelector("[data-news-next]").addEventListener("click", () => moveAnnouncement(1));
    toggle.addEventListener("click", () => {
      playing = !playing;
      updatePlayback();
    });
    announcements.addEventListener("pointerenter", event => {
      if (event.pointerType === "touch") return;
      hovering = true;
      scheduleAnnouncement();
    });
    announcements.addEventListener("pointerleave", () => {
      hovering = false;
      scheduleAnnouncement();
    });
    announcements.addEventListener("focusin", event => {
      focused = list.contains(event.target);
      scheduleAnnouncement();
    });
    announcements.addEventListener("focusout", event => {
      focused = list.contains(event.relatedTarget);
      scheduleAnnouncement();
    });
    document.addEventListener("visibilitychange", scheduleAnnouncement);
    motion.addEventListener("change", () => {
      if (motion.matches) playing = false;
      updatePlayback();
    });
    showAnnouncement(0);
    announcements.setAttribute("data-enhanced", "");
    controls.hidden = false;
    updatePlayback();
  }
}

const filters = document.querySelector("#publication-filters");
if (filters) {
  const search = document.querySelector("#publication-search");
  const year = document.querySelector("#publication-year");
  const count = document.querySelector("#publication-count");
  const publications = [...document.querySelectorAll("[data-publication-year]")];

  function filterPublications() {
    const query = search.value.toLocaleLowerCase().trim();
    let matches = 0;
    for (const publication of publications) {
      const matchYear = !year.value || publication.dataset.publicationYear === year.value;
      const matchText = publication.textContent.toLocaleLowerCase().includes(query);
      publication.hidden = !(matchYear && matchText);
      if (!publication.hidden) matches += 1;
    }
    count.textContent = matches === 0 ? "No matching publications." : `${matches} publication${matches === 1 ? "" : "s"}`;
  }

  for (const date of new Set(publications.map(paper => paper.dataset.publicationYear))) {
    year.add(new Option(date, date));
  }
  search.addEventListener("input", filterPublications);
  year.addEventListener("change", filterPublications);
  filters.addEventListener("submit", event => event.preventDefault());
  filters.addEventListener("reset", () => requestAnimationFrame(filterPublications));
  filters.hidden = false;
  filterPublications();
}
