(function () {
  "use strict";

  var UI = {
    en: {
      nav_work: "Projects", nav_path: "Experience", nav_skills: "Skills", nav_cv: "CV",
      role_prefix: "Physicist (PhD) working on",
      roles: ["LLM evaluation", "scientific computing on HPC", "empirical machine learning"],
      cta_cv: "Read the full CV",
      hint: "The background is a lattice of spins with alternating order, the kind of magnet I modelled in my PhD. Move the pointer to turn them, click to send a wave.",
      stat_years: "years of computational research",
      stat_pod: "scientists in the pod I led at Mercor",
      stat_papers: "first-author papers",
      stat_langs: "languages: English, German, Hindi, Gujarati",
      cv_title: "The full CV, one scan away",
      cv_text: "Scan the code with a phone camera, or follow the link. The CV is available in English and German and prints cleanly to PDF.",
      footer: "Plain HTML, CSS and JavaScript. No trackers, no cookies.",
      switch_to: "Deutsch", switch_label: "Diese Seite auf Deutsch lesen"
    },
    de: {
      nav_work: "Projekte", nav_path: "Erfahrung", nav_skills: "Kenntnisse", nav_cv: "Lebenslauf",
      role_prefix: "Physiker (Dr.) mit den Schwerpunkten",
      roles: ["LLM-Evaluation", "wissenschaftliches Rechnen auf HPC", "empirisches maschinelles Lernen"],
      cta_cv: "Zum vollständigen Lebenslauf",
      hint: "Der Hintergrund ist ein Gitter aus Spins mit wechselnder Ordnung, wie in den Magneten, die ich in meiner Promotion modelliert habe. Der Zeiger dreht sie, ein Klick löst eine Welle aus.",
      stat_years: "Jahre rechnergestützte Forschung",
      stat_pod: "Wissenschaftlerinnen und Wissenschaftler in meinem Team bei Mercor",
      stat_papers: "Publikationen in Erstautorschaft",
      stat_langs: "Sprachen: Englisch, Deutsch, Hindi, Gujarati",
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
        if (entry.target.classList.contains("stat")) countUp(entry.target.querySelector(".num"));
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.15 });
  }
  function watch(node, delay) {
    node.classList.add("reveal");
    if (delay) node.style.setProperty("--d", delay + "s");
    if (observer) observer.observe(node); else node.classList.add("in");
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
      tilt(card);
    });

    var timeline = $("timeline");
    timeline.replaceChildren();
    c.experience.forEach(function (x) {
      var li = el("li");
      li.appendChild(el("span", "period", x.period));
      li.appendChild(el("h3", "", x.role));
      li.appendChild(el("p", "org", x.org));
      li.appendChild(el("p", "point", x.points[0]));
      timeline.appendChild(li);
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
    render();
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

  function tilt(card) {
    if (reduced) return;
    card.addEventListener("pointermove", function (ev) {
      var r = card.getBoundingClientRect();
      var x = (ev.clientX - r.left) / r.width, y = (ev.clientY - r.top) / r.height;
      card.style.setProperty("--ry", ((x - 0.5) * 6).toFixed(2) + "deg");
      card.style.setProperty("--rx", ((0.5 - y) * 6).toFixed(2) + "deg");
      card.style.setProperty("--mx", (x * 100).toFixed(1) + "%");
      card.style.setProperty("--my", (y * 100).toFixed(1) + "%");
    });
    card.addEventListener("pointerleave", function () {
      card.style.setProperty("--ry", "0deg");
      card.style.setProperty("--rx", "0deg");
    });
  }

  // The timeline's coloured line grows as the section scrolls through the viewport.
  function timelineProgress() {
    var r = $("timeline").getBoundingClientRect();
    var p = (window.innerHeight * 0.75 - r.top) / r.height;
    $("timeline").style.setProperty("--progress", Math.max(0, Math.min(1, p)).toFixed(3));
  }
  if (reduced) $("timeline").style.setProperty("--progress", 1);
  else window.addEventListener("scroll", timelineProgress, { passive: true });

  document.querySelectorAll(".reveal").forEach(function (n) { watch(n); });

  /* ---------- Spin lattice ---------- */

  // A square lattice of spins with alternating order: neighbours point in
  // opposite directions. A slow spin wave runs through it, spins near the
  // pointer turn towards it, and a click sends out a ring that kicks each
  // spin as it passes.
  var canvas = $("lattice"), ctx = canvas.getContext("2d");
  var W = 0, H = 0, STEP = 46, LEN = 11;
  var pointer = { x: -9999, y: -9999 };
  var rings = [];
  var running = false;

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
        ctx.globalAlpha = 0.28 + 0.6 * w;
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
    var r = canvas.getBoundingClientRect();
    rings.push({ x: ev.clientX - r.left, y: ev.clientY - r.top, t: performance.now() / 1000 });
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
  timelineProgress();
})();
