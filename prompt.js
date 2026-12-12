/* بناء البرومبت النهائي */
(function () {
  var O = (window.OSN = window.OSN || {});

  function $(id) { return document.getElementById(id); }
  function val(id) { var e = $(id); return e ? String(e.value).trim() : ""; }
  function lines(t) { return t.split("\n").map(function (s) { return s.trim(); }).filter(Boolean); }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function bullets(a) { return a.map(function (x) { return "- " + x; }).join("\n"); }
  O.$ = $; O.val = val; O.lines = lines;

  var SIZES = { "3:4": "1080x1440", "4:5": "1080x1350", "9:16": "1080x1920", "1:1": "1080x1080" };
  var LOGOS = { m: "18%", l: "26%", xl: "34%" };

  O.readState = function () {
    return {
      type: val("type") || "title",
      mode: val("mode") || "full",
      club: val("club"), cat: val("cat"), season: val("season"),
      style: val("style") || "cinematic",
      accentHex: val("accentHex") || "#2a5bff",
      accentName: val("accentName") || "royal blue",
      ratio: val("ratio") || "3:4",
      logo: val("logo") || "l",
      visual: val("visual") || "none"
    };
  };

  function accentText(c) { return c.accentName + " (" + c.accentHex + ")"; }

  O.makeTheme = function (c) {
    var st = O.styleById(c.style), a = accentText(c);
    var visual = c.visual === "space"
      ? "- Leave one clean, empty area (about 40% of the poster, lower-center) lit by a soft spotlight, reserved for a cut-out player photo that will be added later. Do NOT generate any person or face."
      : "- NO player photos, NO faces, NO human figures. The only focal graphics are non-human: light, shapes and texture.";
    var logoPct = LOGOS[c.logo] || LOGOS.l;
    var out = [];
    out.push("Create a " + st.intro + ". Vertical " + c.ratio + " ratio, " + (SIZES[c.ratio] || SIZES["3:4"]) + " px, ultra high resolution, razor-sharp, 4K quality, print-ready.");
    out.push("Use the attached logo exactly as is (do not redraw, recolor or alter it).");
    out.push("");
    out.push("LOOK AND FEEL:");
    st.look(a).forEach(function (x) { out.push("- " + x); });
    out.push(visual);
    out.push("");
    out.push("TYPOGRAPHY:");
    st.typo.forEach(function (x) { out.push("- " + x); });
    out.push("- Strong hierarchy: one dominant element, everything else refined.");
    out.push("");
    out.push("LAYOUT:");
    out.push("- Club logo: LARGE (about " + logoPct + " of the poster width), perfectly centered horizontally at the very top of the poster, with a safe margin above it. Keep it sharp and unaltered.");
    st.layout.forEach(function (x) { out.push("- " + x); });
    out.push("- Clean, uncluttered, professional, with clear breathing space.");
    return out.join("\n");
  };

  function negative(c) {
    var st = O.styleById(c.style);
    return "NEGATIVE: no cluttered or crowded layout, no cheap template look, no random letters or fake text, no distorted or misspelled Arabic, no blurry or low-resolution output, no watermark, no altered or redrawn logo, " + st.neg + "." +
      (c.visual === "space" ? " No people, no faces." : " No people, no faces, no player photos.");
  }

  function topBlock(c) {
    return "TOP CENTER: the attached club logo, large (about " + (LOGOS[c.logo] || LOGOS.l) + " of the poster width), perfectly centered horizontally at the very top, sharp and unaltered. Directly below it, the club name \"" + c.club + "\" centered in refined Arabic type, with a tiny label \"" + c.cat + "\" next to it. All other content sits below this block.";
  }

  function headline(c, title, hl, big) {
    if (c.mode === "empty" || !title) return "HEADLINE: reserve a large headline area below the logo block, left completely empty.";
    var size = big
      ? "set MASSIVE, as the dominant element of the poster filling most of the poster width, on up to three lines, centered in the middle of the layout"
      : "set very large, on two lines at most, below the logo block";
    var s = "HEADLINE: the text \"" + title + "\" " + size + ", in the heavy Arabic display type of the chosen style";
    if (hl && title.indexOf(hl) !== -1) s += ", with the word \"" + hl + "\" in the accent color";
    return s + ".";
  }

  function subline(c, text) {
    if (c.mode === "empty" || !text) return "SUBLINE: a small area under the headline, left empty.";
    return "SUBLINE: under the headline, the small light text \"" + text + "\" in widely spaced type, with a short accent-colored hairline above it.";
  }
  function sublineOpt(c, text) { return (c.mode === "empty" || !text) ? "" : subline(c, text); }

  function footer(c, text) {
    if (c.mode === "empty") return "FOOTER: a tiny footer line at the very bottom, left empty.";
    return "FOOTER: a tiny footer line at the very bottom with the text \"" + text + "\" in small widely spaced type.";
  }
  function footerOpt(c, text) { return (c.mode === "empty" || !text) ? "" : footer(c, text); }

  function done(out) { return out.filter(Boolean).join("\n\n"); }

  var B = {};

  B.title = function (c) {
    var out = [topBlock(c)];
    out.push(headline(c, val("ti_title"), val("ti_hl"), true));
    out.push(sublineOpt(c, val("ti_sub")));
    out.push("COMPOSITION: besides the logo block, the headline and the optional small lines, put NOTHING else on the poster. No lists, no tables, no boxes. The headline is the hero, supported only by the style's background and light effects.");
    out.push(footerOpt(c, val("ti_foot")));
    return done(out);
  };

  B.list = function (c) {
    var players = lines(val("l_players")), gk = lines(val("l_gk"));
    var cols = val("l_cols") || "3", num = $("l_num") ? $("l_num").checked : true;
    var out = [topBlock(c)];
    out.push(headline(c, "القائمة الرسمية لفئة " + c.cat, c.cat));
    out.push(subline(c, val("l_sub")));
    if (!players.length) {
      if (gk.length) out.push("GOALKEEPERS: a small accent-colored label \"حراس المرمى\" then these names in small type, EXACTLY, letter by letter:\n" + bullets(gk));
    } else if (c.mode === "empty") {
      out.push("LINEUP AREA: an airy " + cols + "-column area for " + players.length + " names" + (num ? " with small accent-colored numbers" : "") + ", very generous line spacing, completely empty (no text, no placeholder words, no boxes). Below it, a small area for " + gk.length + " goalkeeper names, also empty, with a hairline above it.");
    } else {
      out.push("LINEUP LIST: an airy " + cols + "-column list, small elegant type, very generous line spacing, no boxes" + (num ? ", each name preceded by a small accent-colored number (01, 02, ...)" : "") + ", right-to-left. Write these " + players.length + " names EXACTLY, letter by letter, in this order:\n" + players.map(function (p, i) { return (num ? pad(i + 1) + " " : "- ") + p; }).join("\n"));
      if (gk.length) out.push("GOALKEEPERS: below the list, a hairline divider, a small accent-colored label \"حراس المرمى\", then these " + gk.length + " names in the same small type, EXACTLY, letter by letter:\n" + bullets(gk));
    }
    out.push(footer(c, "الموسم " + c.season));
    return done(out);
  };

  B.xi = function (c) {
    var players = lines(val("x_players")), subs = lines(val("x_subs"));
    var form = val("x_form"), opp = val("x_opp");
    var out = [topBlock(c)];
    out.push(headline(c, "التشكيلة الأساسية", "الأساسية"));
    out.push(sublineOpt(c, opp ? "ضد " + opp : ""));
    if (form) out.push("BACKGROUND DETAIL: a very faint, thin pitch diagram behind the list showing a " + form + " formation as small dots (no text on the dots).");
    if (c.mode === "empty" || !players.length) {
      out.push("LINEUP AREA: a single airy column for 11 names with small accent-colored numbers, very generous line spacing, completely empty (no text), and below it a small empty area for substitutes.");
    } else {
      out.push("STARTING XI: a single airy column, each name preceded by a small accent-colored number, elegant type, generous line spacing, no boxes. Write these " + players.length + " names EXACTLY, letter by letter:\n" + players.map(function (p, i) { return pad(i + 1) + " " + p; }).join("\n"));
      if (subs.length) out.push("SUBSTITUTES: below, a hairline, a small accent-colored label \"البدلاء\", then these names in small type on one or two lines, EXACTLY:\n" + bullets(subs));
    }
    out.push(footer(c, "الموسم " + c.season));
    return done(out);
  };

  B.training = function (c) {
    var rows = lines(val("t_rows")).map(function (r) {
      var p = r.split("|").map(function (x) { return x.trim(); });
      return [p[0] || "", p[1] || "", p[2] || ""];
    });
    var out = [topBlock(c)];
    out.push(headline(c, val("t_title") + " " + c.cat, c.cat));
    out.push(subline(c, "الموسم " + c.season));
    if (c.mode === "empty" || !rows.length) {
      out.push("SCHEDULE AREA: a clean typographic schedule area with 3 columns (day, time, place) and " + rows.length + " rows separated by hairlines, completely empty (no text).");
    } else {
      out.push("SCHEDULE: a clean typographic schedule, no boxes, rows separated only by hairlines. Small accent-colored column labels: \"اليوم\", \"التوقيت\", \"المكان\". Day in larger type, time in the accent color. Write these " + rows.length + " rows EXACTLY, letter by letter:\n" + rows.map(function (r) { return "- " + r[0] + " | " + r[1] + " | " + r[2]; }).join("\n"));
      var note = val("t_note");
      if (note) out.push("NOTE: one small light line under the schedule: \"" + note + "\".");
    }
    out.push(footer(c, c.club));
    return done(out);
  };

  B.match = function (c) {
    var out = [topBlock(c)];
    out.push(headline(c, "يوم المباراة", "المباراة"));
    var comp = val("m_comp");
    if (c.mode === "empty" || (!val("m_home") && !val("m_away"))) {
      out.push("SUBLINE: a small area under the headline, left empty.");
      out.push("MATCH BLOCK: in the center, two large empty team-name areas facing each other with a small \"VS\" between them, and below them one empty row for date, time and venue.");
    } else {
      out.push(subline(c, comp));
      out.push("MATCH BLOCK: in the center, the two team names set large, one above the other, with a small accent-colored \"VS\" between them. Team 1: \"" + val("m_home") + "\". Team 2: \"" + val("m_away") + "\". Written EXACTLY, letter by letter.");
      var d = [];
      if (val("m_time")) d.push("التوقيت: " + val("m_time"));
      if (val("m_date")) d.push("التاريخ: " + val("m_date"));
      if (val("m_venue")) d.push("الملعب: " + val("m_venue"));
      if (d.length) out.push("DETAILS: under the teams, a hairline, then these lines in small widely spaced type, the time larger and in the accent color, EXACTLY:\n" + bullets(d));
    }
    out.push(footer(c, "الموسم " + c.season));
    return done(out);
  };

  B.result = function (c) {
    var out = [topBlock(c)];
    out.push(headline(c, "النتيجة النهائية", "النهائية"));
    var comp = val("r_comp");
    if (c.mode === "empty" || (!val("r_hs") && !val("r_as"))) {
      out.push("SUBLINE: a small area under the headline, left empty.");
      out.push("SCORE BLOCK: in the center, two huge empty score numeral areas separated by a thin dash, with two small empty team-name areas beneath.");
    } else {
      out.push(subline(c, comp));
      out.push("SCORE BLOCK: in the center, a huge score \"" + val("r_hs") + " - " + val("r_as") + "\" in oversized type with an accent glow or highlight. Under each number, its team name in small widely spaced type: \"" + val("r_home") + "\" and \"" + val("r_away") + "\". Written EXACTLY, letter by letter.");
    }
    var foot = val("r_foot");
    out.push(footer(c, (c.mode !== "empty" && foot) ? foot : "الموسم " + c.season));
    return done(out);
  };

  B.motd = function (c) {
    var name = val("o_name"), info = lines(val("o_info")), match = val("o_match");
    var out = [topBlock(c)];
    out.push(headline(c, "رجل المباراة", "المباراة"));
    out.push(sublineOpt(c, match));
    if (c.mode === "empty" || !name) {
      out.push("PLAYER NAME: a large empty area in the center for the player's name, with a smaller empty area under it for stats.");
    } else {
      out.push("PLAYER NAME: the name \"" + name + "\" set very large in the center in the accent color or white, written EXACTLY, letter by letter.");
      if (info.length) out.push("STATS: under the name, a hairline, then these small lines, EXACTLY:\n" + bullets(info));
    }
    out.push(footer(c, "الموسم " + c.season));
    return done(out);
  };

  B.congrats = function (c) {
    var name = val("c_name"), msg = lines(val("c_msg"));
    var out = [topBlock(c)];
    out.push(headline(c, val("c_title"), val("c_title")));
    if (c.mode === "empty" || !name) out.push("NAME AREA: a large empty area in the center for a name or occasion.");
    else out.push("NAME: the text \"" + name + "\" set large in the center, written EXACTLY, letter by letter, in the accent color or white.");
    if (c.mode !== "empty" && msg.length) out.push("MESSAGE: under it, these small elegant lines, EXACTLY:\n" + bullets(msg));
    out.push(footer(c, c.club));
    return done(out);
  };

  B.register = function (c) {
    var cats = lines(val("g_cats")), info = lines(val("g_info")), phone = val("g_phone");
    var out = [topBlock(c)];
    out.push(headline(c, val("g_title"), val("g_title")));
    out.push(subline(c, "الموسم " + c.season));
    if (c.mode === "empty") {
      out.push("CONTENT AREAS: an empty area for age categories, an empty area for information lines, and an empty area for a phone number, all airy with hairline dividers.");
    } else {
      if (cats.length) out.push("CATEGORIES: a clean list separated by hairlines, category label in the accent color, EXACTLY:\n" + bullets(cats));
      if (info.length) out.push("INFORMATION: below, small lines in clean type, EXACTLY:\n" + bullets(info));
      if (phone) out.push("PHONE: a large, clear phone number \"" + phone + "\" in the accent color near the bottom, with a small label \"للتواصل\".");
    }
    out.push(footer(c, c.club));
    return done(out);
  };

  B.quote = function (c) {
    var text = val("q_text"), author = val("q_author");
    var out = [topBlock(c)];
    if (c.mode === "empty" || !text) {
      out.push("QUOTE: huge accent-colored quotation marks and a large empty area for the quote text, with a small empty line for the author below a hairline.");
    } else {
      out.push("QUOTE: huge accent-colored quotation marks, and the text \"" + text + "\" set large and elegant in the center, written EXACTLY, letter by letter, right-to-left.");
      if (author) out.push("AUTHOR: under a short hairline, the small text \"" + author + "\".");
    }
    out.push(footer(c, c.club));
    return done(out);
  };

  B.free = function (c) {
    var out = [topBlock(c)];
    out.push(headline(c, val("f_title"), val("f_hl")));
    out.push(sublineOpt(c, val("f_sub")));
    var body = lines(val("f_body"));
    if (c.mode === "empty" || !body.length) out.push("BODY AREA: a generous empty area in the center for text, with lots of breathing space.");
    else out.push("BODY: these lines in small elegant type, right-to-left, generous spacing, no boxes, written EXACTLY, letter by letter:\n" + bullets(body));
    var foot = val("f_foot");
    out.push(footer(c, (c.mode !== "empty" && foot) ? foot : "الموسم " + c.season));
    return done(out);
  };

  O.BUILDERS = B;

  O.buildPrompt = function (c, themeText) {
    var build = B[c.type] || B.free;
    var content = build(c);
    var extra = lines(val("extra"));
    if (extra.length) {
      content += "\n\nADDITIONAL CONTENT (provided by the user): place it tastefully in the layout, in the same refined small type, keeping the poster airy. Write it EXACTLY, letter by letter:\n" + bullets(extra);
    }
    return (themeText || O.makeTheme(c)) + "\n\nCONTENT (top to bottom):\n\n" + content + "\n\n" + negative(c);
  };

  /* النصوص التي تظهر في المعاينة بحسب نوع البوستر */
  O.previewText = function (c) {
    var t = c.type, r = { title: "", hl: "", sub: "" };
    if (t === "title") { r.title = val("ti_title"); r.hl = val("ti_hl"); r.sub = val("ti_sub"); }
    else if (t === "list") { r.title = "القائمة الرسمية لفئة " + c.cat; r.hl = c.cat; r.sub = val("l_sub"); }
    else if (t === "xi") { r.title = "التشكيلة الأساسية"; r.hl = "الأساسية"; }
    else if (t === "training") { r.title = val("t_title") + " " + c.cat; r.hl = c.cat; r.sub = "الموسم " + c.season; }
    else if (t === "match") { r.title = "يوم المباراة"; r.hl = "المباراة"; r.sub = val("m_comp"); }
    else if (t === "result") { r.title = "النتيجة النهائية"; r.hl = "النهائية"; r.sub = val("r_comp"); }
    else if (t === "motd") { r.title = "رجل المباراة"; r.hl = "المباراة"; r.sub = val("o_name"); }
    else if (t === "congrats") { r.title = val("c_title"); r.hl = val("c_title"); r.sub = val("c_name"); }
    else if (t === "register") { r.title = val("g_title"); r.hl = val("g_title"); r.sub = "الموسم " + c.season; }
    else if (t === "quote") { r.title = val("q_text") || "كلمة المدرب"; r.sub = val("q_author"); }
    else { r.title = val("f_title"); r.hl = val("f_hl"); r.sub = val("f_sub"); }
    if (!r.title) r.title = "عنوان البوستر";
    return r;
  };
})();
