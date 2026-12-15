(function () {
  var d = document, still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, r) { return [].slice.call((r || d).querySelectorAll(s)); };

  /* the CV pile: scattered pages sort into one stack on load */
  var stage = d.getElementById("stage");
  if (stage && !still) {
    var t0 = null, ms = 1600;
    (function tick(t) {
      t0 = t0 || t;
      var k = Math.min(1, (t - t0) / ms), e = 1 - Math.pow(1 - k, 3);
      stage.style.setProperty("--p", e.toFixed(3));
      if (k < 1) requestAnimationFrame(tick);
    })(performance.now());
  }

  /* entrances, once */
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: .2 });
    $(".rise").forEach(function (el) { io.observe(el); });
    var strike = new IntersectionObserver(function (es) {
      es.forEach(function (e, i) { if (e.isIntersecting) { setTimeout(function () { e.target.classList.add("on"); }, 300 * i); strike.unobserve(e.target); } });
    }, { threshold: .8 });
    $(".pains li").forEach(function (el) { strike.observe(el); });

    /* the day: the step in the middle of the screen decides which pane the window shows */
    var steps = $(".step"), panes = $(".pane");
    function show(n) {
      steps.forEach(function (s) { s.classList.toggle("on", s.getAttribute("data-pane") == n); });
      panes.forEach(function (p) { p.classList.toggle("on", p.getAttribute("data-pane") == n); });
    }
    var queued = false, now = -1;
    function pick() {
      queued = false;
      var mid = innerWidth <= 800 ? document.querySelector('.win').getBoundingClientRect().bottom + 90 : innerHeight / 2, best = 0, gap = 1e9;
      steps.forEach(function (s, i) {
        var r = s.getBoundingClientRect(), g = Math.abs((r.top + r.bottom) / 2 - mid);
        if (g < gap) { gap = g; best = i; }
      });
      if (best !== now) { now = best; show(best); }
    }
    function ask() { if (!queued) { queued = true; requestAnimationFrame(pick); } }
    addEventListener("scroll", ask, { passive: true });
    addEventListener("resize", ask);
    pick();
  } else {
    $(".rise").forEach(function (el) { el.classList.add("in"); });
    $(".pains li").forEach(function (el) { el.classList.add("on"); });
  }
})();
