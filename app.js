(function () {
  "use strict";

  // Page text that isn't in the CV snapshot (content.js). The impact tiles
  // follow the X-Y-Z pattern: the result, what it is measured by, and what
  // was done to get there. Every number comes from the CV or a project README.
  var UI = {
    en: {
      nav_journey: "Path", nav_impact: "Impact", nav_work: "Projects", nav_path: "Experience", nav_skills: "Skills", nav_cv: "CV",
      role_prefix: "Physicist (PhD) working on",
      roles: ["LLM evaluation", "scientific computing on HPC", "empirical machine learning"],
      cta_cv: "Read the full CV",
      hint: "The background is a lattice of spins with alternating order, the kind of magnet I modelled in my PhD. Move the pointer to turn them, click to send a wave, or raise the temperature until the order melts.",
      temp: "Temperature",
      impact: "Impact",
      x: "Result", y: "Measured by", z: "By doing",
      tiles: [
        { n: 25, wide: true,
          x: "Rose from subject-matter expert to pod lead at Mercor",
          y: "2 promotions in 3 months, a pod of 25 scientists",
          z: "Evaluated each step of frontier language models' reasoning on research-level physics and documented every review against fixed criteria." },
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
          z: "Multilingual vector search, answers with cited passages, 50 test questions." },
        { n: 30,
          x: "Set up community science centres across Gujarat",
          y: "A team of 30",
          z: "Led the team, drafted the agreements, managed budget and equipment." }
      ],
      journey: "Path",
      phases: [
        ["2026", "Team lead and AI researcher", "At Mercor I evaluated how frontier language models reason on research-level physics and led a pod of 25 scientists."],
        ["2024 – 2026", "Postdoc in Germany", "University of Duisburg-Essen, on a university fellowship: density functional theory for oxide surfaces and interfaces in energy conversion, automated calculation campaigns on two HPC clusters, and FAIR research data."],
        ["2024", "Research visits across India", "Many-body theory and Monte Carlo at the Harish-Chandra Research Institute, point defects in perovskites at IIT Hyderabad, and molecular dynamics for R&D companies at the Indian Institute of Science."],
        ["2022 – 2023", "Teaching and science outreach", "As project officer at the Vikram A. Sarabhai Community Science Centre I led a team of 30 that set up science centres in schools across Gujarat and trained teachers. Then guest lecturer at Silver Oak University and fixed-term assistant professor at the Indian Institute of Teachers Education."],
        ["2018 – 2024", "Doctorate at IITRAM", "Electronic and magnetic properties of chromium-based perovskites, modelled from first principles and validated in the laboratory, with collaboration visits to IIT Jodhpur. Three years as teaching assistant. Graded Excellent, 9.54 of 10."],
        ["2015 – 2019", "Founder on the side", "Co-founded a fashion design startup in Ahmedabad: client work, budgets and inventory, exhibitions and fashion shows."],
        ["2013 – 2018", "Physics at Gujarat University", "BSc with distinction and MSc, both in physics. First density functional theory project on phonons in iridium and rhodium, a visiting stay at the Physical Research Laboratory on atmospheric data, and the SAFAR emission campaign, where I led a field team of 18 and received the Best Performance Award."]
      ],
      cv_title: "The full CV, one scan away",
      cv_text: "Scan the code with a phone camera, or follow the link. The CV is available in English and German and prints cleanly to PDF.",
      footer: "Plain HTML, CSS and JavaScript. No trackers, no cookies.",
      switch_to: "Deutsch", switch_label: "Diese Seite auf Deutsch lesen"
    },
    de: {
      nav_journey: "Werdegang", nav_impact: "Wirkung", nav_work: "Projekte", nav_path: "Erfahrung", nav_skills: "Kenntnisse", nav_cv: "Lebenslauf",
      role_prefix: "Physik (Dr.), Schwerpunkte:",
      roles: ["LLM-Evaluation", "wissenschaftliches Rechnen auf HPC", "empirisches maschinelles Lernen"],
      cta_cv: "Zum vollständigen Lebenslauf",
      hint: "Der Hintergrund ist ein Gitter aus Spins mit wechselnder Ordnung, wie in den Magneten, die ich in meiner Promotion modelliert habe. Der Zeiger dreht sie, ein Klick löst eine Welle aus, und mit steigender Temperatur schmilzt die Ordnung.",
      temp: "Temperatur",
      impact: "Wirkung",
      x: "Ergebnis", y: "Gemessen an", z: "Durch",
      tiles: [
        { n: 25, wide: true,
          x: "Bei Mercor von der Fachexpertise zur Leitung eines Teams aufgestiegen",
          y: "2 Beförderungen in 3 Monaten, ein Team von 25 Wissenschaftlerinnen und Wissenschaftlern",
          z: "Jeden Argumentationsschritt führender Sprachmodelle an Physikaufgaben auf Forschungsniveau bewertet und nach festen Kriterien dokumentiert." },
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
          z: "Mehrsprachige Vektorsuche, Antworten mit Belegstellen, 50 Testfragen." },
        { n: 30,
          x: "Wissenschaftszentren für die Öffentlichkeit in ganz Gujarat aufgebaut",
          y: "Ein Team von 30 Personen",
          z: "Team geleitet, Vereinbarungen entworfen, Budget und Ausstattung verwaltet." }
      ],
      journey: "Werdegang",
      phases: [
        ["2026", "Teamleitung und KI-Forschung", "Bei Mercor habe ich bewertet, wie führende Sprachmodelle bei Physikaufgaben auf Forschungsniveau argumentieren, und ein Team von 25 Wissenschaftlerinnen und Wissenschaftlern geleitet."],
        ["2024 – 2026", "Postdoc in Deutschland", "Universität Duisburg-Essen, mit Universitätsstipendium: Dichtefunktionaltheorie für Oxidoberflächen und Grenzflächen in der Energieumwandlung, automatisierte Rechenkampagnen auf zwei HPC-Clustern und FAIR-Forschungsdaten."],
        ["2024", "Forschungsaufenthalte in Indien", "Vielteilchentheorie und Monte Carlo am Harish-Chandra Research Institute, Punktdefekte in Perowskiten am IIT Hyderabad und Molekulardynamik für F&E-Unternehmen am Indian Institute of Science."],
        ["2022 – 2023", "Lehre und Wissenschaftskommunikation", "Als Project Officer am Vikram A. Sarabhai Community Science Centre habe ich ein Team von 30 Personen geleitet, das Wissenschaftszentren an Schulen in ganz Gujarat aufgebaut und Lehrkräfte geschult hat. Danach Gastdozentur an der Silver Oak University und befristete Assistenzprofessur am Indian Institute of Teachers Education."],
        ["2018 – 2024", "Promotion am IITRAM", "Elektronische und magnetische Eigenschaften chrombasierter Perowskite, aus ersten Prinzipien modelliert und im Labor überprüft, mit Forschungsaufenthalten am IIT Jodhpur. Drei Jahre Lehrassistenz. Note Excellent, 9,54 von 10."],
        ["2015 – 2019", "Gründung nebenbei", "Mitgründung eines Modedesign-Start-ups in Ahmedabad: Kundenarbeit, Budget und Lager, Ausstellungen und Modenschauen."],
        ["2013 – 2018", "Physikstudium an der Gujarat University", "Bachelor mit Auszeichnung und Master, beide in Physik. Erstes Projekt mit Dichtefunktionaltheorie zu Phononen in Iridium und Rhodium, ein Gastaufenthalt am Physical Research Laboratory zu Atmosphärendaten und die SAFAR-Emissionskampagne, in der ich ein Feldteam von 18 Personen geleitet und den Best Performance Award erhalten habe."]
      ],
      cv_title: "Der vollständige Lebenslauf, einen Scan entfernt",
      cv_text: "Code mit der Handykamera scannen oder dem Link folgen. Den Lebenslauf gibt es auf Deutsch und Englisch, und er lässt sich sauber als PDF drucken.",
      footer: "Reines HTML, CSS und JavaScript. Keine Tracker, keine Cookies.",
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

    var timeline = $("timeline");
    timeline.replaceChildren();
    c.experience.forEach(function (x) {
      var li = el("li");
      li.appendChild(el("span", "period", x.period));
      li.appendChild(el("h3", "", x.role));
      li.appendChild(el("p", "org", x.org));
      var ul = el("ul", "points");
      x.points.forEach(function (p) { ul.appendChild(el("li", "", p)); });
      li.appendChild(ul);
      timeline.appendChild(li);
      watch(li);
    });

    var path = $("phases");
    path.replaceChildren();
    t.phases.forEach(function (ph) {
      var li = el("li");
      li.appendChild(el("span", "period", ph[0]));
      li.appendChild(el("h3", "", ph[1]));
      li.appendChild(el("p", "", ph[2]));
      path.appendChild(li);
      watch(li);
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
