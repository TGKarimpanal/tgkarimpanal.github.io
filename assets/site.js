const canvas = document.querySelector("#trajectories");
if (canvas) {
  const context = canvas.getContext("2d");
  const columns = 14;
  const rows = 12;
  const step = 45;
  const left = 68;
  const top = 54;

  if (context) {
    for (let y = 0; y < rows; y += 1) {
      for (let x = 0; x < columns; x += 1) {
        const spacing = Math.hypot(x - 6.5, y - 5);
        context.fillStyle = `rgba(214, 220, 255, ${Math.max(0.12, 0.4 - spacing * 0.03)})`;
        context.beginPath();
        context.arc(left + x * step, top + y * step, 1.85, 0, Math.PI * 2);
        context.fill();
      }
    }

    const start = [left + step, top + 9 * step];
    const end = [left + 11 * step, top + 3 * step];
    const paths = [
      { points: [176, 42, 464, 30], colour: "#bcc9ff", alpha: 0.61, dash: [5, 9] },
      { points: [104, 251, 418, 335], colour: "#bcc9ff", alpha: 0.68, dash: [5, 9] },
      { points: [299, 590, 569, 501], colour: "#bcc9ff", alpha: 0.57, dash: [5, 9] },
      { points: [247, 420, 344, 127], colour: "#ffb893", alpha: 1, dash: [] },
    ];
    for (const path of paths) {
      context.beginPath();
      context.moveTo(...start);
      context.bezierCurveTo(...path.points, ...end);
      context.globalAlpha = path.alpha;
      context.lineWidth = path.dash.length ? 2 : 4;
      context.strokeStyle = path.colour;
      context.setLineDash(path.dash);
      context.stroke();
    }
    context.globalAlpha = 1;
    context.setLineDash([]);
    context.strokeStyle = "#ffb893";
    context.lineWidth = 1.5;
    context.beginPath();
    context.arc(...end, 19, 0, Math.PI * 2);
    context.stroke();

    for (const point of [start, end]) {
      context.fillStyle = "#ffcfad";
      context.beginPath();
      context.arc(...point, 6, 0, Math.PI * 2);
      context.fill();
    }
  }
}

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
