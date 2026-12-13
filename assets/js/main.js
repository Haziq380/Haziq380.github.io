(function () {
  var svg = document.getElementById("dag");
  if (!svg) return;
  var ns = "http://www.w3.org/2000/svg", W = 150, H = 40, X = [0, 185, 370];
  var nodes = [
    ["raw_orders", 0, 10], ["raw_users", 0, 130], ["raw_events", 0, 250],
    ["clean_orders", 1, 10], ["clean_users", 1, 130], ["clean_events", 1, 250],
    ["fact_sales", 2, 70], ["usage_report", 2, 190]
  ];
  var edges = [
    ["raw_orders", "clean_orders"], ["raw_users", "clean_users"], ["raw_events", "clean_events"],
    ["clean_orders", "fact_sales"], ["clean_users", "fact_sales"],
    ["clean_users", "usage_report"], ["clean_events", "usage_report"]
  ];
  var pos = {}, el = {}, eEl = [];
  function mk(tag, attrs, parent) {
    var e = document.createElementNS(ns, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    parent.appendChild(e);
    return e;
  }
  nodes.forEach(function (n) { pos[n[0]] = { x: X[n[1]], y: n[2] }; });
  edges.forEach(function (d) {
    var a = pos[d[0]], b = pos[d[1]], x1 = a.x + W, y1 = a.y + H / 2, x2 = b.x, y2 = b.y + H / 2;
    eEl.push(mk("path", { "class": "e", d: "M" + x1 + " " + y1 + " C" + (x1 + 30) + " " + y1 + " " + (x2 - 30) + " " + y2 + " " + x2 + " " + y2 }, svg));
  });
  nodes.forEach(function (n) {
    var g = mk("g", { "class": "n", tabindex: "0", role: "img", "aria-label": n[0] }, svg);
    mk("rect", { x: pos[n[0]].x, y: pos[n[0]].y, width: W, height: H, rx: 8 }, g);
    var t = mk("text", { x: pos[n[0]].x + W / 2, y: pos[n[0]].y + H / 2 }, g);
    t.textContent = n[0];
    el[n[0]] = g;
    g.addEventListener("mouseenter", function () { show(n[0]); });
    g.addEventListener("focus", function () { show(n[0]); });
    g.addEventListener("mouseleave", function () { show("fact_sales"); });
    g.addEventListener("blur", function () { show("fact_sales"); });
    g.addEventListener("click", function () { g.focus(); });
  });
  function walk(id, from, to, set) {
    set[id] = true;
    edges.forEach(function (d) { if (d[to] === id && !set[d[from]]) walk(d[from], from, to, set); });
  }
  function show(id) {
    var up = {}, down = {};
    walk(id, 0, 1, up);
    walk(id, 1, 0, down);
    for (var k in el) el[k].setAttribute("class", "n" + (up[k] || down[k] ? " on" : ""));
    edges.forEach(function (d, i) {
      var on = (up[d[0]] && up[d[1]]) || (down[d[0]] && down[d[1]]);
      eEl[i].setAttribute("class", "e" + (on ? " on" : ""));
    });
  }
  show("fact_sales");
})();
