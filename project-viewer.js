(() => {
  const dialog = document.querySelector("#viewer");
  const photos = Array.from(document.querySelectorAll("[data-gallery-photo]"));
  if (!dialog || typeof dialog.showModal !== "function" || !photos.length) return;
  const photo = document.querySelector("#viewer-image");
  const caption = document.querySelector("#viewer-caption");
  const close = document.querySelector("#close-viewer");
  const next = document.querySelector("#next");
  const prev = document.querySelector("#prev");
  let current = 0, opener = null;
  function show(index) {
    current = (index + photos.length) % photos.length;
    const source = photos[current];
    photo.src = source.href;
    photo.alt = source.querySelector("img").alt;
    caption.textContent = source.dataset.caption + " · " + (current + 1) + " of " + photos.length;
  }
  prev.hidden = next.hidden = photos.length < 2;
  photos.forEach((link, index) => link.addEventListener("click", event => {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    opener = link;
    show(index);
    dialog.showModal();
    close.focus();
  }));
  close.addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () => opener?.focus());
  dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
  prev.addEventListener("click", () => show(current - 1));
  next.addEventListener("click", () => show(current + 1));
  dialog.addEventListener("keydown", event => {
    if (photos.length > 1 && (event.key === "ArrowRight" || event.key === "ArrowLeft")) {
      event.preventDefault();
      show(current + (event.key === "ArrowRight" ? 1 : -1));
    }
  });
})();
