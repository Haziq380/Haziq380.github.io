(function () {
  var track = document.getElementById("track");
  var box = document.getElementById("packets");
  if (!track || !box) return;
  var ns = "http://www.w3.org/2000/svg", len = track.getTotalLength(), n = 5, dots = [];
  for (var i = 0; i < n; i++) {
    var c = document.createElementNS(ns, "circle");
    c.setAttribute("r", "6");
    box.appendChild(c);
    dots.push(c);
  }
  function place(t) {
    dots.forEach(function (c, i) {
      var p = (t / 6000 + i / n) % 1;
      var pt = track.getPointAtLength(p * len);
      c.setAttribute("cx", pt.x);
      c.setAttribute("cy", pt.y);
      c.setAttribute("fill", pt.x < 320 ? "#ffb454" : "#4cc9f0");
    });
  }
  place(0);
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  (function loop(t) { place(t); requestAnimationFrame(loop); })(0);
})();
