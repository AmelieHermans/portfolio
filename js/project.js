const page = document.querySelector("#project-page");
const raw = new URLSearchParams(location.search).get("id");
const index = raw === null ? NaN : Number(raw);
const template = Number.isInteger(index)
  ? document.getElementById("project-detail-" + index)
  : null;

if (!template && !page.dataset.title) {
  page.innerHTML =
    '<div class="project-page-inner mx-auto max-w-300"><h1>Project niet gevonden.</h1><a href="index.html#projecten">← Terug naar projecten</a></div>';
} else {
  const projectTitle = template ? template.dataset.title : page.dataset.title;
  document.title = projectTitle + " — Amélie Hermans";

  if (template) page.append(template.content.cloneNode(true));

  const viewer = page.querySelector(".gallery-dialog");
  const large = viewer.querySelector(".gallery-large");
  const counts = viewer.querySelectorAll(".gallery-count");
  const images = [...page.querySelectorAll(".gallery-open")];

  let current = 0;
  let trigger;

  function showImage(next) {
    current = (next + images.length) % images.length;
    const image = images[current].querySelector("img");

    large.src = image.src;
    large.alt = image.alt;

    viewer.querySelector(".gallery-caption").textContent =
      images[current].dataset.caption || projectTitle;

    counts.forEach((count) => {
      count.textContent = current + 1 + " / " + images.length;
    });
  }

  images.forEach((button, imageIndex) =>
    button.addEventListener("click", (event) => {
      if (
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;

      event.preventDefault();
      trigger = button;
      showImage(imageIndex);
      viewer.showModal();
    }),
  );

  viewer
    .querySelector(".gallery-close")
    .addEventListener("click", () => viewer.close());

  // Vorige afbeelding: mobiel en desktop
  viewer.querySelectorAll(".gallery-prev").forEach((button) => {
    button.addEventListener("click", () => showImage(current - 1));
  });

  // Volgende afbeelding: mobiel en desktop
  viewer.querySelectorAll(".gallery-next").forEach((button) => {
    button.addEventListener("click", () => showImage(current + 1));
  });

  viewer.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showImage(current - 1);
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      showImage(current + 1);
    }
  });

  viewer.addEventListener("click", (event) => {
    if (event.target === viewer) viewer.close();
  });

  viewer.addEventListener("close", () => trigger?.focus());

  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    page.querySelectorAll(".project-nav-link").forEach((link) =>
      link.addEventListener("click", (event) => {
        if (
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey
        )
          return;

        event.preventDefault();
        const destination = link.href;

        page.classList.add(
          link.classList.contains("next")
            ? "project-exit-next"
            : "project-exit-previous",
        );

        setTimeout(() => location.assign(destination), 260);
      }),
    );
  }
}

const iconPaths = {
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4M11 8v6m-3-3h6"/>',
  back: '<path d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"/>',
};

function heroIcon(name) {
  return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${iconPaths[name]}</svg>`;
}

document.querySelectorAll(".gallery-open > span").forEach((label) => {
  if (!label.querySelector("span")) {
    label.innerHTML = heroIcon("search") + " Vergroot";
  }
});

document
  .querySelectorAll('.project-back,nav a[href="index.html#projecten"]')
  .forEach((link) => {
    const icon = link.querySelector(".project-back-icon");
    if (icon) icon.outerHTML = heroIcon("back");
  });
