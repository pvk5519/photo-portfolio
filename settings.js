// Optional: edit these in GitHub. Leave email blank to keep it off the public site.
window.PORTFOLIO = {
  name: "Pavlo K.",
  intro: "I build inspection systems, custom hardware, and tools that bring software and machinery together.",
  about: "I’m an IT graduate and engineering assistant working across automation, electronics, and fabrication.",
  email: ""
};

(() => {
  const settings = window.PORTFOLIO || {};
  if (settings.name) document.querySelectorAll("[data-name]").forEach(node => node.textContent = settings.name);
  if (settings.intro && document.getElementById("intro-copy")) document.getElementById("intro-copy").textContent = settings.intro;
  if (settings.about && document.getElementById("about-copy")) document.getElementById("about-copy").textContent = settings.about;
  const contact = document.getElementById("contact");
  if (contact && typeof settings.email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(settings.email)) {
    contact.href = "mailto:" + encodeURI(settings.email);
    contact.hidden = false;
  }
})();
