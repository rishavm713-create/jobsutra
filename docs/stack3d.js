/* A real 3D pile of CV pages (three.js, MIT). Scattered at first, then sorted into one ordered stack.
   No WebGL, or reduced motion: the CSS pile in the page stays. */
(function () {
  var stage = document.getElementById("stage");
  if (!stage || !window.THREE) return;
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var T = THREE, renderer;
  try { renderer = new T.WebGLRenderer({ antialias: true, alpha: true }); } catch (e) { return; }
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  var cv = renderer.domElement;
  cv.setAttribute("aria-hidden", "true");
  stage.appendChild(cv);
  stage.classList.add("gl");

  var scene = new T.Scene(), cam = new T.PerspectiveCamera(32, 1, 0.1, 50);
  cam.position.set(0, 0.3, 9);
  var group = new T.Group(); scene.add(group);

  function rnd(seed) { var s = seed * 9301 + 49297; return function () { s = (s * 9301 + 49297) % 233280; return s / 233280; }; }
  function page(i, front) {
    var c = document.createElement("canvas"); c.width = 540; c.height = 720;
    var g = c.getContext("2d"), r = rnd(i + 3);
    g.fillStyle = "#f5f2ee"; g.fillRect(0, 0, 540, 720);
    g.fillStyle = "#1b1520";
    if (front) {
      g.font = "700 40px Bricolage, sans-serif"; g.fillText("Asha Rao", 44, 80);
      g.font = "400 22px Georgia, serif"; g.fillStyle = "#6c5f75"; g.fillText("Marketing Executive · Pune", 44, 112);
    } else { g.fillRect(44, 56, 190 + r() * 90, 22); g.fillStyle = "#cfc7d4"; g.fillRect(44, 92, 230, 12); }
    var y = 150;
    for (var b = 0; b < 4; b++) {
      g.fillStyle = "#6c5f75"; g.font = "700 15px Bricolage, sans-serif"; g.fillText(["SUMMARY", "EXPERIENCE", "SKILLS", "EDUCATION"][b], 44, y);
      g.fillStyle = "#cfc7d4";
      for (var k = 0; k < 3; k++) { g.fillRect(44, y + 18 + k * 22, 300 + r() * 150 - (k === 2 ? 120 : 0), 10); }
      y += 120;
    }
    if (front) {
      g.fillStyle = "#cc3df7"; g.fillRect(44, 392, 250, 30);
      g.fillStyle = "#fff"; g.font = "400 21px Georgia, serif"; g.fillText("Led email campaigns", 52, 414);
      g.fillStyle = "#cc3df7"; g.fillRect(0, 0, 540, 8); g.fillRect(0, 712, 540, 8); g.fillRect(0, 0, 8, 720); g.fillRect(532, 0, 8, 720);
      g.fillRect(300, 640, 200, 44); g.fillStyle = "#fff"; g.font = "700 20px Bricolage, sans-serif"; g.fillText("Ready for your yes", 314, 668);
    }
    var tex = new T.CanvasTexture(c); tex.anisotropy = 4; tex.colorSpace = T.SRGBColorSpace || tex.colorSpace;
    return tex;
  }

  var N = 9, pages = [], edge = new T.MeshBasicMaterial({ color: 0xcfc7d4 });
  for (var i = 0; i < N; i++) {
    var front = i === N - 1, tex = page(i, front);
    var face = new T.MeshBasicMaterial({ map: tex });
    face.color.setScalar(0.62 + 0.38 * i / (N - 1));
    var mesh = new T.Mesh(new T.BoxGeometry(1.8, 2.4, 0.03), [edge, edge, edge, edge, face, face]);
    var r = rnd(i * 7 + 1);
    mesh.userData = {
      sx: (r() - .5) * 7, sy: (r() - .5) * 4.2, sz: -1 + r() * 3, rz: (r() - .5) * 2.4, rx: (r() - .5) * 1.4, ry: (r() - .5) * 1.8,
      tx: 0, ty: (i - (N - 1) / 2) * 0.09, tz: i * 0.2, trz: (i - (N - 1) / 2) * 0.012
    };
    group.add(mesh); pages.push(mesh);
  }

  function size() {
    var w = stage.clientWidth || 400, h = stage.clientHeight || 400;
    renderer.setSize(w, h, false); cam.aspect = w / h; cam.position.z = w / h < 0.9 ? 11 : 9; cam.updateProjectionMatrix();
  }
  addEventListener("resize", size); size();

  var p = still ? 1 : 0, t0 = null, mx = 0, my = 0, visible = true, sy = 0;
  addEventListener("pointermove", function (e) { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }, { passive: true });
  addEventListener("scroll", function () { sy = Math.min(scrollY / innerHeight, 1.2); }, { passive: true });
  if ("IntersectionObserver" in window) new IntersectionObserver(function (e) { visible = e[0].isIntersecting; }).observe(stage);
  var ease = function (k) { return 1 - Math.pow(1 - k, 3); };
  function frame(t) {
    requestAnimationFrame(frame);
    if (!visible) return;
    t0 = t0 || t;
    if (!still) p = ease(Math.min(1, Math.max(0, (t - t0 - 300) / 2200)));
    pages.forEach(function (m, i) {
      var d = m.userData, q = Math.min(1, Math.max(0, p * 1.25 - i * 0.03)), e = ease(q);
      m.position.set(d.sx * (1 - e) + d.tx * e, d.sy * (1 - e) + d.ty * e, d.sz * (1 - e) + d.tz * e);
      m.rotation.set(d.rx * (1 - e), d.ry * (1 - e), d.rz * (1 - e) + d.trz * e);
    });
    group.rotation.x = -0.9 * p + my * 0.25 + sy * 0.3;
    group.rotation.y = -0.55 * p + mx * 0.5 + sy * 0.6;
    group.position.y = -0.25 + sy * 0.6;
    renderer.render(scene, cam);
  }
  requestAnimationFrame(frame);
})();
