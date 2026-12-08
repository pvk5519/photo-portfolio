"use strict";

const $ = (id) => document.getElementById(id);
const settings = window.PORTFOLIO || {};
if (settings.name) {
  document.querySelectorAll("[data-name]").forEach(el => { el.textContent = settings.name; });
  document.title = settings.name + " | Engineering Portfolio";
}
if (settings.intro) $("intro-copy").textContent = settings.intro;
if (settings.about) $("about-copy").textContent = settings.about;
if (settings.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(settings.email)) {
  $("contact").href = "mailto:" + encodeURI(settings.email);
  $("contact").hidden = false;
}

const readable = (s) => s.replace(/^\d{1,3}[-_. ]+/, "").replace(/[-_]+/g, " ").trim();
const label = (s) => {
  const clean = readable(s);
  return clean.slice(0, 1).toUpperCase() + clean.slice(1);
};
const imageUrl = (path) => path.split("/").map(encodeURIComponent).join("/");
const viewer = $("viewer");
let photos = [], visible = [], viewerSet = [], current = 0, selected = "", coverPhoto;

function updateViewer() {
  const photo = viewerSet[current];
  $("viewer-image").src = imageUrl(photo.src);
  $("viewer-image").alt = photo.alt;
  $("viewer-caption").textContent = photo.title + " · " + (current + 1) + " of " + viewerSet.length;
  $("prev").hidden = $("next").hidden = viewerSet.length < 2;
}
function see(index, set) {
  viewerSet = set;
  current = index;
  updateViewer();
  if (!viewer.open) viewer.showModal();
  $("close-viewer").focus();
}
function move(amount) {
  if (viewerSet.length < 2) return;
  current = (current + amount + viewerSet.length) % viewerSet.length;
  updateViewer();
}
$("cover").addEventListener("click", event => { if (coverPhoto) { event.preventDefault(); see(photos.indexOf(coverPhoto), photos); } });
$("close-viewer").addEventListener("click", () => viewer.close());
$("prev").addEventListener("click", () => move(-1));
$("next").addEventListener("click", () => move(1));
viewer.addEventListener("click", e => { if (e.target === viewer) viewer.close(); });
viewer.addEventListener("keydown", e => {
  if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
    e.preventDefault();
    move(e.key === "ArrowRight" ? 1 : -1);
  }
});

function renderGrid() {
  visible = photos.filter(photo => !selected || photo.collection === selected);
  const fragment = new DocumentFragment();
  visible.forEach((photo, i) => {
    const figure = document.createElement("figure");
    figure.className = "photo";
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("aria-label", "View " + photo.title);
    const img = document.createElement("img");
    img.src = imageUrl(photo.src);
    img.alt = photo.alt;
    img.loading = "lazy";
    img.decoding = "async";
    button.append(img);
    button.addEventListener("click", () => see(i, visible));
    const caption = document.createElement("figcaption");
    const title = document.createElement("span");
    title.textContent = photo.title;
    const category = document.createElement("span");
    category.textContent = photo.collection;
    category.className = "category";
    caption.append(title, category);
    figure.append(button, caption);
    fragment.append(figure);
  });
  $("grid").replaceChildren(fragment);
  $("gallery-status").textContent = visible.length + (visible.length === 1 ? " photograph" : " photographs");
}
function render() {
  if (!photos.length) return;
  coverPhoto = photos.find(p => p.cover) || photos[0];
  $("cover").href = imageUrl(coverPhoto.src);
  $("cover-photo").src = imageUrl(coverPhoto.src);
  $("cover-photo").alt = coverPhoto.alt;
  $("cover-caption").textContent = coverPhoto.title;
  const categories = [...new Set(photos.map(p => p.collection))].sort();
  for (const collection of ["", ...categories]) {
    const btn = document.createElement("button");
    btn.className = "filter";
    btn.type = "button";
    btn.textContent = collection || "All projects";
    btn.dataset.collection = collection;
    btn.setAttribute("aria-pressed", String(collection === selected));
    btn.addEventListener("click", () => {
      selected = collection;
      for (const b of $("filters").children) b.setAttribute("aria-pressed", String(b === btn));
      renderGrid();
    });
    $("filters").append(btn);
  }
  renderGrid();
}
document.addEventListener("click", event => {
  const link = event.target.closest(".project-gallery-link");
  if (!link) return;
  const button = [...$("filters").children].find(b => b.dataset.collection === link.dataset.collection);
  if (button) button.click();
});

async function start() {
  loadPhotos([]);
  if (location.protocol !== "file:") {
    let entries = [];
    try {
      const res = await fetch("./gallery.json", {cache:"no-cache"});
      if (!res.ok) throw new Error("Gallery data unavailable");
      const payload = await res.json();
      if (Array.isArray(payload)) entries = payload;
    } catch (error) { console.warn(error.message); }
    if (entries.length && !viewer.open) loadPhotos(entries);
  }
}
function loadPhotos(entries) {
  photos = [...(window.PROJECT_PHOTOS || []), ...entries].filter(p => p && /^(?:photos\/|assets\/project-)/.test(p.src || "")).map(p => {
    const parts = p.src.split("/");
    const stem = parts.at(-1).replace(/\.[^.]+$/, "");
    const title = p.title || label(stem);
    return {src:p.src, title, alt:p.alt || title,
      collection:p.collection || (parts.length > 2 ? label(parts[1]) : "Unsorted"),
      cover:p.cover || /^(?:\d{1,3}[-_. ]+)?cover(?:[-_. ]|$)/i.test(stem)};
  });
  if (photos.length) $("filters").replaceChildren();
  render();
}
start();
