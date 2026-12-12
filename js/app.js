/* واجهة التطبيق: المعرض، المعاينة، الحفظ المحلي، النسخ */
(function () {
  var O = window.OSN, $ = O.$, val = O.val;
  var STORE = "osn_poster_studio_v2";
  var LOGO_STORE = "osn_poster_logo_v2";
  var logoData = "";
  var filterTag = "all";

  var DEFAULT_LOGO = '<svg viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg"><path d="M50 4 94 18v44c0 26-19 44-44 54C25 106 6 88 6 62V18z" fill="#111" stroke="#d4af37" stroke-width="4"/><path d="M30 10l8 10 12-14 12 14 8-10-3 14H33z" fill="#d4af37"/><text x="50" y="76" text-anchor="middle" font-family="Arial Black,Arial" font-weight="900" font-size="30" fill="#fff">OSN</text></svg>';

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; });
  }

  /* الأرقام والتواقيت تبقى بترتيبها الصحيح داخل النص العربي */
  function bidi(html) {
    return html.replace(/\d[\d\s\/:.\-]*\d|\d/g, function (m) { return '<bdi dir="ltr">' + m + '</bdi>'; });
  }

  function previewHTML(styleId, c, ratio) {
    var t = O.previewText(c);
    var title = esc(t.title);
    if (t.hl && t.title.indexOf(t.hl) !== -1) {
      title = esc(t.title).replace(esc(t.hl), "<em>" + esc(t.hl) + "</em>");
    }
    var logo = logoData ? '<img alt="" src="' + logoData + '">' : DEFAULT_LOGO;
    var rt = (ratio || "3:4").replace(":", "/");
    return '<div class="pv s-' + styleId + '" style="--a:' + c.accentHex + ';aspect-ratio:' + rt + '">' +
      '<div class="pv-deco"></div><div class="pv-deco2"></div>' +
      '<div class="pv-in">' +
      '<div class="pv-logo">' + logo + '</div>' +
      '<div class="pv-club">' + bidi(esc(c.club)) + '</div>' +
      '<div class="pv-title">' + bidi(title) + '</div>' +
      (t.sub ? '<div class="pv-sub">' + bidi(esc(t.sub)) + '</div>' : '') +
      '<div class="pv-lines"><i></i><i></i><i></i></div>' +
      '<div class="pv-foot">' + bidi(esc("الموسم " + c.season)) + '</div>' +
      '</div></div>';
  }

  function renderGallery() {
    var c = O.readState();
    var html = "";
    O.STYLES.forEach(function (s) {
      if (filterTag !== "all" && s.tag !== filterTag) return;
      html += '<button type="button" class="gcard" data-id="' + s.id + '" aria-pressed="' + (c.style === s.id) + '">' +
        previewHTML(s.id, c, "3:4") + '<b>' + s.name + '</b><small>' + s.en + '</small></button>';
    });
    $("gallery").innerHTML = html;
  }

  function renderLive() {
    var c = O.readState();
    $("livePreview").innerHTML = previewHTML(c.style, c, c.ratio);
    $("liveName").textContent = O.styleById(c.style).name;
    var st = O.styleById(c.style);
    $("fixedNote").textContent = st.fixed ? "هذا الستايل له ألوانه الخاصة، فلا يتبع لون التمييز في البرومبت." : "";
  }

  function renderSwatches() {
    var h = "";
    O.PRESET_COLORS.forEach(function (p) {
      h += '<button type="button" class="sw" data-hex="' + p.hex + '" data-name="' + p.name + '" title="' + p.label + '" style="background:' + p.hex + '"></button>';
    });
    h += '<input type="color" id="customColor" value="#2a5bff" title="لون مخصص">';
    $("swatches").innerHTML = h;
    markSwatch();
  }

  function markSwatch() {
    var hex = val("accentHex").toLowerCase();
    var sw = $("swatches").querySelectorAll(".sw");
    for (var i = 0; i < sw.length; i++) {
      sw[i].className = "sw" + (sw[i].getAttribute("data-hex") === hex ? " on" : "");
    }
    document.documentElement.style.setProperty("--accent", hex);
  }

  function showGroup() {
    var t = val("type");
    var gs = document.querySelectorAll(".group");
    for (var i = 0; i < gs.length; i++) {
      gs[i].className = "group" + (gs[i].getAttribute("data-type") === t ? " on" : "");
    }
  }

  function refreshTheme() {
    $("theme").value = O.makeTheme(O.readState());
  }

  function generate() {
    var c = O.readState();
    var theme = $("theme").value.trim();
    $("out").value = O.buildPrompt(c, theme || null);
  }

  var rafId = 0;
  function refreshPreviews() {
    if (rafId) return;
    rafId = requestAnimationFrame(function () {
      rafId = 0;
      renderGallery();
      renderLive();
    });
  }

  /* حفظ واسترجاع الإعدادات */
  var SKIP = { theme: 1, out: 1, logoFile: 1, customColor: 1 };
  function save() {
    try {
      var data = {};
      var els = document.querySelectorAll("input[id],select[id],textarea[id]");
      for (var i = 0; i < els.length; i++) {
        var e = els[i];
        if (SKIP[e.id] || e.type === "file") continue;
        data[e.id] = e.type === "checkbox" ? e.checked : e.value;
      }
      localStorage.setItem(STORE, JSON.stringify(data));
    } catch (err) {}
  }
  function restore() {
    try {
      var raw = localStorage.getItem(STORE);
      if (raw) {
        var data = JSON.parse(raw);
        Object.keys(data).forEach(function (id) {
          var e = $(id);
          if (!e) return;
          if (e.type === "checkbox") e.checked = !!data[id]; else e.value = data[id];
        });
      }
      var lg = localStorage.getItem(LOGO_STORE);
      if (lg) logoData = lg;
    } catch (err) {}
    if (!O.STYLES.some(function (s) { return s.id === val("style"); })) $("style").value = "cinematic";
  }

  function toast(t) {
    $("msg").textContent = t;
    setTimeout(function () { $("msg").textContent = ""; }, 3000);
  }

  function copyOut() {
    generate();
    var o = $("out");
    o.select();
    var ok = false;
    try {
      if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(o.value); ok = true; }
    } catch (e) {}
    if (!ok) { try { ok = document.execCommand("copy"); } catch (e) {} }
    toast(ok ? "تم نسخ البرومبت ✓" : "حدّد النص يدوياً وانسخه (Ctrl+C)");
  }

  function download() {
    generate();
    var blob = new Blob([$("out").value], { type: "text/plain;charset=utf-8" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "osn-poster-prompt.txt";
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  var THEME_IDS = { style: 1, accentHex: 1, accentName: 1, visual: 1, ratio: 1, logo: 1 };

  function onAnyChange(id) {
    if (THEME_IDS[id]) refreshTheme();
    generate();
    refreshPreviews();
    save();
  }

  function init() {
    restore();
    renderSwatches();
    showGroup();
    refreshTheme();
    generate();
    renderGallery();
    renderLive();

    document.addEventListener("input", function (e) {
      var id = e.target && e.target.id;
      if (id === "logoFile") return;
      if (id === "customColor") {
        $("accentHex").value = e.target.value;
        $("accentName").value = "custom accent color";
        markSwatch();
        onAnyChange("accentHex");
        return;
      }
      generate(); refreshPreviews(); save();
    });
    document.addEventListener("change", function (e) {
      var id = e.target && e.target.id;
      if (id === "logoFile") return;
      if (id === "type") showGroup();
      if (id === "customColor") return;
      onAnyChange(id);
    });

    $("swatches").addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest(".sw") : null;
      if (!b) return;
      $("accentHex").value = b.getAttribute("data-hex");
      $("accentName").value = b.getAttribute("data-name");
      markSwatch();
      onAnyChange("accentHex");
    });

    $("gallery").addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest(".gcard") : null;
      if (!b) return;
      $("style").value = b.getAttribute("data-id");
      onAnyChange("style");
    });

    $("chips").addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest(".chip") : null;
      if (!b) return;
      filterTag = b.getAttribute("data-tag");
      var cs = $("chips").querySelectorAll(".chip");
      for (var i = 0; i < cs.length; i++) cs[i].className = "chip" + (cs[i] === b ? " on" : "");
      renderGallery();
    });

    $("logoFile").addEventListener("change", function () {
      var f = this.files && this.files[0];
      if (!f) return;
      var r = new FileReader();
      r.onload = function () {
        logoData = String(r.result);
        try { localStorage.setItem(LOGO_STORE, logoData); } catch (err) {}
        refreshPreviews();
      };
      r.readAsDataURL(f);
    });
    $("logoClear").addEventListener("click", function () {
      logoData = "";
      try { localStorage.removeItem(LOGO_STORE); } catch (err) {}
      $("logoFile").value = "";
      refreshPreviews();
    });

    $("gen").addEventListener("click", generate);
    $("copy").addEventListener("click", copyOut);
    $("copy2").addEventListener("click", copyOut);
    $("download").addEventListener("click", download);
    $("resetTheme").addEventListener("click", function () { refreshTheme(); generate(); });

    if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
      navigator.serviceWorker.register("sw.js").catch(function () {});
    }
  }

  init();
})();
