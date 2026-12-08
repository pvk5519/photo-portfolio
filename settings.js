// Optional: edit these in GitHub. Leave email blank to keep it off the public site.
window.PORTFOLIO = {
  name: "Pavlo K.",
  intro: "I build inspection systems, custom hardware, and tools that bring software and machinery together.",
  about: "I’m a Penn State Abington IT graduate and an IT & Engineering Assistant at Penn State. I work where software meets hardware: designing parts in Fusion 360, making them with CNC machining or 3D printing, and troubleshooting the electronics and software that make the whole system work.",
  aboutProjects: "I helped take a can-inspection system from a bench prototype to final testing on a conveyor supplied by Yards Brewing. I also built a portable Linux Cyberdeck and mentored students on a horn antenna radio telescope. My background in graphic design still influences how I build: I think about how something will be made, installed, and used.",
  email: ""
};

(() => {
  const settings = window.PORTFOLIO || {};
  if (settings.name) document.querySelectorAll("[data-name]").forEach(node => node.textContent = settings.name);
  if (settings.intro && document.getElementById("intro-copy")) document.getElementById("intro-copy").textContent = settings.intro;
  if (settings.about && document.getElementById("about-copy")) document.getElementById("about-copy").textContent = settings.about;
  if (settings.aboutProjects && document.getElementById("about-projects")) document.getElementById("about-projects").textContent = settings.aboutProjects;
  const contact = document.getElementById("contact");
  if (contact && typeof settings.email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(settings.email)) {
    contact.href = "mailto:" + encodeURI(settings.email);
    contact.hidden = false;
  }
})();
