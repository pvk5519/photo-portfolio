(() => {
  "use strict";
  // Edit the cards below. For your own image, use "project-media/filename.jpg"
  // and describe the photo in imageAlt. Leave both blank to show a diagram.
  const projects = [
    {
      category: "Machine vision",
      title: "Can inspection system",
      description: "I helped build a camera system that inspects cans on a brewery conveyor. My work included the camera mount and motion controls, timing each photo so the can was centered, and integrating the on-device classifier.",
      tags: ["Raspberry Pi", "Hailo-8", "Computer vision"],
      icon: "inspection", image: "", imageAlt: ""
    },
    {
      category: "Embedded hardware",
      title: "Portable Linux cyberdeck",
      description: "I built a portable Linux workstation around a Raspberry Pi 5, with a touch display, battery power, and LoRa communications. I designed the enclosure in Fusion 360 and fabricated parts with CNC machining and 3D printing.",
      tags: ["Linux", "Fusion 360", "Rapid prototyping"],
      icon: "computer", image: "", imageAlt: ""
    },
    {
      category: "Fabrication & motion",
      title: "Custom three-axis CNC",
      description: "I assembled a stepper-driven CNC mill and set it up for prototyping. I used Fusion 360 to create toolpaths, then set up and machined parts in aluminum, wood, and plastics.",
      tags: ["CNC milling", "CAM & G-code", "Calibration"],
      icon: "mill", image: "", imageAlt: ""
    },
    {
      category: "Instrumentation",
      title: "Horn antenna radio telescope",
      description: "I helped build and calibrate an amateur radio telescope at Penn State Abington. I mentored student builders and worked through assembly and signal troubleshooting with the team.",
      tags: ["RF hardware", "Calibration", "Testing"],
      icon: "radio", image: "", imageAlt: ""
    }
  ];
  const diagrams = {
    inspection: "M10 23v-8h8m20 0h8v8m0 10v8h-8m-20 0h-8v-8M20 28a8 8 0 1 0 16 0 8 8 0 1 0-16 0m8-14v5m0 18v5",
    computer: "M10 13h36v24H10zM6 44h44M16 21l5 4-5 4m10 0h8",
    mill: "M9 11h38v34H9zM9 17h38M28 17v10m-4 0h8v7l-4 4-4-4zM15 40h11m4 0h11",
    radio: "M14 13c-1 18 10 29 28 28M14 13l28 28m-14-14 10-10m-6-1c5-5 12-5 17 0m-19-4c7-7 17-7 24 0M23 40l-4 8h18"
  };
  const ns = "http://www.w3.org/2000/svg";
  const grid = document.getElementById("project-grid");
  if (!grid) return;
  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }
  function diagram(kind) {
    const media = element("div", "project-diagram");
    media.setAttribute("aria-hidden", "true");
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 56 56");
    svg.setAttribute("fill", "none");
    const path = document.createElementNS(ns, "path");
    path.setAttribute("d", diagrams[kind] || diagrams.inspection);
    path.setAttribute("stroke", "currentColor");
    path.setAttribute("stroke-width", "1.4");
    path.setAttribute("stroke-linecap", "round");
    path.setAttribute("stroke-linejoin", "round");
    svg.append(path);
    media.append(svg);
    return media;
  }
  for (const project of projects) {
    const card = element("article", "project-card");
    const visual = diagram(project.icon);
    if (/^project-media\/[\w .#()\/-]+\.(?:jpe?g|png|webp|avif)$/i.test(project.image)) {
      const img = element("img", "project-photo");
      img.alt = project.imageAlt || project.title;
      img.loading = "lazy";
      img.addEventListener("error", () => img.replaceWith(visual), {once:true});
      img.src = project.image.split("/").map(encodeURIComponent).join("/");
      card.append(img);
    } else card.append(visual);
    const body = element("div", "project-body");
    body.append(element("p", "tech-label project-category", project.category),
      element("h3", "", project.title), element("p", "project-description", project.description));
    const tags = element("ul", "project-tags");
    tags.setAttribute("aria-label", "Tools and skills");
    for (const label of project.tags) tags.append(element("li", "", label));
    body.append(tags);
    card.append(body);
    grid.append(card);
  }
})();
