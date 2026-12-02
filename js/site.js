// SET AJANS · yerel site taslağı
(function () {
  "use strict";
  var WA = "905325455930";

  // Kayan yazılar: içeriği kopyalayarak kesintisiz döngü
  document.querySelectorAll(".marquee").forEach(function (m) {
    var track = m.querySelector(".marquee__track");
    if (!track) return;
    var speed = parseFloat(m.dataset.speed || "40"); // px/sn ölçeği
    for (var i = 0; i < 2; i++) {
      var clone = track.cloneNode(true);
      clone.setAttribute("aria-hidden", "true");
      m.appendChild(clone);
    }
    var set = function () {
      var w = track.scrollWidth;
      var dur = Math.max(12, w / speed);
      m.querySelectorAll(".marquee__track").forEach(function (t) { t.style.setProperty("--dur", dur + "s"); });
    };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(set); else set();
    window.addEventListener("resize", set);
  });

  // Mobil menü
  var burger = document.getElementById("burger");
  var nav = document.getElementById("nav");
  if (burger && nav) {
    burger.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      burger.setAttribute("aria-label", open ? "Menüyü kapat" : "Menüyü aç");
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("is-open");
        burger.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Hizmetler: aynı anda tek kol açık
  var svcs = document.querySelectorAll(".svc");
  svcs.forEach(function (d) {
    d.addEventListener("toggle", function () {
      if (d.open) svcs.forEach(function (o) { if (o !== d) o.open = false; });
    });
  });

  // İş filtresi
  var tiles = document.querySelectorAll(".tile");
  document.querySelectorAll("[data-filter]").forEach(function (b) {
    b.addEventListener("click", function () {
      document.querySelectorAll("[data-filter]").forEach(function (x) { x.classList.remove("is-active"); });
      b.classList.add("is-active");
      var f = b.dataset.filter;
      tiles.forEach(function (t) { t.classList.toggle("is-hidden", f !== "hepsi" && t.dataset.cat !== f); });
    });
  });

  // Telefon alanı: yalnız rakam ve + ( ) - boşluk
  var ALLOWED = /[^\d+\s()-]/g;
  document.querySelectorAll("[data-phone]").forEach(function (el) {
    el.addEventListener("input", function () {
      var c = el.value.replace(ALLOWED, "");
      if (c !== el.value) el.value = c;
    });
  });

  // Teklif formu → WhatsApp mesajı (canlı önizleme)
  var form = document.getElementById("teklif");
  var preview = document.getElementById("preview");
  var err = document.getElementById("form-err");
  function fmtDate(v) {
    if (!v) return "";
    var p = v.split("-");
    return p.length === 3 ? p[2] + "." + p[1] + "." + p[0] : v;
  }
  function message() {
    var f = form.elements;
    var lines = ["Merhaba SET AJANS, teklif almak istiyorum."];
    if (f.ad.value.trim()) lines.push("Ad: " + f.ad.value.trim());
    if (f.tel.value.trim()) lines.push("Telefon: " + f.tel.value.trim());
    if (f.hizmet.value) lines.push("Hizmet: " + f.hizmet.value);
    if (f.tarih.value) lines.push("Tarih: " + fmtDate(f.tarih.value));
    if (f.not.value.trim()) lines.push("Not: " + f.not.value.trim());
    return lines.join("\n");
  }
  if (form) {
    // Hizmet sayfasından gelindiyse (?hizmet=…) o hizmet seçili açılır
    var pre = new URLSearchParams(location.search).get("hizmet");
    if (pre) {
      var sel = form.elements.hizmet;
      for (var i = 0; i < sel.options.length; i++) if (sel.options[i].text === pre) sel.value = sel.options[i].value;
      if (preview && sel.value) preview.textContent = message();
    }
    form.addEventListener("input", function () { if (preview) preview.textContent = message(); });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = form.elements, missing = [];
      [["ad", "adınız"], ["tel", "telefonunuz"], ["hizmet", "hizmet"]].forEach(function (k) {
        var bad = !f[k[0]].value.trim() || (k[0] === "tel" && f.tel.value.replace(/\D/g, "").length < 10);
        f[k[0]].setAttribute("aria-invalid", bad ? "true" : "false");
        if (bad) missing.push(k[1]);
      });
      if (missing.length) { err.textContent = "Lütfen kontrol edin: " + missing.join(", ") + "."; return; }
      err.textContent = "";
      window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(message()), "_blank", "noopener");
    });
  }

  var y = document.getElementById("yil");
  if (y) y.textContent = String(new Date().getFullYear());
})();
