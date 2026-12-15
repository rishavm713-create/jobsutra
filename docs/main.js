(function () {
  var cfg = window.SUTRA_CONFIG || {};
  var names = { websutra: "WebSutra", clientsutra: "ClientSutra", jobsutra: "JobSutra" };

  document.querySelectorAll("[data-buy]").forEach(function (el) {
    var id = el.getAttribute("data-buy");
    var url = String((cfg.buy || {})[id] || "").trim();
    if (!/^https:\/\//i.test(url)) return;
    var a = document.createElement("a");
    a.className = el.className;
    a.href = url;
    a.rel = "noopener noreferrer";
    a.textContent = "Buy " + names[id] + " for ₹999";
    el.replaceWith(a);
  });

  var contact = String(cfg.supportContact || "").trim();
  var href = /^https:\/\//i.test(contact) ? contact
    : /^[^\s@:\/]+@[^\s@:\/]+\.[^\s@:\/]+$/.test(contact) ? "mailto:" + contact : "";
  if (!href) return;
  document.querySelectorAll("[data-support]").forEach(function (el) {
    var a = document.createElement("a");
    a.href = href;
    a.rel = "noopener noreferrer";
    a.textContent = contact;
    el.textContent = "Contact support: ";
    el.appendChild(a);
  });
})();

/* The station board, the route and the entrances. */
(function () {
  var d = document;
  var still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var CELLS = 25;
  var ABC = "ABCDEFGHIJKLMNOPRSTUVWY0123456789";

  function pad(s) { s = s.toUpperCase(); while (s.length < CELLS) s += " "; return s.slice(0, CELLS); }

  /* Build each flap into character cells; a hidden copy keeps the words for screen readers. */
  var flaps = [].slice.call(d.querySelectorAll(".flap"));
  flaps.forEach(function (el) {
    var text = el.getAttribute("data-flap");
    el.textContent = "";
    var sr = d.createElement("span");
    sr.className = "sr";
    sr.setAttribute("aria-live", "polite");
    sr.textContent = text;
    var cells = d.createElement("span");
    cells.style.display = "contents";
    cells.setAttribute("aria-hidden", "true");
    for (var i = 0; i < CELLS; i++) {
      var c = d.createElement("span");
      c.className = "c";
      cells.appendChild(c);
    }
    el.appendChild(sr);
    el.appendChild(cells);
    el._sr = sr;
    el._cells = cells.children;
    el._timers = [];
    if (still) write(el, text, true);
  });

  function flipCell(c, ch, steps, delay, el) {
    var n = 0;
    el._timers.push(setTimeout(function tick() {
      c.classList.remove("flip");
      void c.offsetWidth;
      c.classList.add("flip");
      if (n < steps) {
        c.textContent = ABC.charAt((Math.random() * ABC.length) | 0);
        n++;
        el._timers.push(setTimeout(tick, 60));
      } else {
        c.textContent = ch === " " ? "" : ch;
      }
    }, delay));
  }

  function write(el, text, instant) {
    el._timers.forEach(clearTimeout);
    el._timers = [];
    el._sr.textContent = text;
    var target = pad(text);
    for (var i = 0; i < CELLS; i++) {
      var c = el._cells[i];
      var ch = target.charAt(i);
      var now = c.textContent || " ";
      if (instant || still) { c.textContent = ch === " " ? "" : ch; continue; }
      if (now === ch) continue;
      flipCell(c, ch, 2 + ((Math.random() * 4) | 0), i * 22, el);
    }
  }

  /* Signature move: the board flaps in, row by row, the first time it is seen. */
  var board = d.querySelector(".board");
  if (board && !still) {
    var started = false;
    var start = function () {
      if (started) return;
      started = true;
      flaps.forEach(function (el, r) {
        setTimeout(function () { write(el, el.getAttribute("data-flap")); }, 250 + r * 180);
      });
    };
    if ("IntersectionObserver" in window) {
      var bio = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { start(); bio.disconnect(); } }, { threshold: 0.2 });
      bio.observe(board);
    } else start();
  }

  /* The live thing: say yes or skip, and watch the row move on, the way the program does. */
  d.querySelectorAll("[data-row]").forEach(function (row) {
    var flap = row.querySelector(".flap");
    var acts = row.querySelector(".acts");
    var st = row.querySelector(".st");
    function done(cls, steps) {
      acts.remove();
      st.setAttribute("tabindex", "-1");
      st.focus({ preventScroll: true });
      row.classList.add(cls);
      steps.forEach(function (s, i) { setTimeout(function () { write(flap, s); }, still ? 0 : i * 1500); });
    }
    row.querySelector("[data-yes]").addEventListener("click", function () {
      done("is-sent", ["Your yes is in", "Filling the form", "Check it, then submit"]);
    });
    row.querySelector("[data-drop]").addEventListener("click", function () {
      done("is-dropped", ["Dropped"]);
    });
  });

  /* A live clock in the board's corner. */
  var clock = d.querySelector("[data-clock]");
  if (clock) {
    var tickClock = function () {
      var t = new Date();
      clock.textContent = String(t.getHours()).padStart(2, "0") + ":" + String(t.getMinutes()).padStart(2, "0");
    };
    tickClock();
    setInterval(tickClock, 20000);
  }

  /* The route: a train runs along the line as you scroll, lighting each stop it passes. */
  var line = d.querySelector("[data-line]");
  if (line) {
    var train = d.createElement("span");
    train.className = "train";
    train.setAttribute("aria-hidden", "true");
    line.appendChild(train);
    var stops = [].slice.call(line.querySelectorAll(".stop"));
    var queued = false;
    var place = function () {
      queued = false;
      var r = line.getBoundingClientRect();
      var vh = innerHeight;
      var p = still ? 1 : Math.max(0, Math.min(1, (vh * 0.8 - r.top) / (r.height + vh * 0.35)));
      var vertical = getComputedStyle(line).gridTemplateColumns.split(" ").length < 2;
      var lr = line.getBoundingClientRect();
      if (vertical) {
        var y = p * (r.height - train.offsetHeight);
        train.style.transform = "translateY(" + y + "px)";
        stops.forEach(function (s) { s.classList.toggle("lit", s.getBoundingClientRect().top - lr.top <= y + 10); });
      } else {
        var x = p * (r.width - train.offsetWidth);
        train.style.transform = "translateX(" + x + "px)";
        stops.forEach(function (s) { s.classList.toggle("lit", s.getBoundingClientRect().left - lr.left <= x + 10); });
      }
    };
    var ask = function () { if (!queued) { queued = true; requestAnimationFrame(place); } };
    addEventListener("scroll", ask, { passive: true });
    addEventListener("resize", ask);
    place();
  }

  /* Entrances: heading, then text, then picture, once per section. */
  var rise = [].slice.call(d.querySelectorAll("[data-rise]"));
  if (still || !("IntersectionObserver" in window)) {
    rise.forEach(function (el) { el.classList.add("in"); });
    return;
  }
  d.querySelectorAll("section").forEach(function (sec) {
    [].slice.call(sec.querySelectorAll("[data-rise]")).forEach(function (el, i) {
      el.style.setProperty("--d", Math.min(i * 0.08, 0.5) + "s");
    });
  });
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, { rootMargin: "0px 0px -8% 0px" });
  rise.forEach(function (el) { io.observe(el); });
})();
