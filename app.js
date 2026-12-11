(function () {
  "use strict";

  // Page text that isn't in the CV snapshot (content.js). The impact tiles
  // follow the X-Y-Z pattern: the result, what it is measured by, and what
  // was done to get there. Every number comes from the CV or a project README.
  var UI = {
    en: {
      nav_journey: "Path", nav_impact: "Results", nav_work: "Projects", nav_skills: "Skills", nav_cv: "CV",
      role_prefix: "Physicist (PhD) working on",
      roles: ["LLM evaluation", "scientific computing on HPC", "empirical machine learning"],
      cta_cv: "Read the full CV",
      hint: "The background is a lattice of spins with alternating order, the kind of magnet I modelled in my PhD. Move the pointer and the spins turn toward it. A click sends a wave through them, and the slider heats the lattice until the order melts.",
      temp: "Temperature",
      impact: "Selected results",
      x: "Result", y: "Measured by", z: "By doing",
      tiles: [
        { n: 25, wide: true,
          x: "Evaluated how frontier language models reason on research-level physics",
          y: "Promoted twice in three months, to lead of a pod of 25 scientists",
          z: "Assessed each step of the reasoning as well as the final answer, and documented every evaluation in a structured review against fixed criteria." },
        { n: 12,
          x: "Brought new experts to independent output",
          y: "12 experts onboarded",
          z: "Line-by-line review of their first submissions." },
        { n: 2,
          x: "Shortened turnaround on large calculation campaigns",
          y: "Thousands of calculations on 2 SLURM clusters",
          z: "Automated input generation and post-processing in Python and pymatgen." },
        { n: 3,
          x: "Published first-author papers on correlated perovskite oxides",
          y: "3 publications, PhD graded Excellent (9.54/10)",
          z: "First-principles modelling, then synthesis and characterisation of the same materials in the lab." },
        { n: 3,
          x: "Ran first-principles projects on oxide catalysts and interfaces",
          y: "3 projects: V-doped LaCoO3, WO3-x Magnéli phases, strained SrIrO3/SrTiO3",
          z: "Coordinated between the experimental and computational groups." },
        { n: 42, suffix: "/45", wide: true,
          x: "Built German question answering over DFG and ERC documents with a measured error rate",
          y: "Right passage in the top five for 42 of 45 questions, 0 of 50 answers with an unsupported claim",
          z: "Multilingual vector search with cited answers, tested on 50 questions." },
        { n: 30,
          x: "Set up community science centres across Gujarat",
          y: "A team of 30",
          z: "Drafted the agreements and managed budget and equipment for the team I led." }
      ],
      journey: "Path",
      phases: [
        ["01/2027 – 07/2027", "Cloud and AI training", "IT-Fachkraft für AWS Cloud Computing & AI (IT specialist for AWS cloud computing and AI) at WBS Coding School: a full-time course of 1,150 teaching units. The curriculum covers Linux system administration, networking and security on AWS, cloud programming in Python, data storage and SQL, and the architecture and operation of AWS solutions."],
        ["2026", "Team lead and AI researcher", "Mercor's review of the year placed me in the top 3% of its experts worldwide and the top 2% in Germany.", 0],
        ["2024 – 2026", "Postdoc in Germany", "On a university fellowship.", 1],
        ["2024", "Research visits across India", "Three short stays around the end of the doctorate. Many-body theory and Monte Carlo at the Harish-Chandra Research Institute, point defects in perovskites at IIT Hyderabad, and at the Indian Institute of Science molecular dynamics of friction and wear alongside consulting for R&D companies."],
        ["2022 – 2023", "Teaching and science outreach", "As project officer I led a team of 30 that set up science centres in schools across Gujarat and trained teachers.", 3],
        ["2018 – 2024", "Doctorate at IITRAM", "Thesis on the electronic and magnetic properties of chromium-based perovskites, graded Excellent (9.54 of 10). Part of the experimental work was done with collaborators at IIT Jodhpur.", 2],
        ["2015 – 2019", "Founder on the side", "Co-founded a fashion design startup in Ahmedabad while studying. I handled clients, budgets and inventory, and showed the designs at exhibitions and fashion shows."],
        ["2013 – 2018", "Physics at Gujarat University", "BSc with distinction and MSc, both in physics. The master's project was my first density functional theory work, on phonons in iridium and rhodium. In these years I also worked on atmospheric data as a visiting student at the Physical Research Laboratory and led a field team of 18 in the SAFAR emission campaign, for which I received the Best Performance Award."]
      ],
      training: "Training and workshops",
      training_list: [
        ["11/2026", "Introduction to Artificial Intelligence for Physicists", "ICTP Physics Without Frontiers, online course"],
        ["09/2025", "Autumn School on Correlated Electrons (DMFT)", "Forschungszentrum Jülich"],
        ["07/2025", "Introduction to Julia for HPC", "University of Cologne"],
        ["06/2025", "VI-HPS Tuning Workshop TW47, performance analysis of parallel programs", "University of Duisburg-Essen"],
        ["2025", "FAIRmat User Meeting, research data management", "Bochum"],
        ["06/2024", "Classical and Quantum Machine Learning for Condensed Matter Physics", "ICTP, Italy"]
      ],
      certs: "Certifications",
      certs_note: "Planned as part of the WBS Coding School course in 2027. None of these is earned yet.",
      cert_list: [
        ["Planned, external exam", "Linux Essentials", "Linux Professional Institute"],
        ["Planned, external exam", "AWS Certified Cloud Practitioner", "AWS re/Start"],
        ["Planned", "Final certificate", "WBS Coding School"],
        ["Optional", "PCEP, Certified Entry-Level Python Programmer", "Python Institute"],
        ["Optional", "AWS Certified AI Practitioner", "Amazon Web Services"]
      ],
      awards: "Awards",
      prizes: [
        ["2026", "Top 3% of experts worldwide, top 2% in Germany", "Mercor year-end review, among paid experts in the life, physical and social sciences"],
        ["2024", "University Fellowship", "University of Duisburg-Essen"],
        ["2022", "First place, Winter School on Electronic Structure and Molecular Dynamics Simulations", "Kathmandu University"],
        ["2018 – 2021", "Government of India Institute Fellowship", "Doctoral fellowship at IITRAM"],
        ["2016", "Best Performance Award, SAFAR emission inventory campaign", "Indian Institute of Tropical Meteorology, Pune, and Indian Institute of Public Health, Gandhinagar"],
        ["2015", "Minaxi Lalit Science Award, first position", "Gujarat Science Academy"]
      ],
      cv_title: "The full CV",
      cv_text: "Scan the code with a phone camera or follow the link. The CV is in English and German and can be printed as a PDF.",
      footer: "Plain HTML, CSS and JavaScript, without trackers or cookies.",
      switch_to: "Deutsch", switch_label: "Diese Seite auf Deutsch lesen"
    },
    de: {
      nav_journey: "Werdegang", nav_impact: "Ergebnisse", nav_work: "Projekte", nav_skills: "Kenntnisse", nav_cv: "Lebenslauf",
      role_prefix: "Physik (Dr.), Schwerpunkte:",
      roles: ["LLM-Evaluation", "wissenschaftliches Rechnen auf HPC", "empirisches maschinelles Lernen"],
      cta_cv: "Zum vollständigen Lebenslauf",
      hint: "Der Hintergrund ist ein Gitter aus Spins mit wechselnder Ordnung, wie in den Magneten, die ich in meiner Promotion modelliert habe. Die Spins drehen sich zum Zeiger hin. Ein Klick schickt eine Welle durch das Gitter, und der Regler heizt es auf, bis die Ordnung schmilzt.",
      temp: "Temperatur",
      impact: "Ausgewählte Ergebnisse",
      x: "Ergebnis", y: "Gemessen an", z: "Durch",
      tiles: [
        { n: 25, wide: true,
          x: "Bewertet, wie führende Sprachmodelle bei Physikaufgaben auf Forschungsniveau argumentieren",
          y: "Zwei Beförderungen in drei Monaten, bis zur Leitung eines Teams von 25 Wissenschaftlerinnen und Wissenschaftlern",
          z: "Jeden Schritt der Argumentation und das Endergebnis geprüft und jede Bewertung in einem strukturierten Gutachten nach festen Kriterien dokumentiert." },
        { n: 12,
          x: "Neue Fachleute bis zur selbstständigen Arbeit eingearbeitet",
          y: "12 eingearbeitete Fachleute",
          z: "Zeilenweise Durchsicht ihrer ersten Beiträge." },
        { n: 2,
          x: "Durchlaufzeiten großer Rechenkampagnen verkürzt",
          y: "Tausende Rechnungen auf 2 SLURM-Clustern",
          z: "Eingabeerzeugung und Auswertung in Python und pymatgen automatisiert." },
        { n: 3,
          x: "Publikationen in Erstautorschaft zu korrelierten Perowskitoxiden",
          y: "3 Publikationen, Promotion mit der Note Excellent (9,54/10)",
          z: "First-Principles-Modellierung, danach Synthese und Charakterisierung derselben Materialien im Labor." },
        { n: 3,
          x: "First-Principles-Projekte zu oxidischen Katalysatoren und Grenzflächen durchgeführt",
          y: "3 Projekte: V-dotiertes LaCoO3, WO3-x-Magnéli-Phasen, verspanntes SrIrO3/SrTiO3",
          z: "Zwischen den experimentellen und theoretischen Gruppen koordiniert." },
        { n: 42, suffix: "/45", wide: true,
          x: "Deutsches Frage-Antwort-System über DFG- und ERC-Dokumente mit gemessener Fehlerquote gebaut",
          y: "Richtige Textstelle unter den ersten fünf Treffern bei 42 von 45 Fragen, 0 von 50 Antworten mit unbelegter Aussage",
          z: "Mehrsprachige Vektorsuche mit belegten Antworten, geprüft an 50 Fragen." },
        { n: 30,
          x: "Wissenschaftszentren für die Öffentlichkeit in ganz Gujarat aufgebaut",
          y: "Ein Team von 30 Personen",
          z: "Vereinbarungen entworfen sowie Budget und Ausstattung für das von mir geleitete Team verwaltet." }
      ],
      journey: "Werdegang",
      phases: [
        ["01/2027 – 07/2027", "Weiterbildung in Cloud und KI", "IT-Fachkraft für AWS Cloud Computing & AI an der WBS Coding School: eine Vollzeit-Weiterbildung mit 1.150 Unterrichtseinheiten. Der Lehrplan umfasst Linux-Systemadministration, Netzwerk und Sicherheit auf AWS, Cloud-Programmierung mit Python, Datenspeicherung und SQL sowie Architektur und Betrieb von AWS-Lösungen."],
        ["2026", "Teamleitung und KI-Forschung", "In der Jahresauswertung von Mercor lag ich unter den besten 3 % der Fachleute weltweit und den besten 2 % in Deutschland.", 0],
        ["2024 – 2026", "Postdoc in Deutschland", "Mit Universitätsstipendium.", 1],
        ["2024", "Forschungsaufenthalte in Indien", "Drei kurze Aufenthalte rund um den Abschluss der Promotion. Vielteilchentheorie und Monte Carlo am Harish-Chandra Research Institute, Punktdefekte in Perowskiten am IIT Hyderabad und am Indian Institute of Science Molekulardynamik zu Reibung und Verschleiß sowie Beratung von F&E-Unternehmen."],
        ["2022 – 2023", "Lehre und Wissenschaftskommunikation", "Als Project Officer habe ich ein Team von 30 Personen geleitet, das Wissenschaftszentren an Schulen in ganz Gujarat aufgebaut und Lehrkräfte geschult hat.", 3],
        ["2018 – 2024", "Promotion am IITRAM", "Dissertation zu den elektronischen und magnetischen Eigenschaften chrombasierter Perowskite, Note Excellent (9,54 von 10). Ein Teil der experimentellen Arbeit entstand mit Kooperationspartnern am IIT Jodhpur.", 2],
        ["2015 – 2019", "Gründung nebenbei", "Neben dem Studium ein Modedesign-Start-up in Ahmedabad mitgegründet. Ich habe Kundschaft, Budget und Lager betreut und die Entwürfe auf Ausstellungen und Modenschauen gezeigt."],
        ["2013 – 2018", "Physikstudium an der Gujarat University", "Bachelor mit Auszeichnung und Master, beide in Physik. Das Masterprojekt war meine erste Arbeit mit Dichtefunktionaltheorie, zu Phononen in Iridium und Rhodium. In diesen Jahren habe ich außerdem als Gaststudentin am Physical Research Laboratory mit Atmosphärendaten gearbeitet und in der SAFAR-Emissionskampagne ein Feldteam von 18 Personen geleitet, wofür ich den Best Performance Award erhalten habe."]
      ],
      training: "Weiterbildung",
      training_list: [
        ["11/2026", "Introduction to Artificial Intelligence for Physicists", "ICTP Physics Without Frontiers, Online-Kurs"],
        ["09/2025", "Herbstschule Correlated Electrons (DMFT)", "Forschungszentrum Jülich"],
        ["07/2025", "Introduction to Julia for HPC", "Universität zu Köln"],
        ["06/2025", "VI-HPS Tuning Workshop TW47, Performanceanalyse paralleler Programme", "Universität Duisburg-Essen"],
        ["2025", "FAIRmat User Meeting, Forschungsdatenmanagement", "Bochum"],
        ["06/2024", "Classical and Quantum Machine Learning for Condensed Matter Physics", "ICTP, Italien"]
      ],
      certs: "Zertifizierungen",
      certs_note: "Geplant im Rahmen der Weiterbildung an der WBS Coding School 2027. Noch keine davon ist abgelegt.",
      cert_list: [
        ["Geplant, externe Prüfung", "Linux Essentials", "Linux Professional Institute"],
        ["Geplant, externe Prüfung", "AWS Certified Cloud Practitioner", "AWS re/Start"],
        ["Geplant", "Abschlusszertifikat", "WBS Coding School"],
        ["Optional", "PCEP, Certified Entry-Level Python Programmer", "Python Institute"],
        ["Optional", "AWS Certified AI Practitioner", "Amazon Web Services"]
      ],
      awards: "Auszeichnungen",
      prizes: [
        ["2026", "Top 3 % der Fachleute weltweit, Top 2 % in Deutschland", "Jahresauswertung von Mercor, unter den bezahlten Fachleuten der Lebens-, Natur- und Sozialwissenschaften"],
        ["2024", "Universitätsstipendium", "Universität Duisburg-Essen"],
        ["2022", "Erster Platz, Winter School on Electronic Structure and Molecular Dynamics Simulations", "Kathmandu University"],
        ["2018 – 2021", "Institute Fellowship der indischen Regierung", "Promotionsstipendium am IITRAM"],
        ["2016", "Best Performance Award, SAFAR-Emissionskampagne", "Indian Institute of Tropical Meteorology, Pune, und Indian Institute of Public Health, Gandhinagar"],
        ["2015", "Minaxi Lalit Science Award, erster Platz", "Gujarat Science Academy"]
      ],
      cv_title: "Der vollständige Lebenslauf",
      cv_text: "Code mit der Handykamera scannen oder dem Link folgen. Den Lebenslauf gibt es auf Deutsch und Englisch, und er lässt sich als PDF drucken.",
      footer: "Reines HTML, CSS und JavaScript, ohne Tracker und ohne Cookies.",
      switch_to: "English", switch_label: "Read this page in English"
    }
  };

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (id) { return document.getElementById(id); };
  var el = function (tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  };

  /* ---------- Content and language ---------- */

  var lang = "en";
  try { lang = localStorage.getItem("lang") || ""; } catch (err) { lang = ""; }
  if (lang !== "en" && lang !== "de") lang = /^de\b/i.test(navigator.language) ? "de" : "en";

  var observer = null;
  if (!reduced && "IntersectionObserver" in window) {
    observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in");
        var num = entry.target.querySelector(".num");
        if (num) countUp(num);
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.15 });
  }
  function watch(node, delay) {
    node.classList.add("reveal");
    if (delay) node.style.setProperty("--d", delay + "s");
    if (observer) observer.observe(node); else node.classList.add("in");
  }

  function part(label, text, cls) {
    var p = el("p", cls);
    p.appendChild(el("span", "tag", label));
    p.appendChild(document.createTextNode(text));
    return p;
  }

  function render() {
    var c = window.CONTENT[lang], t = UI[lang];
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-t]").forEach(function (n) { n.textContent = t[n.dataset.t]; });
    document.querySelectorAll("[data-l]").forEach(function (n) { n.textContent = c.labels[n.dataset.l]; });
    $("lang").textContent = t.switch_to;
    $("lang").setAttribute("aria-label", t.switch_label);
    $("name").textContent = c.name;
    $("location").textContent = c.location;
    $("summary").textContent = c.summary;
    $("languages").textContent = c.labels.languages + ": " + c.languages;

    var tiles = $("tiles");
    tiles.replaceChildren();
    t.tiles.forEach(function (tile, i) {
      var box = el("article", "tile" + (tile.wide ? " wide" : ""));
      var big = el("p", "big");
      var num = el("span", "num", String(tile.n));
      num.dataset.count = tile.n;
      big.appendChild(num);
      if (tile.suffix) big.appendChild(el("span", "suffix", tile.suffix));
      box.appendChild(big);
      box.appendChild(el("h3", "", tile.x));
      box.appendChild(part(t.y, tile.y, "measure"));
      box.appendChild(part(t.z, tile.z, "doing"));
      tiles.appendChild(box);
      watch(box, (i % 3) * 0.08);
      glow(box);
    });

    var projects = $("projects");
    projects.replaceChildren();
    c.projects.forEach(function (p, i) {
      var card = el("article", "card");
      var h = el("h3");
      if (p.url) {
        var a = el("a", "", p.name);
        a.href = p.url; a.rel = "noopener";
        h.appendChild(a);
      } else {
        h.textContent = p.name;
      }
      card.appendChild(h);
      card.appendChild(el("p", "", p.text));
      projects.appendChild(card);
      watch(card, (i % 3) * 0.08);
      glow(card, true);
    });

    // One timeline, newest first. A phase with a fourth entry takes its
    // dates, role and bullet points from that experience entry of the CV.
    var path = $("phases");
    path.replaceChildren();
    t.phases.forEach(function (ph) {
      var x = ph[3] === undefined ? null : c.experience[ph[3]];
      var li = el("li");
      li.appendChild(el("span", "period", x ? x.period : ph[0]));
      li.appendChild(el("h3", "", ph[1]));
      if (x) li.appendChild(el("p", "org", x.role + ", " + x.org));
      if (ph[2]) li.appendChild(el("p", "point", ph[2]));
      if (x) {
        var ul = el("ul", "points");
        x.points.forEach(function (p) { ul.appendChild(el("li", "", p)); });
        li.appendChild(ul);
      }
      path.appendChild(li);
      watch(li);
    });

    [["prizes", t.prizes], ["training-list", t.training_list], ["certs-list", t.cert_list]].forEach(function (pair) {
      var list = $(pair[0]);
      list.replaceChildren();
      pair[1].forEach(function (pz, i) {
        var li = el("li");
        li.appendChild(el("span", "period", pz[0]));
        li.appendChild(el("h3", "", pz[1]));
        li.appendChild(el("p", "", pz[2]));
        list.appendChild(li);
        watch(li, (i % 3) * 0.08);
      });
    });

    var skills = $("skill-list");
    skills.replaceChildren();
    c.skills.forEach(function (s) {
      var dt = el("dt", "", s.group), dd = el("dd", "", s.items);
      skills.appendChild(dt); skills.appendChild(dd);
      watch(dt); watch(dd);
    });

    var pubs = $("pubs");
    pubs.replaceChildren();
    c.publications.forEach(function (p) {
      var li = el("li", "", p.text);
      if (p.url) {
        var a = el("a", "", "DOI");
        a.href = p.url; a.rel = "noopener";
        li.appendChild(document.createTextNode(" "));
        li.appendChild(a);
      }
      pubs.appendChild(li);
      watch(li);
    });

    startRoles(t.roles);
  }

  $("lang").addEventListener("click", function () {
    lang = lang === "en" ? "de" : "en";
    try { localStorage.setItem("lang", lang); } catch (err) { /* private mode */ }
    // Cross-fade the whole page between languages where the browser can.
    if (!reduced && document.startViewTransition) document.startViewTransition(render);
    else render();
  });

  /* ---------- Small animations ---------- */

  var roleTimer = 0;
  function startRoles(roles) {
    var node = $("role"), i = 0;
    clearInterval(roleTimer);
    node.classList.remove("out");
    node.textContent = roles[0];
    if (reduced) { node.textContent = roles.join(", "); return; }
    roleTimer = setInterval(function () {
      node.classList.add("out");
      setTimeout(function () {
        i = (i + 1) % roles.length;
        node.textContent = roles[i];
        node.classList.remove("out");
      }, 350);
    }, 2600);
  }

  function countUp(node) {
    var target = +node.dataset.count, start = performance.now();
    (function step(now) {
      var p = Math.min((now - start) / 900, 1);
      node.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    })(start);
  }

  // A soft light follows the pointer across a tile or card; cards also tilt.
  function glow(box, tilt) {
    if (reduced) return;
    box.addEventListener("pointermove", function (ev) {
      var r = box.getBoundingClientRect();
      var x = (ev.clientX - r.left) / r.width, y = (ev.clientY - r.top) / r.height;
      box.style.setProperty("--mx", (x * 100).toFixed(1) + "%");
      box.style.setProperty("--my", (y * 100).toFixed(1) + "%");
      if (!tilt) return;
      box.style.setProperty("--ry", ((x - 0.5) * 6).toFixed(2) + "deg");
      box.style.setProperty("--rx", ((0.5 - y) * 6).toFixed(2) + "deg");
    });
    box.addEventListener("pointerleave", function () {
      box.style.setProperty("--ry", "0deg");
      box.style.setProperty("--rx", "0deg");
    });
  }

  document.querySelectorAll(".reveal").forEach(function (n) { watch(n); });

  /* ---------- Spin lattice ---------- */

  // A square lattice of spins with alternating order: neighbours point in
  // opposite directions. A slow spin wave runs through it, spins near the
  // pointer turn towards it, and a click sends out a ring that kicks each
  // spin as it passes. The temperature slider adds a random wobble to every
  // spin until the order is gone. It is a drawing, not a simulation.
  var canvas = $("lattice"), ctx = canvas.getContext("2d");
  var W = 0, H = 0, STEP = 46, LEN = 11;
  var pointer = { x: -9999, y: -9999 };
  var rings = [];
  var running = false;
  var heat = 0;

  // Fixed pseudo-random number per lattice site, so the wobble has no pattern.
  function rand(i, j, k) {
    var v = Math.sin(i * 127.1 + j * 311.7 + k * 74.7) * 43758.5453;
    return v - Math.floor(v);
  }

  function resize() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = canvas.clientWidth; H = canvas.clientHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    STEP = W < 700 ? 38 : 46;
    if (!running) draw(0);
  }

  function draw(ms) {
    var t = ms / 1000;
    ctx.clearRect(0, 0, W, H);
    ctx.lineWidth = 1.6;
    ctx.lineCap = "round";
    rings = rings.filter(function (r) { return t - r.t < 4; });

    for (var j = 0, y = STEP / 2; y < H; j++, y += STEP) {
      for (var i = 0, x = STEP / 2; x < W; i++, x += STEP) {
        var up = (i + j) % 2 === 0;
        var angle = up ? -Math.PI / 2 : Math.PI / 2;

        angle += 0.38 * Math.sin(0.011 * x + 0.007 * y - 1.1 * t);

        if (heat > 0) {
          var speed = 1.5 + 4 * rand(i, j, 1);
          angle += heat * heat * Math.PI * 1.6 *
            Math.sin(speed * t + 6.283 * rand(i, j, 2)) * (0.5 + rand(i, j, 3));
        }

        for (var k = 0; k < rings.length; k++) {
          var age = t - rings[k].t;
          var dist = Math.hypot(x - rings[k].x, y - rings[k].y);
          var front = dist - age * 320;
          angle += 1.9 * Math.exp(-front * front / 2600) * Math.exp(-age * 0.8);
        }

        var dx = pointer.x - x, dy = pointer.y - y;
        var w = Math.exp(-(dx * dx + dy * dy) / 26000);
        if (w > 0.01) {
          var target = Math.atan2(dy, dx) + (up ? 0 : Math.PI);
          var diff = Math.atan2(Math.sin(target - angle), Math.cos(target - angle));
          angle += diff * w;
        }

        var cx = Math.cos(angle), sy = Math.sin(angle);
        var x1 = x - cx * LEN, y1 = y - sy * LEN, x2 = x + cx * LEN, y2 = y + sy * LEN;
        ctx.strokeStyle = up ? "#ff8a5b" : "#5bc8ff";
        ctx.globalAlpha = 0.28 + 0.6 * w + 0.15 * heat;
        ctx.beginPath();
        ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
        ctx.lineTo(x2 - cx * 5 + sy * 3.5, y2 - sy * 5 - cx * 3.5);
        ctx.moveTo(x2, y2);
        ctx.lineTo(x2 - cx * 5 - sy * 3.5, y2 - sy * 5 + cx * 3.5);
        ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;
  }

  function loop(ms) {
    if (!running) return;
    draw(ms);
    requestAnimationFrame(loop);
  }

  var hero = document.querySelector(".hero");
  hero.addEventListener("pointermove", function (ev) {
    var r = canvas.getBoundingClientRect();
    pointer.x = ev.clientX - r.left; pointer.y = ev.clientY - r.top;
  });
  hero.addEventListener("pointerleave", function () { pointer.x = pointer.y = -9999; });
  hero.addEventListener("pointerdown", function (ev) {
    if (ev.target.closest("a, button, input, label")) return;
    var r = canvas.getBoundingClientRect();
    rings.push({ x: ev.clientX - r.left, y: ev.clientY - r.top, t: performance.now() / 1000 });
  });
  $("heat").addEventListener("input", function (ev) {
    heat = ev.target.value / 100;
    if (!running) draw(performance.now());
  });
  window.addEventListener("resize", resize);

  if (!reduced && "IntersectionObserver" in window) {
    // Only animate while the hero is on screen.
    new IntersectionObserver(function (entries) {
      var visible = entries[0].isIntersecting;
      if (visible && !running) { running = true; requestAnimationFrame(loop); }
      if (!visible) running = false;
    }).observe(hero);
  }

  render();
  resize();
})();
