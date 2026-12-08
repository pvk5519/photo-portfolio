(() => {
  "use strict";
  const projects = [
    {
      "category": "Machine vision",
      "title": "Yards Brewing can inspection",
      "description": "Our Penn State Abington team started with a benchtop prototype to inspect unlidded cans. We mounted the system on a conveyor supplied by Yards Brewing and are in the final stages of testing. I worked on the camera mount, motion controls, capture timing, and integration of the on-device classifier.",
      "tags": [
        "Raspberry Pi 5",
        "Hailo-8",
        "Computer vision"
      ],
      "icon": "inspection",
      "image": "assets/project-yards-bench-rig.webp",
      "imageAlt": "Camera inspection bench rig with its touchscreen",
      "collection": "Yards Brewing"
    },
    {
      "category": "Embedded hardware",
      "title": "Portable Linux cyberdeck",
      "description": "I built a portable Ubuntu workstation during my Penn State internship. It pairs a Raspberry Pi 5 (16 GB) and 256 GB NVMe SSD with a 7-inch touchscreen, integrated keyboard and touchpad, and a 20,000 mAh battery. I iterated on the enclosure in Fusion 360, moving from 3D-printed fit tests to CNC-machined aluminum parts, and demoed it at Penn State’s Impact Forum.",
      "tags": [
        "Raspberry Pi 5",
        "Fusion 360",
        "Meshtastic / LoRa",
        "CNC & 3D printing"
      ],
      "icon": "computer",
      "image": "assets/project-cyberdeck-demo-table.webp",
      "imageAlt": "Powered-on Cyberdeck and its enclosure parts",
      "collection": "Cyberdeck"
    },
    {
      "category": "Field repair",
      "title": "Industrial CNC repair & calibration",
      "description": "I repaired and calibrated a three-axis industrial CNC machine for a metal siding company. The gallery shows the machine, its operator controls, and the wiring inside the drive cabinet.",
      "tags": [
        "CNC repair",
        "Calibration",
        "Troubleshooting"
      ],
      "icon": "mill",
      "image": "assets/project-industrial-cnc-spindle.webp",
      "imageAlt": "Spindle and machine bed of the industrial CNC",
      "collection": "Industrial CNC"
    },
    {
      "category": "Robotics",
      "title": "Mini Pupper vision & tracking",
      "description": "I modified a MangDang Mini Pupper quadruped to add a camera-based vision system and visual tracking. The robot platform is MangDang’s; the vision and tracking integration was my contribution.",
      "tags": [
        "Mini Pupper",
        "Computer vision",
        "Visual tracking"
      ],
      "icon": "inspection",
      "image": "assets/project-robot-dog-bench.webp",
      "imageAlt": "Yellow robot dog prototype next to enclosure panels",
      "collection": "Robot Dog"
    },
    {
      "category": "Fabrication & motion",
      "title": "Custom three-axis CNC",
      "description": "I assembled a stepper-driven CNC mill and set it up for university prototyping. I used Fusion 360 to create toolpaths and machined parts in aluminum, wood, and plastics.",
      "tags": [
        "CNC milling",
        "CAM & G-code",
        "Calibration"
      ],
      "icon": "mill",
      "image": "assets/project-university-cnc-build.webp",
      "imageAlt": "Custom CNC machine and its control laptop",
      "collection": "University CNC"
    },
    {
      "category": "Instrumentation",
      "title": "Horn antenna radio telescope",
      "description": "I helped build and calibrate an amateur radio telescope at Penn State Abington. I mentored student builders and worked through assembly and signal troubleshooting with the team.",
      "tags": [
        "RF hardware",
        "Calibration",
        "Testing"
      ],
      "icon": "radio",
      "image": "assets/project-radio-telescope-horn.webp",
      "imageAlt": "Foil-lined horn antenna radio telescope mounted on a tripod",
      "collection": "Radio Astronomy"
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
    if (/^(?:project-media|assets)\/[\w .#()\/-]+\.(?:jpe?g|png|webp|avif)$/i.test(project.image)) {
      const img = element("img", project.collection === "Radio Astronomy" ? "project-photo project-photo-portrait" : "project-photo");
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
    if (project.collection) {
      const link = element("a", "project-gallery-link", "View project photos");
      link.href = "#work";
      link.dataset.collection = project.collection;
      body.append(link);
    }
    card.append(body);
    grid.append(card);
  }
})();
