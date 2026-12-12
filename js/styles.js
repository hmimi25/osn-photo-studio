/* تعريف الستايلات: كل ستايل له وصف يدخل في البرومبت + معاينة CSS في css/previews.css */
(function () {
  var O = (window.OSN = window.OSN || {});

  O.STYLES = [
    {
      id: "cinematic", name: "سينمائي داكن", en: "Cinematic Dark", tag: "dark",
      intro: "premium, cinematic football poster in the style of elite European club social-media graphics (modern top-club design, like AC Milan's matchday posters)",
      neg: "no torn paper, no borders, no cartoon style, no clip-art",
      look: function (a) { return [
        "Dark, moody and premium: near-black background (#05070F to #0B0F1E) with fine film grain and a soft vignette.",
        "Dramatic lighting: soft volumetric stadium floodlight beams and blurred bokeh in the upper area, and a glowing " + a + " light bleeding in from the bottom and the edges.",
        "Oversized ghost typography echoing the headline behind the main text: out of focus, motion-blurred, very low opacity.",
        "Very faint thin pitch-line markings (center circle, penalty box) at about 8% opacity as a subtle texture.",
        "Palette: black, " + a + " as the single accent color, warm cream-white text (#F3EBDD). No other colors."]; },
      typo: [
        "Headline: very large, confident, high-contrast display type (heavy Arabic display font in the style of Cairo Black / Tajawal ExtraBold, right-to-left), cream-white, with one key word in the accent color and a soft glow.",
        "Secondary text: small, light, clean and widely spaced. Numbers in the accent color."],
      layout: [
        "Minimal and airy: at least 40-50% of the poster is breathing space. Generous margins, strict alignment grid.",
        "No boxes, no heavy panels, no stickers, no borders, no frames. Only hairline dividers."]
    },
    {
      id: "duke", name: "ورق ممزق", en: "Torn Paper (College)", tag: "light",
      intro: "bold, modern American college-football style graphic poster (like Duke Football media graphics)",
      neg: "no cartoon style, no clip-art, no messy overlapping, no dark cinematic look",
      look: function (a) { return [
        "Off-white / light grey paper background with a subtle grunge texture, faint ghosted tribal or geometric pattern, light scratches and fine halftone dots.",
        "Large deep " + a + " torn-paper panels with ripped edges overlapping the background, with a thin gold edge line along the tears.",
        "Fine details: thin hairlines, small corner marks, light paper shadows.",
        "Palette: " + a + ", white, navy, with bright yellow (#FFC400) only for the key word. No other colors."]; },
      typo: [
        "Headline: heavy condensed Arabic display type (Cairo Black / Tajawal ExtraBold style), white on the colored panel, the key word in bright yellow.",
        "Secondary text: bold, clean, dark navy on light panels, sharp and aligned."],
      layout: [
        "Structured and bold: a wide title banner strip, a content panel of semi-transparent torn white paper, and a dark navy footer strip.",
        "A clean double hairline frame around the poster, generous spacing, nothing crowded."]
    },
    {
      id: "gold", name: "أسود وذهبي فاخر", en: "Black & Gold Luxury", tag: "dark", fixed: true,
      intro: "luxurious, ceremonial black-and-gold football club poster",
      neg: "no cartoon style, no clip-art, no cheap glitter, no neon",
      look: function () { return [
        "Deep black background (#050505) with a subtle dark marble or fine dust-particle texture and a soft vignette.",
        "Metallic gold foil details: thin gold hairlines, an elegant thin frame with small ornamental corners, subtle gold light flares.",
        "Palette: black, metallic gold gradients (#B8860B to #F5D77A), and ivory (#F6F1E4). No other colors."]; },
      typo: [
        "Headline: elegant, high-contrast Arabic display type (Reem Kufi / Amiri-inspired) in a gold foil gradient with a subtle emboss.",
        "Secondary text: ivory, refined and widely spaced."],
      layout: [
        "Symmetrical, centered, ceremonial composition with generous space.",
        "Thin gold divider lines with a small ornament at the center. Nothing crowded."]
    },
    {
      id: "neon", name: "نيون مستقبلي", en: "Neon Tech HUD", tag: "dark",
      intro: "futuristic neon sports poster with a tech HUD look",
      neg: "no torn paper, no cartoon style, no clip-art, no messy glow overload",
      look: function (a) { return [
        "Deep midnight background (#04060F) with a faint perspective grid and subtle geometric HUD lines.",
        "Glowing neon strokes and gradient light trails in " + a + " with a lighter tint of the same hue, soft light bloom.",
        "Palette: midnight black, " + a + " neon, white text."]; },
      typo: [
        "Headline: bold geometric futuristic Arabic display type, white with a neon glow outline.",
        "Secondary text: thin, clean, widely spaced. Numbers in neon."],
      layout: ["Modular grid with thin glowing hairlines and small corner brackets, airy composition, strong readability."]
    },
    {
      id: "minimal", name: "أبيض بسيط (سويسري)", en: "Swiss Minimal", tag: "light",
      intro: "clean, ultra-minimal Swiss-style editorial sports poster",
      neg: "no shadows, no gradients, no clip-art, no decorative clutter, no dark background",
      look: function (a) { return [
        "Clean off-white background (#F5F4F0) with a very subtle paper grain.",
        "One solid " + a + " geometric block or circle as the only graphic element, plus hairlines.",
        "Palette: off-white, near-black (#0B0B0F), " + a + " as the single accent."]; },
      typo: [
        "Headline: huge, ultra-bold near-black Arabic display type, tightly set, with the key word in the accent color.",
        "Secondary text: small, regular weight, widely spaced."],
      layout: ["Swiss editorial grid, extreme whitespace (about 60% empty), asymmetric but balanced, strict alignment."]
    },
    {
      id: "gradient", name: "تدرجات حيوية", en: "Vibrant Gradient Mesh", tag: "color",
      intro: "vibrant modern sports poster with gradient mesh and bold geometric shapes",
      neg: "no torn paper, no clip-art, no muddy colors, no cluttered shapes",
      look: function (a) { return [
        "Vibrant, smooth gradient mesh background built from " + a + " and its darker and lighter shades, glossy, with subtle noise.",
        "Bold geometric shapes: large circles, diagonal stripes and arcs overlapping with transparency, dynamic sporty energy.",
        "Palette: shades of " + a + ", white, and deep navy-black for contrast."]; },
      typo: [
        "Headline: massive ultra-bold white Arabic display type, dynamically placed.",
        "Secondary text: white, clean, with strong contrast."],
      layout: ["Dynamic diagonal composition, energetic yet organized, text always highly readable, uncluttered."]
    },
    {
      id: "collage", name: "كولاج ورقي", en: "Editorial Paper Collage", tag: "light",
      intro: "editorial paper-collage art football poster",
      neg: "no clip-art, no cartoon style, no photographs of people, no messy unreadable text",
      look: function (a) { return [
        "Black-and-white halftone textures, torn paper cut-out shapes, small tape strips and grain on an off-white or charcoal background.",
        "A single accent color, " + a + ", used for cut-out shapes and highlight blocks.",
        "No people or faces: use cut-out shapes of football elements (ball, boot outlines, goal net, stars) as collage pieces."]; },
      typo: ["Mix of heavy Arabic display type and small typewriter-like labels; the headline in black or white with an accent highlight block behind the key word."],
      layout: ["Asymmetric editorial layout with layered paper pieces, yet balanced with clear breathing space and readable text."]
    },
    {
      id: "stadium", name: "ملعب ليلي واقعي", en: "Night Stadium", tag: "dark",
      intro: "photorealistic night-stadium atmosphere football poster",
      neg: "no people in the stands, no crowd, no players, no cartoon style, no clip-art",
      look: function (a) { return [
        "Photorealistic empty stadium at night with floodlights, light haze, freshly mown grass lines, shallow depth of field and a subtle lens flare, with " + a + " tinted lights.",
        "Darkened gradient zones at the top and bottom to keep the text areas clean and readable.",
        "Palette: night blue-black, grass green hints, " + a + " light accents, white text."]; },
      typo: [
        "Headline: huge bold white Arabic display type with a subtle glow.",
        "Secondary text: clean white."],
      layout: ["Cinematic composition, text over the darkened gradient zones, calm and airy, nothing crowded."]
    },
    {
      id: "retro", name: "رترو كلاسيكي", en: "Vintage Retro Print", tag: "light",
      intro: "vintage retro football poster with a classic print look",
      neg: "no gradients, no neon, no glossy effects, no clip-art, no modern UI look",
      look: function (a) { return [
        "Aged cream paper with texture and slight fold marks, halftone dots and subtle print misregistration.",
        "Limited 3-color print palette: cream, near-black, and " + a + ".",
        "Simple bold geometric shapes: stripes, sunburst rays, circles."]; },
      typo: [
        "Headline: chunky retro block Arabic display type with a slight offset shadow.",
        "Secondary text: clean, small, widely spaced."],
      layout: ["Centered classic poster composition with a bold stripe band, thin border lines allowed, balanced and uncluttered."]
    },
    {
      id: "brutalist", name: "بروتاليست جريء", en: "Neo-Brutalist", tag: "color",
      intro: "neo-brutalist sports poster with a raw flat design",
      neg: "no gradients, no soft shadows, no glow, no blur, no realistic textures",
      look: function (a) { return [
        "Flat, saturated background in " + a + " with thick black outlines (about 6 px) and hard offset black shadows.",
        "Solid color blocks and sticker-like labels, slightly rotated, with raw geometric shapes.",
        "Palette: " + a + ", black, white, plus one secondary flat color."]; },
      typo: [
        "Headline: ultra-bold grotesque Arabic display type in black, very large, inside a white box with a thick border and a hard shadow.",
        "Secondary text: bold, black, compact."],
      layout: ["Boxed blocks with thick borders on a clear grid, a few slightly tilted stickers, structured and uncluttered."]
    },
    {
      id: "glass", name: "زجاجي عصري", en: "Glassmorphism", tag: "dark",
      intro: "modern glassmorphism sports poster",
      neg: "no torn paper, no hard outlines, no clutter, no cartoon style",
      look: function (a) { return [
        "Deep dark background with soft blurred gradient blobs in " + a + ", pink and cyan tones.",
        "A frosted translucent glass card with a thin white border, soft shadow and background blur holding the main content.",
        "Palette: deep navy-black, " + a + ", soft pink and cyan glows, white text."]; },
      typo: [
        "Headline: clean modern bold Arabic display type in white.",
        "Secondary text: light, clean, high readability on glass."],
      layout: ["Centered glass card with generous padding, calm composition, nothing crowded."]
    },
    {
      id: "sportbold", name: "علامة رياضية جريئة", en: "Bold Sportswear Campaign", tag: "dark",
      intro: "aggressive sportswear-brand campaign poster (Nike / Adidas ad look)",
      neg: "no soft pastel colors, no clip-art, no cartoon style, no ornamental decoration",
      look: function (a) { return [
        "Near-black background with huge diagonal slashes in " + a + ", speed lines and high-contrast light streaks, strong sense of motion.",
        "Subtle grain and dramatic contrast.",
        "Palette: black, white, " + a + " as the single accent."]; },
      typo: [
        "Headline: ultra-bold, tightly set, slightly skewed italic Arabic display type, white, very large, text may overlap the shapes but stays fully readable.",
        "Secondary text: small, bold, widely spaced."],
      layout: ["Dynamic diagonal composition with a dominant headline and a lot of negative space."]
    },
    {
      id: "pop90s", name: "بوب التسعينات", en: "90s Memphis Pop", tag: "color", fixed: true,
      intro: "playful 90s Memphis-style pop-geometric sports poster",
      neg: "no dark moody look, no realistic photos, no clutter, no gradients",
      look: function () { return [
        "Warm cream background with playful geometric shapes: circles, triangles, zigzags, squiggles and dot patterns.",
        "Palette: cream, hot pink (#FF4F9A), cyan (#22D3EE), yellow (#FFD400), electric blue (#3B2BFF) and black outlines.",
        "Shapes stay at the edges, leaving a clean central area for text."]; },
      typo: [
        "Headline: chunky rounded Arabic display type in black with a colored offset shadow.",
        "Secondary text: bold, black, friendly."],
      layout: ["Playful but orderly: decorative shapes on the borders, clean center, generous spacing."]
    },
    {
      id: "blueprint", name: "مخطط هندسي", en: "Blueprint Tactical", tag: "dark",
      intro: "technical blueprint-style tactical football poster",
      neg: "no photos, no gradients, no cartoon style, no ornamental decoration",
      look: function (a) { return [
        "Deep blueprint blue (#0B3A6B) background with a fine white grid, dimension lines, small coordinate marks and a faint pitch diagram in line art.",
        "Palette: blueprint blue, white lines, and " + a + " only as a minor highlight."]; },
      typo: [
        "Headline: clean technical Arabic display type in white with wide tracking.",
        "Secondary text: small technical labels."],
      layout: ["A framed drawing sheet with a title block in the bottom corner like an engineering drawing, airy and precise."]
    },
    {
      id: "chalk", name: "سبورة تكتيكية", en: "Chalkboard Tactics", tag: "dark",
      intro: "hand-drawn chalkboard football tactics poster",
      neg: "no photos, no glossy effects, no neon, no clip-art",
      look: function (a) { return [
        "Dark green-black slate background with chalk dust and smudges.",
        "White chalk lines: dashed pitch markings, X and O symbols and curved arrows, plus small touches of " + a + " chalk.",
        "Palette: slate green-black, chalk white, " + a + " accent."]; },
      typo: [
        "Headline: hand-written chalk-style Arabic display type in white.",
        "Secondary text: small chalk handwriting."],
      layout: ["Airy composition with a chalk-drawn frame, drawings around the edges and a clean center."]
    },
    {
      id: "street", name: "جرافيتي شارع", en: "Urban Street Grunge", tag: "dark",
      intro: "urban street-art grunge poster",
      neg: "no clean corporate look, no clip-art, no cartoon style, no unreadable text",
      look: function (a) { return [
        "Concrete wall texture, spray-paint splashes in " + a + ", torn tape strips, halftone and grain.",
        "Palette: charcoal, white, caution yellow tape, " + a + " spray."]; },
      typo: [
        "Headline: bold stencil Arabic display type in white or black on a tape strip.",
        "Secondary text: small marker-style labels."],
      layout: ["Raw but readable: the text always sits on clean dark zones or tape strips, with enough breathing space."]
    },
    {
      id: "artdeco", name: "آرت ديكو", en: "Art Deco", tag: "dark", fixed: true,
      intro: "elegant Art Deco sports poster",
      neg: "no cartoon style, no neon, no clip-art, no clutter",
      look: function () { return [
        "Deep navy (#0D1B2A) background with gold geometric fan and sunburst patterns, stepped double-line borders.",
        "Palette: navy, metallic gold (#D4AF37), ivory."]; },
      typo: [
        "Headline: geometric, elegant, high-contrast Arabic display type in gold.",
        "Secondary text: ivory, refined, widely spaced."],
      layout: ["Perfectly symmetrical composition with a gold double-line frame and a fan pattern at the bottom, plenty of breathing space."]
    },
    {
      id: "synthwave", name: "سينث ويف", en: "Synthwave Retro-Futuristic", tag: "color", fixed: true,
      intro: "retro-futuristic synthwave sports poster",
      neg: "no torn paper, no realistic photos, no clip-art, no clutter",
      look: function () { return [
        "Purple-to-orange sunset gradient sky, a large striped sun on the horizon and a perspective neon grid floor.",
        "Palette: deep purple (#1A0536), magenta (#FF2EC4), orange (#FFB347), cyan (#22D3EE), with neon glow."]; },
      typo: [
        "Headline: bold Arabic display type in white with pink and cyan neon glow.",
        "Secondary text: clean white."],
      layout: ["Centered composition: the headline above the sun and grid, balanced, nothing crowded."]
    },
    {
      id: "newspaper", name: "جريدة قديمة", en: "Vintage Newspaper", tag: "light",
      intro: "vintage newspaper front-page style sports poster",
      neg: "no neon, no gradients, no glossy effects, no clip-art, no color photos",
      look: function (a) { return [
        "Cream newsprint paper with halftone dots, column rules and a double rule at the top.",
        "Palette: newsprint cream, black ink, and " + a + " only for one small highlight."]; },
      typo: [
        "Headline: high-contrast Arabic Naskh / serif display type in black, huge, like a front-page headline.",
        "Secondary text: small serif body text, newspaper masthead details."],
      layout: ["Masthead with the club name and a date line, a big headline, thin column lines, orderly and airy."]
    },
    {
      id: "bauhaus", name: "باوهاوس", en: "Bauhaus Geometric", tag: "light", fixed: true,
      intro: "Bauhaus-inspired geometric sports poster",
      neg: "no gradients, no shadows, no photos, no clip-art, no ornament",
      look: function () { return [
        "Warm cream background with bold flat shapes: a red circle, a blue square, a yellow triangle and strong diagonals.",
        "Palette: cream (#F2EAD7), red (#D62828), blue (#1D4ED8), yellow (#FFC300), black."]; },
      typo: [
        "Headline: bold geometric sans-style Arabic display type in black.",
        "Secondary text: small, black, aligned to the grid."],
      layout: ["Asymmetric balanced grid, shapes at the edges, a lot of clean space around the text."]
    },
    {
      id: "pixel", name: "ألعاب 8-bit", en: "Pixel 8-bit Game", tag: "dark",
      intro: "8-bit retro video-game styled sports poster",
      neg: "no realistic photos, no gradients, no smooth glossy effects, no clip-art",
      look: function (a) { return [
        "Dark navy background with pixel-art stars, a pixel football, scanlines and a pixelated frame.",
        "Palette: dark navy, white, " + a + " and one yellow accent."]; },
      typo: [
        "Headline: pixel-style display lettering, large, with a hard offset shadow.",
        "Secondary text: small pixel labels like a game HUD."],
      layout: ["HUD-like layout with a pixel frame and clear panels, airy and readable."]
    },
    {
      id: "chrome", name: "كروم Y2K", en: "Y2K Liquid Chrome", tag: "color", fixed: true,
      intro: "Y2K liquid-chrome sports poster",
      neg: "no torn paper, no flat design, no clip-art, no clutter, no realistic photos",
      look: function () { return [
        "Silver chrome gradients, glossy 3D bubble shapes and starbursts with iridescent blue-pink reflections.",
        "Palette: silver, chrome white, icy blue and soft pink highlights, dark steel shadows."]; },
      typo: [
        "Headline: glossy chrome-gradient Arabic display type with a soft drop shadow.",
        "Secondary text: dark steel, clean."],
      layout: ["Airy centered composition with floating chrome shapes at the edges and a clear text area."]
    }
  ];

  O.PRESET_COLORS = [
    { hex: "#2a5bff", name: "royal blue", label: "أزرق ملكي" },
    { hex: "#e10600", name: "vivid red", label: "أحمر" },
    { hex: "#ffd400", name: "electric yellow", label: "أصفر" },
    { hex: "#00b25a", name: "emerald green", label: "أخضر" },
    { hex: "#ff6a00", name: "bright orange", label: "برتقالي" },
    { hex: "#dde3ee", name: "silver-white", label: "فضي" }
  ];

  O.styleById = function (id) {
    for (var i = 0; i < O.STYLES.length; i++) if (O.STYLES[i].id === id) return O.STYLES[i];
    return O.STYLES[0];
  };
})();
