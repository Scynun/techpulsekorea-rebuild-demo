/* TechPulse Korea rebuild demo — interactions (no backend, demo only) */
(function () {
  "use strict";

  /* ---------- Homepage slideshow ---------- */
  var slides = document.querySelectorAll(".slide");
  var dotsBox = document.getElementById("slide-dots");
  var cur = 0, timer = null;
  function show(n) {
    if (!slides.length) return;
    cur = (n + slides.length) % slides.length;
    slides.forEach(function (s, i) { s.classList.toggle("active", i === cur); });
    if (dotsBox) {
      dotsBox.querySelectorAll("button").forEach(function (d, i) { d.classList.toggle("on", i === cur); });
    }
  }
  function auto() {
    clearInterval(timer);
    timer = setInterval(function () { show(cur + 1); }, 6000);
  }
  if (slides.length) {
    if (dotsBox) {
      slides.forEach(function (_, i) {
        var b = document.createElement("button");
        b.type = "button";
        b.setAttribute("aria-label", "Slide " + (i + 1));
        b.addEventListener("click", function () { show(i); auto(); });
        dotsBox.appendChild(b);
      });
    }
    var prev = document.getElementById("slide-prev");
    var next = document.getElementById("slide-next");
    if (prev) prev.addEventListener("click", function () { show(cur - 1); auto(); });
    if (next) next.addEventListener("click", function () { show(cur + 1); auto(); });
    show(0); auto();
  }

  /* ---------- Listing filters (listings page + home search) ---------- */
  var cards = Array.prototype.slice.call(document.querySelectorAll("[data-listing]"));
  function applyFilters() {
    var loc = (document.getElementById("f-location") || {}).value || "any";
    var type = (document.getElementById("f-type") || {}).value || "any";
    var status = (document.getElementById("f-status") || {}).value || "any";
    var maxPrice = parseInt((document.getElementById("f-price") || {}).value || "0", 10) || 0;
    var q = ((document.getElementById("f-q") || {}).value || "").toLowerCase().trim();
    var shown = 0;
    cards.forEach(function (c) {
      var ok = true;
      if (loc !== "any" && c.dataset.area !== loc) ok = false;
      if (type !== "any" && c.dataset.type !== type) ok = false;
      if (status !== "any" && c.dataset.status !== status) ok = false;
      if (maxPrice && parseInt(c.dataset.price, 10) > maxPrice) ok = false;
      if (q && (c.dataset.area + " " + c.textContent).toLowerCase().indexOf(q) === -1) ok = false;
      c.style.display = ok ? "" : "none";
      if (ok) shown++;
    });
    var empty = document.getElementById("no-results");
    if (empty) empty.style.display = shown ? "none" : "block";
    var count = document.getElementById("result-count");
    if (count) count.textContent = shown + " properties found";
  }
  ["f-location", "f-type", "f-status", "f-price", "f-q"].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.addEventListener("change", applyFilters);
    if (el && el.tagName === "INPUT") el.addEventListener("input", applyFilters);
  });
  var searchForm = document.getElementById("search-form");
  if (searchForm) {
    searchForm.addEventListener("submit", function (e) {
      e.preventDefault();
      applyFilters();
      var grid = document.getElementById("listing-grid");
      if (grid) grid.scrollIntoView({ behavior: "smooth" });
    });
  }

  /* ---------- News category chips ---------- */
  document.querySelectorAll("[data-news-filter]").forEach(function (chip) {
    chip.addEventListener("click", function () {
      document.querySelectorAll("[data-news-filter]").forEach(function (c) { c.classList.remove("on"); });
      chip.classList.add("on");
      var cat = chip.dataset.newsFilter;
      document.querySelectorAll("[data-news-cat]").forEach(function (item) {
        item.style.display = (cat === "all" || item.dataset.newsCat === cat) ? "" : "none";
      });
    });
  });

  /* ---------- Guide tabs ---------- */
  document.querySelectorAll("[data-tab]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll("[data-tab]").forEach(function (b) { b.classList.remove("on"); });
      btn.classList.add("on");
      document.querySelectorAll(".tab-panel").forEach(function (p) { p.classList.remove("on"); });
      var panel = document.getElementById("tab-" + btn.dataset.tab);
      if (panel) panel.classList.add("on");
    });
  });

  /* ---------- Mortgage calculator ---------- */
  var calc = document.getElementById("calc-form");
  if (calc) {
    calc.addEventListener("submit", function (e) {
      e.preventDefault();
      var price = parseFloat(document.getElementById("c-price").value) || 0;
      var down = parseFloat(document.getElementById("c-down").value) || 0;
      var rate = parseFloat(document.getElementById("c-rate").value) || 0;
      var years = parseInt(document.getElementById("c-years").value, 10) || 30;
      var loan = Math.max(price - down, 0);
      var r = rate / 100 / 12, n = years * 12;
      var m = r > 0 ? loan * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1) : loan / n;
      var tax = price * 0.011 / 12;           /* ~1.1%/yr property tax, demo estimate */
      var ins = price * 0.0035 / 12;          /* ~0.35%/yr insurance, demo estimate */
      var out = document.getElementById("calc-result");
      document.getElementById("calc-monthly").textContent =
        "$" + (m + tax + ins).toLocaleString("en-US", { maximumFractionDigits: 0 });
      document.getElementById("calc-pi").textContent =
        "$" + m.toLocaleString("en-US", { maximumFractionDigits: 0 });
      document.getElementById("calc-tax").textContent =
        "$" + tax.toLocaleString("en-US", { maximumFractionDigits: 0 });
      document.getElementById("calc-ins").textContent =
        "$" + ins.toLocaleString("en-US", { maximumFractionDigits: 0 });
      document.getElementById("calc-loan").textContent =
        "$" + loan.toLocaleString("en-US", { maximumFractionDigits: 0 });
      out.style.display = "block";
    });
  }

  /* ---------- Demo forms (valuation, contact, newsletter) ---------- */
  document.querySelectorAll("form[data-demo-form]").forEach(function (f) {
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = f.querySelector(".form-ok");
      if (ok) ok.style.display = "block";
      f.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  });
})();
