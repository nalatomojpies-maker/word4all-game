"use strict";

/**
 * Hand-made flat SVG illustrations for the most important concrete words (classes 0-3).
 * Key = lowercase English word, or "topicId:word" when the topic matters. Words without art fall back to emoji.
 * Drawn on a 100x100 canvas; sized by CSS (.art = 1em) so they scale like emoji.
 * @type {Record<string, string>}
 */
const WORD_ART = {};

(function drawArt() {
  const SKIN = "#ffd8b1";
  const A = (inner) => `<svg class="art" viewBox="0 0 100 100" aria-hidden="true">${inner}</svg>`;
  const attrs = (extra) => (extra ? ` ${extra}` : "");
  const circ = (x, y, r, fill, extra) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"${attrs(extra)}/>`;
  const elli = (x, y, rx, ry, fill, extra) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}"${attrs(extra)}/>`;
  const rect = (x, y, w, h, fill, rx = 0, extra) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${attrs(extra)}/>`;
  const path = (d, fill, extra) => `<path d="${d}" fill="${fill}"${attrs(extra)}/>`;
  const line = (d, stroke, width = 3) => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const eyes = (y, dx = 11, r = 4.5) =>
    circ(50 - dx, y, r, "#222") + circ(50 + dx, y, r, "#222") + circ(50 - dx + 1.5, y - 1.5, r / 3, "#fff") + circ(50 + dx + 1.5, y - 1.5, r / 3, "#fff");
  const smile = (y, width = 9) => line(`M${50 - width} ${y} Q50 ${y + 9} ${50 + width} ${y}`, "#7a2e2e", 2.5);
  const blush = (y, dx = 20) => elli(50 - dx, y, 5, 3, "#ff8fa3", 'opacity=".55"') + elli(50 + dx, y, 5, 3, "#ff8fa3", 'opacity=".55"');
  const add = (keys, art) => String(keys).split(",").forEach((key) => { WORD_ART[key.trim()] = art; });

  // ---------------- colours ----------------
  const swatch = (colour, stroke) => A(
    circ(50, 52, 38, colour, stroke ? `stroke="${stroke}" stroke-width="2.5"` : "") +
    elli(36, 38, 12, 7, "#fff", 'opacity=".4" transform="rotate(-30 36 38)"') + circ(86, 18, 7, colour) + circ(14, 86, 6, colour));
  const colours = { red: "#e03131", blue: "#1c7ed6", green: "#2f9e44", yellow: "#fcc419", black: "#212529", pink: "#f783ac", brown: "#8d5524", purple: "#7950f2", orange: "#fd7e14", grey: "#adb5bd" };
  Object.entries(colours).forEach(([name, colour]) => add(`colours:${name}`, swatch(colour)));
  add("colours:white", swatch("#f8f9fa", "#ced4da"));

  // ---------------- numbers: digit + that many dots ----------------
  const NUMBER_WORDS = ["one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
  NUMBER_WORDS.forEach((word, index) => {
    const n = index + 1;
    const twoRows = n > 5;
    const dots = Array.from({ length: n }, (_, i) => {
      const row = twoRows && i >= 5 ? 1 : 0;
      const inRow = twoRows ? (row ? n - 5 : 5) : n;
      const position = row ? i - 5 : i;
      return circ(50 + (position - (inRow - 1) / 2) * 15, twoRows ? 76 + row * 14 : 82, 5.5, "#ff922b");
    }).join("");
    add(`numbers:${word}`, A(`<text x="50" y="${twoRows ? 56 : 62}" font-size="${n === 10 ? 50 : 56}" font-weight="800" text-anchor="middle" fill="#5b6cff" font-family="Segoe UI,Arial,sans-serif">${n}</text>${dots}`));
  });

  // ---------------- people ----------------
  const woman = (hair) =>
    elli(50, 54, 36, 40, hair) + path("M16 100 Q50 68 84 100Z", "#f06595") + circ(50, 52, 25, SKIN) +
    path("M25 50 Q28 22 50 22 Q72 22 75 50 Q62 36 50 35 Q38 36 25 50Z", hair) + eyes(54, 10, 3.6) + smile(63, 8) + blush(61, 17);
  add("mum", A(woman("#6d3b1f")));
  add("dad", A(
    path("M14 100 Q50 70 86 100Z", "#339af0") + circ(50, 52, 26, SKIN) + path("M24 48 Q24 20 50 20 Q76 20 76 48 Q64 33 50 35 Q36 33 24 48Z", "#3b2a1a") +
    eyes(52, 10, 3.6) + path("M38 63 Q50 56 62 63 Q50 68 38 63Z", "#3b2a1a") + smile(70, 6)));
  add("baby", A(
    path("M20 100 Q50 74 80 100Z", "#fff3bf") + circ(50, 54, 31, SKIN) + line("M44 26 Q50 8 60 20", "#6d3b1f", 3) +
    eyes(55, 12, 5.5) + smile(68, 7) + blush(64, 22) + circ(50, 63, 2.5, "#e8a07a")));
  add("grandma", A(
    circ(50, 18, 11, "#ced4da") + path("M14 100 Q50 72 86 100Z", "#845ef7") + circ(50, 54, 26, SKIN) + path("M24 50 Q26 24 50 24 Q74 24 76 50 Q62 38 50 38 Q38 38 24 50Z", "#ced4da") +
    circ(40, 55, 8, "none", 'stroke="#495057" stroke-width="2"') + circ(60, 55, 8, "none", 'stroke="#495057" stroke-width="2"') + line("M48 55 L52 55", "#495057", 2) +
    circ(40, 55, 2.5, "#222") + circ(60, 55, 2.5, "#222") + smile(68, 8) + blush(66, 18)));
  add("grandpa", A(
    path("M14 100 Q50 72 86 100Z", "#2f9e44") + circ(50, 54, 27, SKIN) + elli(24, 54, 6, 12, "#f1f3f5") + elli(76, 54, 6, 12, "#f1f3f5") +
    circ(40, 52, 8, "none", 'stroke="#495057" stroke-width="2"') + circ(60, 52, 8, "none", 'stroke="#495057" stroke-width="2"') + line("M48 52 L52 52", "#495057", 2) +
    circ(40, 52, 2.5, "#222") + circ(60, 52, 2.5, "#222") + path("M34 66 Q50 58 66 66 Q50 72 34 66Z", "#f1f3f5") + smile(74, 5)));
  add("teacher", A(
    path("M14 100 Q50 70 86 100Z", "#e03131") + circ(50, 52, 25, SKIN) + path("M25 48 Q28 22 50 22 Q72 22 75 48 Q62 34 50 34 Q38 34 25 48Z", "#495057") +
    rect(30, 46, 17, 13, "none", 4, 'stroke="#212529" stroke-width="2.5"') + rect(53, 46, 17, 13, "none", 4, 'stroke="#212529" stroke-width="2.5"') + line("M47 52 L53 52", "#212529", 2.5) +
    circ(38, 53, 2.5, "#222") + circ(62, 53, 2.5, "#222") + smile(66, 8) + rect(64, 76, 26, 20, "#fff", 2, 'stroke="#868e96" stroke-width="2"') + line("M68 83 L86 83 M68 89 L82 89", "#868e96", 2)));
  add("pupil", A(
    line("M30 100 L36 74 M70 100 L64 74", "#fa5252", 6) + path("M18 100 Q50 72 82 100Z", "#51cf66") + circ(50, 50, 24, SKIN) +
    path("M26 46 Q28 22 50 22 Q72 22 74 46 Q60 38 50 36 Q40 38 26 46Z", "#8d5524") + eyes(52, 10, 3.6) + smile(61, 8) + blush(59, 16)));

  // ---------------- body ----------------
  add("face", A(circ(50, 52, 38, SKIN) + eyes(46, 14, 5) + blush(60, 24) + line("M30 62 Q50 86 70 62", "#7a2e2e", 3.5) + path("M46 54 Q50 60 54 54Z", "#f4b183")));
  add("eye", A(
    path("M8 50 Q50 14 92 50 Q50 86 8 50Z", "#fff", 'stroke="#868e96" stroke-width="3"') + circ(50, 50, 19, "#339af0") + circ(50, 50, 9, "#111") + circ(56, 44, 5, "#fff") +
    line("M20 36 L14 26 M36 26 L33 15 M64 26 L67 15 M80 36 L86 26", "#212529", 3)));
  add("mouth", A(
    path("M12 52 Q32 30 50 42 Q68 30 88 52 Q70 82 50 82 Q30 82 12 52Z", "#e03131") + line("M12 52 Q50 64 88 52", "#7a1f1f", 3.5) + elli(38, 44, 9, 3.5, "#fff", 'opacity=".35"')));
  add("ear", A(
    elli(50, 50, 28, 38, SKIN, 'stroke="#e8a07a" stroke-width="3"') + path("M48 24 Q72 30 66 54 Q62 72 50 74", "none", 'stroke="#e8a07a" stroke-width="3"') +
    elli(50, 52, 10, 17, "#f4b183") + elli(60, 76, 8, 6, "#f4b183")));
  add("hand", A(
    rect(30, 48, 42, 40, SKIN, 14) + [32, 44, 56, 68].map((x, i) => rect(x - 1, i === 1 || i === 2 ? 8 : 16, 11, 46, SKIN, 5.5)).join("") +
    elli(24, 66, 8, 15, SKIN, 'transform="rotate(-35 24 66)"') + line("M38 60 L38 70 M50 56 L50 68 M62 60 L62 70", "#e8a07a", 2)));
  add("foot", A(
    path("M26 14 L56 14 L58 58 Q86 62 90 82 L24 82 Q22 40 26 14Z", SKIN) + [58, 68, 77, 85].map((x, i) => circ(x, 66 + i * 3.5, 4.5, "#ffc9a3")).join("")));

  // ---------------- animals ----------------
  add("cat", A(
    path("M16 48 L22 12 L46 30Z", "#f4a259") + path("M84 48 L78 12 L54 30Z", "#f4a259") + path("M24 38 L26 22 L38 31Z", "#ffb3c1") + path("M76 38 L74 22 L62 31Z", "#ffb3c1") +
    circ(50, 56, 34, "#f4a259") + line("M44 24 L44 33 M50 22 L50 32 M56 24 L56 33", "#c77d36", 3) + eyes(52, 13, 5.5) +
    path("M45 62 L55 62 L50 68Z", "#e64980") + line("M50 68 L50 72 M50 72 Q44 77 38 72 M50 72 Q56 77 62 72", "#6c3b1f", 2) +
    line("M12 60 L32 64 M12 70 L32 68 M88 60 L68 64 M88 70 L68 68", "#6c3b1f", 1.8)));
  add("dog", A(
    elli(20, 52, 13, 28, "#8d5524", 'transform="rotate(10 20 52)"') + elli(80, 52, 13, 28, "#8d5524", 'transform="rotate(-10 80 52)"') + circ(50, 52, 30, "#e9b872") +
    elli(50, 68, 18, 14, "#fbe3b8") + eyes(46, 12, 4.5) + elli(50, 62, 7.5, 5.5, "#222") + elli(50, 80, 6, 5, "#ff6b81") + line("M50 67 L50 72 M42 73 Q50 80 58 73", "#222", 2.5)));
  add("bird", A(
    path("M8 52 L28 48 L26 62Z", "#1c7ed6") + elli(46, 58, 28, 22, "#4dabf7") + circ(66, 38, 16, "#4dabf7") + path("M80 36 L97 43 L80 48Z", "#ffa94d") + circ(70, 35, 3.5, "#222") +
    elli(42, 60, 15, 9, "#1c7ed6", 'transform="rotate(-20 42 60)"') + line("M42 80 L42 92 M54 80 L54 92", "#ffa94d", 3)));
  add("fish", A(
    path("M70 50 L94 30 L94 70Z", "#ff922b") + elli(44, 50, 32, 22, "#ffa94d") + path("M30 30 Q44 14 58 30Z", "#ff922b") + circ(26, 46, 4.5, "#222") + circ(27.5, 44.5, 1.5, "#fff") +
    line("M18 56 Q22 60 18 64", "#e8590c", 2.5) + line("M44 38 Q50 50 44 62 M54 38 Q60 50 54 62", "#e8590c", 2)));
  add("rabbit", A(
    elli(36, 24, 9, 24, "#f1f3f5", 'stroke="#ced4da" stroke-width="1.5"') + elli(64, 24, 9, 24, "#f1f3f5", 'stroke="#ced4da" stroke-width="1.5"') + elli(36, 26, 4.5, 17, "#ffc9de") + elli(64, 26, 4.5, 17, "#ffc9de") +
    circ(50, 62, 29, "#f1f3f5", 'stroke="#ced4da" stroke-width="1.5"') + eyes(58, 11, 4) + circ(50, 67, 3.5, "#f783ac") + line("M50 70 L50 74 M44 76 Q50 80 56 76", "#868e96", 2) + rect(46, 76, 4, 6, "#fff", 1, 'stroke="#ced4da"') + rect(51, 76, 4, 6, "#fff", 1, 'stroke="#ced4da"')));
  add("duck", A(
    elli(46, 66, 32, 22, "#ffd43b") + circ(68, 36, 17, "#ffd43b") + elli(88, 40, 10, 5, "#ff922b") + circ(72, 32, 3.5, "#222") + elli(40, 68, 17, 11, "#fcc419", 'transform="rotate(-15 40 68)"') +
    path("M6 62 L20 58 L18 70Z", "#ffd43b") + line("M6 90 Q16 84 26 90 T46 90 T66 90 T86 90", "#74c0fc", 3)));
  add("cow", A(
    path("M22 28 L16 14 L32 24Z", "#f1e4c3") + path("M78 28 L84 14 L68 24Z", "#f1e4c3") + elli(14, 42, 11, 6, "#f1f3f5", 'transform="rotate(-20 14 42)"') + elli(86, 42, 11, 6, "#f1f3f5", 'transform="rotate(20 86 42)"') +
    circ(50, 50, 31, "#fff", 'stroke="#ced4da" stroke-width="1.5"') + elli(34, 36, 9, 7, "#343a40") + elli(70, 62, 8, 6, "#343a40") + eyes(46, 13, 4) + elli(50, 72, 20, 14, "#ffc9de") + circ(43, 72, 3, "#c2255c") + circ(57, 72, 3, "#c2255c")));
  add("pig", A(
    path("M20 40 L16 12 L42 28Z", "#f783ac") + path("M80 40 L84 12 L58 28Z", "#f783ac") + circ(50, 54, 34, "#faa2c1") + eyes(46, 14, 4.5) + elli(50, 66, 16, 12, "#f06595") + circ(44, 66, 3.5, "#a61e4d") + circ(56, 66, 3.5, "#a61e4d")));
  add("horse", A(
    path("M28 30 L22 8 L42 24Z", "#8d5524") + path("M72 30 L78 8 L58 24Z", "#8d5524") + path("M34 14 Q50 0 66 14 L62 40 Q50 30 38 40Z", "#3b2a1a") + elli(50, 52, 23, 38, "#a66a2f") +
    path("M44 22 Q50 18 56 22 L54 64 L46 64Z", "#fff", 'opacity=".85"') + eyes(44, 14, 4) + elli(50, 82, 17, 13, "#d9a066") + circ(43, 82, 3, "#5c3a12") + circ(57, 82, 3, "#5c3a12")));
  add("sheep", A(
    [[30, 40, 16], [50, 30, 17], [70, 40, 16], [24, 60, 14], [76, 60, 14], [50, 56, 24]].map(([x, y, r]) => circ(x, y, r, "#f8f9fa", 'stroke="#dee2e6" stroke-width="1.5"')).join("") +
    elli(50, 64, 15, 19, "#495057") + elli(34, 56, 7, 4, "#495057", 'transform="rotate(30 34 56)"') + elli(66, 56, 7, 4, "#495057", 'transform="rotate(-30 66 56)"') +
    circ(44, 60, 4, "#fff") + circ(56, 60, 4, "#fff") + circ(44, 60, 2, "#111") + circ(56, 60, 2, "#111") + elli(50, 74, 4, 3, "#f783ac")));
  add("hen", A(
    circ(46, 18, 7, "#e03131") + circ(56, 14, 7, "#e03131") + circ(36, 16, 6, "#e03131") + circ(50, 56, 32, "#fff", 'stroke="#ced4da" stroke-width="1.5"') + path("M74 44 L94 50 L74 56Z", "#ffa94d") +
    elli(72, 62, 5, 9, "#e03131") + circ(62, 42, 3.5, "#222") + elli(34, 62, 16, 12, "#f1f3f5", 'transform="rotate(-20 34 62)"') + line("M44 88 L44 98 M58 88 L58 98", "#ffa94d", 3)));
  add("mouse", A(
    circ(22, 32, 17, "#adb5bd") + circ(78, 32, 17, "#adb5bd") + circ(22, 32, 10, "#ffc9de") + circ(78, 32, 10, "#ffc9de") + elli(50, 58, 28, 26, "#adb5bd") + eyes(52, 12, 4) +
    circ(50, 64, 4.5, "#f783ac") + line("M14 62 L34 64 M14 72 L34 68 M86 62 L66 64 M86 72 L66 68", "#6c757d", 1.8) + rect(46, 70, 3.5, 6, "#fff", 1) + rect(50.5, 70, 3.5, 6, "#fff", 1)));
  add("frog", A(
    elli(50, 64, 40, 28, "#51cf66") + circ(28, 36, 14, "#51cf66") + circ(72, 36, 14, "#51cf66") + circ(28, 36, 9, "#fff") + circ(72, 36, 9, "#fff") + circ(29, 37, 4.5, "#111") + circ(71, 37, 4.5, "#111") +
    line("M24 66 Q50 88 76 66", "#2b8a3e", 3.5) + circ(44, 56, 1.8, "#2b8a3e") + circ(56, 56, 1.8, "#2b8a3e")));
  add("lion", A(
    circ(50, 52, 43, "#e67700") + circ(24, 24, 10, "#e67700") + circ(76, 24, 10, "#e67700") + circ(50, 54, 27, "#ffd43b") + circ(30, 34, 8, "#ffd43b") + circ(70, 34, 8, "#ffd43b") +
    eyes(48, 11, 4) + path("M44 58 L56 58 L50 65Z", "#5c3a12") + line("M50 65 L50 70 M42 71 Q50 78 58 71", "#5c3a12", 2.5)));
  add("elephant", A(
    circ(18, 46, 18, "#ced4da") + circ(82, 46, 18, "#ced4da") + circ(18, 46, 11, "#ffc9de", 'opacity=".6"') + circ(82, 46, 11, "#ffc9de", 'opacity=".6"') + circ(50, 46, 28, "#adb5bd") +
    path("M42 58 Q38 92 54 90 Q62 88 58 80 Q52 84 52 60Z", "#adb5bd") + eyes(40, 12, 3.8) + path("M38 68 L34 80 L42 72Z", "#fff") + path("M62 68 L66 80 L58 72Z", "#fff")));
  add("monkey", A(
    circ(14, 50, 11, "#8d5524") + circ(86, 50, 11, "#8d5524") + circ(14, 50, 6, "#f1c27d") + circ(86, 50, 6, "#f1c27d") + circ(50, 48, 31, "#8d5524") +
    path("M30 46 Q38 38 50 46 Q62 38 70 46 Q74 72 50 78 Q26 72 30 46Z", "#f1c27d") + eyes(50, 10, 4) + elli(50, 62, 4, 3, "#5c3a12") + smile(66, 7)));

  // ---------------- toys ----------------
  add("ball", A(
    circ(50, 50, 38, "#ff6b6b") + path("M13 40 Q50 28 87 40 L87 60 Q50 72 13 60Z", "#fff") + path("M13 50 Q50 40 87 50", "none", 'stroke="#fcc419" stroke-width="5"') +
    elli(34, 30, 11, 6, "#fff", 'opacity=".4" transform="rotate(-35 34 30)"') + circ(50, 50, 38, "none", 'stroke="#c92a2a" stroke-width="2"')));
  add("doll", A(
    circ(22, 52, 10, "#f59f00") + circ(78, 52, 10, "#f59f00") + path("M28 100 L38 70 L62 70 L72 100Z", "#f06595") + circ(50, 46, 23, SKIN) +
    path("M27 44 Q28 20 50 20 Q72 20 73 44 Q60 32 50 34 Q40 32 27 44Z", "#f59f00") + path("M44 22 L38 12 L50 20 L62 12 L56 22Z", "#e03131") + eyes(50, 9, 3.4) + smile(59, 6) + blush(57, 15)));
  add("teddy bear", A(
    circ(24, 26, 13, "#b9804b") + circ(76, 26, 13, "#b9804b") + circ(24, 26, 7, "#e8c9a0") + circ(76, 26, 7, "#e8c9a0") + circ(50, 50, 31, "#b9804b") + elli(50, 62, 15, 12, "#e8c9a0") +
    eyes(44, 12, 4) + elli(50, 58, 5, 3.5, "#3b2a1a") + line("M50 61 L50 66 M44 68 Q50 72 56 68", "#3b2a1a", 2) + path("M38 86 L50 92 L38 98Z", "#e03131") + path("M62 86 L50 92 L62 98Z", "#e03131") + circ(50, 92, 4, "#c92a2a")));

  add("kite", A(
    path("M50 6 L84 42 L50 82 L16 42Z", "#fa5252") + path("M50 6 L84 42 L50 42Z", "#ffd43b") + path("M16 42 L50 82 L50 42Z", "#ffd43b") + line("M50 6 L50 82 M16 42 L84 42", "#fff", 2.5) +
    line("M50 82 Q36 88 46 94 Q56 98 48 100", "#495057", 2) + path("M40 90 L48 86 L48 94Z", "#339af0") + path("M58 94 L50 92 L52 99Z", "#51cf66")));

  // ---------------- school ----------------
  add("book", A(
    rect(16, 12, 68, 78, "#1c7ed6", 6) + rect(16, 12, 10, 78, "#1864ab", 4) + rect(36, 24, 36, 26, "#fff", 3) + line("M42 33 L66 33 M42 41 L60 41", "#74c0fc", 3) + rect(30, 86, 50, 4, "#e9ecef", 2)));
  add("pen", A(`<g transform="rotate(40 50 50)">${rect(42, 6, 16, 70, "#339af0", 6)}${rect(42, 6, 16, 18, "#1864ab", 6)}${path("M42 76 L58 76 L50 94Z", "#343a40")}${line("M62 12 L62 36", "#ced4da", 3)}</g>`));
  add("pencil", A(`<g transform="rotate(-40 50 50)">${rect(42, 6, 16, 10, "#f783ac", 4)}${rect(42, 15, 16, 7, "#adb5bd")}${rect(42, 22, 16, 48, "#ffd43b")}${line("M50 22 L50 70", "#fab005", 2)}${path("M42 70 L58 70 L50 92Z", "#f1c27d")}${path("M47 83 L53 83 L50 92Z", "#343a40")}</g>`));
  add("ruler", A(`<g transform="rotate(-35 50 50)">${rect(8, 36, 84, 28, "#ffe066", 4, 'stroke="#f59f00" stroke-width="2"')}${[16, 26, 36, 46, 56, 66, 76, 86].map((x, i) => line(`M${x} 36 L${x} ${i % 2 ? 48 : 54}`, "#8d6e00", 2)).join("")}</g>`));
  add("crayon", A(`<g transform="rotate(35 50 50)">${rect(40, 22, 20, 56, "#51cf66", 3)}${rect(40, 36, 20, 24, "#f8f9fa", 0)}${line("M44 46 L56 46 M44 52 L56 52", "#2f9e44", 2.5)}${path("M40 22 L60 22 L50 6Z", "#51cf66")}</g>`));
  add("paper", A(path("M22 8 L66 8 L82 24 L82 92 L22 92Z", "#fff", 'stroke="#adb5bd" stroke-width="2.5"') + path("M66 8 L66 24 L82 24Z", "#dee2e6") + line("M32 40 L72 40 M32 52 L72 52 M32 64 L72 64 M32 76 L56 76", "#74c0fc", 3)));

  // ---------------- food ----------------
  add("milk", A(
    path("M28 34 L72 34 L72 92 L28 92Z", "#fff", 'stroke="#ced4da" stroke-width="2.5"') + path("M28 34 L50 12 L72 34Z", "#e9ecef", 'stroke="#ced4da" stroke-width="2.5"') + rect(28, 50, 44, 24, "#4dabf7") +
    circ(42, 62, 6, "#fff") + circ(58, 60, 4, "#fff") + circ(52, 68, 3, "#fff")));
  add("bread", A(
    path("M12 62 Q8 30 34 28 Q50 20 66 28 Q92 30 88 62 L88 78 Q88 88 78 88 L22 88 Q12 88 12 78Z", "#e0a458") + line("M32 36 L40 52 M50 32 L58 50 M68 36 L74 52", "#b8741a", 4) + elli(34, 42, 10, 4, "#f7d29a", 'opacity=".6"')));
  add("egg", A(elli(50, 56, 25, 32, "#fff8e1", 'stroke="#e0c9a6" stroke-width="3"') + elli(40, 42, 6, 11, "#fff", 'opacity=".7" transform="rotate(20 40 42)"') + path("M30 82 Q50 96 70 82", "none", 'stroke="#d9a066" stroke-width="3" opacity=".4"')));
  add("cake", A(
    rect(12, 64, 76, 24, "#c68642", 5) + rect(12, 50, 76, 14, "#fff3bf") + path("M12 50 Q22 38 32 50 Q42 38 52 50 Q62 38 72 50 Q82 38 88 50Z", "#f783ac") +
    line("M50 34 L50 24", "#e03131", 3) + circ(50, 40, 6, "#e03131") + elli(50, 18, 3, 6, "#ffd43b")));
  add("ice cream", A(
    path("M30 50 L70 50 L50 94Z", "#e0a458") + line("M38 56 L56 80 M62 56 L44 80 M32 62 L68 62", "#b8741a", 2) + circ(50, 44, 22, "#f783ac") + circ(50, 26, 18, "#8d5524") +
    circ(50, 9, 6, "#e03131") + elli(42, 34, 5, 3, "#fff", 'opacity=".4"')));
  add("pizza", A(
    path("M50 94 L10 22 Q50 4 90 22Z", "#ffd43b") + path("M10 22 Q50 4 90 22", "none", 'stroke="#e0a458" stroke-width="9" stroke-linecap="round"') + circ(36, 36, 7, "#e03131") + circ(60, 34, 7, "#e03131") +
    circ(48, 58, 7, "#e03131") + circ(46, 42, 2.5, "#2b8a3e") + circ(66, 48, 2.5, "#2b8a3e") + circ(50, 74, 2.5, "#2b8a3e")));
  add("juice", A(
    path("M26 24 L74 24 L67 90 L33 90Z", "#ffa94d", 'stroke="#fd7e14" stroke-width="2"') + path("M29 34 L71 34", "none", 'stroke="#fff" stroke-width="3" opacity=".5"') + circ(28, 24, 11, "#fd7e14") + circ(28, 24, 7, "#ffd8a8") +
    path("M60 8 L56 44", "none", 'stroke="#e03131" stroke-width="4" stroke-linecap="round"')));
  add("cheese", A(
    path("M8 72 L92 72 L92 40Z", "#fcc419") + path("M8 72 L92 72 L92 84 L8 84Z", "#f59f00") + circ(66, 66, 5, "#f59f00") + circ(40, 74, 3.5, "#f59f00") + circ(80, 56, 4, "#f59f00") + circ(24, 78, 3, "#e67700")));
  add("chocolate", A(
    rect(20, 10, 60, 82, "#6f4e37", 6) + rect(20, 10, 60, 20, "#ced4da", 6) + line("M20 52 L80 52 M20 72 L80 72 M40 30 L40 92 M60 30 L60 92", "#8d6a4f", 3) + elli(32, 40, 6, 4, "#8d6a4f", 'opacity=".7"')));

  // ---------------- fruit ----------------
  add("apple", A(
    circ(37, 58, 28, "#e03131") + circ(63, 58, 28, "#e03131") + elli(50, 40, 12, 6, "#c92a2a") + line("M50 38 Q50 22 60 14", "#6d4c1f", 4) + path("M54 24 Q70 10 82 24 Q66 32 54 24Z", "#51cf66") + elli(32, 56, 6, 11, "#fff", 'opacity=".3"')));
  add("banana", A(
    path("M14 28 Q26 90 84 72 Q92 68 84 62 Q44 70 30 22 Q22 18 14 28Z", "#ffd43b", 'stroke="#f59f00" stroke-width="2"') + path("M12 26 L20 18 L24 28Z", "#6d4c1f") + circ(86, 66, 4, "#6d4c1f")));
  add("orange", A(
    circ(50, 54, 36, "#fd7e14") + elli(36, 40, 10, 6, "#fff", 'opacity=".35" transform="rotate(-30 36 40)"') + path("M50 20 Q62 6 76 16 Q64 28 50 20Z", "#51cf66") + circ(50, 22, 3, "#2b8a3e") +
    circ(40, 62, 1.6, "#e8590c") + circ(58, 70, 1.6, "#e8590c") + circ(66, 52, 1.6, "#e8590c") + circ(48, 50, 1.6, "#e8590c")));
  add("strawberry", A(
    path("M50 92 Q14 62 16 36 Q20 22 50 28 Q80 22 84 36 Q86 62 50 92Z", "#e03131") + path("M30 28 L40 18 L50 26 L60 18 L70 28 L50 34Z", "#51cf66") +
    [[36, 44], [52, 42], [66, 46], [42, 58], [58, 58], [50, 72], [34, 62], [68, 62]].map(([x, y]) => elli(x, y, 2, 3, "#ffe066")).join("")));
  add("grapes", A(
    path("M50 18 Q50 8 60 6", "none", 'stroke="#6d4c1f" stroke-width="4" stroke-linecap="round"') + path("M52 14 Q68 4 80 16 Q64 24 52 14Z", "#51cf66") +
    [[34, 32], [50, 30], [66, 32], [26, 48], [42, 48], [58, 48], [74, 48], [34, 64], [50, 64], [66, 64], [42, 80], [58, 80], [50, 92]].map(([x, y]) => circ(x, y, 10, "#7950f2")).join("") +
    circ(31, 28, 3, "#fff", 'opacity=".5"') + circ(47, 44, 3, "#fff", 'opacity=".5"')));

  // ---------------- home ----------------
  add("house", A(
    rect(70, 16, 10, 22, "#c92a2a") + rect(18, 46, 64, 44, "#ffd8a8") + path("M8 50 L50 12 L92 50Z", "#e03131") + rect(44, 62, 16, 28, "#8d5524", 2) + circ(56, 76, 1.8, "#ffd43b") +
    rect(26, 58, 14, 14, "#74c0fc", 2) + line("M33 58 L33 72 M26 65 L40 65", "#fff", 2) + rect(64, 58, 12, 14, "#74c0fc", 2)));
  add("bed", A(
    rect(8, 30, 8, 58, "#8d5524", 3) + rect(84, 52, 8, 36, "#8d5524", 3) + rect(12, 62, 80, 12, "#a66a2f", 3) + rect(14, 48, 72, 16, "#fff", 4) + rect(38, 48, 48, 16, "#4dabf7", 4) +
    elli(26, 48, 13, 7, "#ffe066") + line("M44 54 L80 54", "#1c7ed6", 2)));
  add("door", A(
    rect(24, 6, 52, 88, "#8d5524", 4) + rect(32, 14, 16, 30, "#a66a2f", 2) + rect(52, 14, 16, 30, "#a66a2f", 2) + rect(32, 50, 16, 36, "#a66a2f", 2) + rect(52, 50, 16, 36, "#a66a2f", 2) + circ(66, 52, 4, "#ffd43b")));
  add("table", A(
    rect(8, 36, 84, 12, "#c68642", 4) + rect(16, 48, 9, 42, "#a66a2f", 2) + rect(75, 48, 9, 42, "#a66a2f", 2) + rect(28, 48, 44, 5, "#a66a2f", 2)));
  add("chair", A(
    rect(30, 8, 8, 52, "#a66a2f", 3) + rect(30, 8, 36, 8, "#a66a2f", 3) + rect(30, 24, 36, 6, "#a66a2f", 3) + rect(24, 52, 52, 10, "#c68642", 4) + rect(26, 62, 8, 30, "#a66a2f", 2) + rect(66, 62, 8, 30, "#a66a2f", 2)));
  add("window", A(
    rect(12, 12, 76, 76, "#8d5524", 5) + rect(20, 20, 60, 60, "#74c0fc", 3) + line("M50 20 L50 80 M20 50 L80 50", "#8d5524", 5) + path("M26 30 L38 30 L26 42Z", "#fff", 'opacity=".45"')));

  // ---------------- clothes ----------------
  add("hat", A(
    elli(50, 66, 44, 13, "#e0a458") + path("M28 66 Q28 28 50 28 Q72 28 72 66Z", "#e0a458") + rect(28, 52, 44, 9, "#e03131") + elli(40, 40, 6, 9, "#f7d29a", 'opacity=".6"')));
  const shoe = '<path d="M5 45L9 16Q18 23 30 16L42 9Q47 6 52 16Q57 29 81 32Q97 34 95 48L90 52H51L34 48L31 52H5Z" fill="#965932" stroke="#38251f" stroke-width="3"/><path d="M6 45H94L90 52H50L34 48L30 52H6Z" fill="#38251f"/><path d="M38 19L50 15M43 25L54 21M49 31L59 27" stroke="#fbe7b4" stroke-width="3"/>';
  add("shoes", A('<g transform="translate(9 1) scale(.9)">' + shoe + '</g><g transform="translate(0 39)">' + shoe + '</g>'));
  add("socks", A(
    path("M34 8 L62 8 L62 54 Q88 58 88 76 Q88 90 70 90 Q50 90 44 70 L34 54Z", "#ff8787") + rect(34, 14, 28, 8, "#fff") + rect(34, 28, 28, 8, "#fff") + path("M44 70 Q50 90 70 90 Q88 90 88 76 Q86 66 74 60 Q62 80 44 70Z", "#e03131")));
  add("t-shirt", A(
    path("M30 12 L8 28 L20 46 L32 40 L32 90 L68 90 L68 40 L80 46 L92 28 L70 12 Q50 26 30 12Z", "#4dabf7") + path("M36 12 Q50 24 64 12", "none", 'stroke="#1c7ed6" stroke-width="3"') + circ(50, 62, 8, "#ffd43b")));
  add("dress", A(
    path("M38 8 L46 8 L50 22 L54 8 L62 8 L60 38 L86 92 L14 92 L40 38Z", "#f06595") + rect(40, 36, 20, 6, "#c2255c") + circ(30, 76, 3, "#fff", 'opacity=".7"') + circ(50, 82, 3, "#fff", 'opacity=".7"') + circ(70, 74, 3, "#fff", 'opacity=".7"')));
  add("cap", A(
    path("M16 62 Q16 24 54 24 Q88 26 88 62Z", "#e03131") + path("M60 58 L98 58 Q100 72 64 70Z", "#c92a2a") + circ(54, 24, 4.5, "#fff") + line("M54 26 L54 60", "#c92a2a", 2)));
  add("trousers", A(
    path("M26 8 L74 8 L80 94 L56 94 L50 46 L44 94 L20 94Z", "#1c7ed6") + rect(26, 8, 48, 9, "#343a40", 2) + rect(46, 8, 8, 9, "#ffd43b", 1) + line("M50 18 L50 46 M32 20 L28 80 M68 20 L72 80", "#74c0fc", 1.8)));

  // ---------------- weather ----------------
  const cloudPath = "M26 66 Q6 66 8 50 Q10 36 28 38 Q32 20 52 22 Q70 22 72 38 Q92 38 90 54 Q88 66 74 66Z";
  add("sun", A([0, 45, 90, 135, 180, 225, 270, 315].map((deg) => `<path d="M50 8 L50 20" stroke="#fcc419" stroke-width="6" stroke-linecap="round" transform="rotate(${deg} 50 50)"/>`).join("") + circ(50, 50, 24, "#ffd43b") + circ(42, 42, 6, "#fff", 'opacity=".4"')));
  add("cloud", A(path(cloudPath, "#dbe4ff", 'stroke="#91a7ff" stroke-width="3" transform="translate(0 10)"')));
  add("rain", A(
    path(cloudPath, "#adb5bd", 'transform="translate(0 -6)"') + line("M26 74 L20 90 M44 74 L38 90 M62 74 L56 90 M80 74 L74 90", "#339af0", 5)));
  add("snow", A(
    path(cloudPath, "#ced4da", 'transform="translate(0 -8)"') + [[26, 82], [50, 88], [74, 82]].map(([x, y]) => line(`M${x - 7} ${y} L${x + 7} ${y} M${x} ${y - 7} L${x} ${y + 7} M${x - 5} ${y - 5} L${x + 5} ${y + 5} M${x + 5} ${y - 5} L${x - 5} ${y + 5}`, "#74c0fc", 2.5)).join("")));

  // ---------------- phrases ----------------
  add("yes", A(circ(50, 50, 40, "#40c057") + line("M28 52 L44 68 L74 34", "#fff", 10)));
  add("no", A(circ(50, 50, 40, "#fa5252") + line("M32 32 L68 68 M68 32 L32 68", "#fff", 10)));
  add("thank you", A(
    path("M50 82 Q10 54 20 32 Q30 16 50 34 Q70 16 80 32 Q90 54 50 82Z", "#f03e3e") + elli(34, 36, 7, 4, "#fff", 'opacity=".4" transform="rotate(-30 34 36)"') +
    path("M82 14 L84 20 L90 22 L84 24 L82 30 L80 24 L74 22 L80 20Z", "#ffd43b") + path("M16 70 L18 75 L23 77 L18 79 L16 84 L14 79 L9 77 L14 75Z", "#ffd43b")));

  // ---------------- transport & nature ----------------
  add("car", A(
    path("M8 62 L8 52 Q8 46 16 44 L30 42 L40 28 Q42 26 46 26 L66 26 Q70 26 72 30 L80 42 L90 46 Q94 48 94 54 L94 62Z", "#fa5252") + path("M36 42 L44 31 L60 31 L60 42Z", "#a5d8ff") + path("M64 42 L64 31 L68 31 L76 42Z", "#a5d8ff") +
    circ(28, 66, 11, "#343a40") + circ(72, 66, 11, "#343a40") + circ(28, 66, 5, "#ced4da") + circ(72, 66, 5, "#ced4da")));
  add("bus", A(
    rect(8, 22, 84, 52, "#fcc419", 8) + rect(14, 30, 16, 16, "#a5d8ff", 2) + rect(34, 30, 16, 16, "#a5d8ff", 2) + rect(54, 30, 16, 16, "#a5d8ff", 2) + rect(74, 30, 12, 26, "#a5d8ff", 2) +
    rect(8, 56, 84, 6, "#e03131") + circ(26, 76, 10, "#343a40") + circ(74, 76, 10, "#343a40") + circ(26, 76, 4.5, "#ced4da") + circ(74, 76, 4.5, "#ced4da")));
  add("tree", A(
    rect(43, 56, 14, 38, "#8d5524", 3) + circ(50, 34, 28, "#2f9e44") + circ(30, 48, 18, "#40c057") + circ(70, 48, 18, "#40c057") + circ(42, 28, 6, "#69db7c", 'opacity=".7"') + circ(62, 38, 4, "#e03131") + circ(36, 46, 4, "#e03131")));
  add("flower", A(
    line("M50 52 L50 94", "#2f9e44", 5) + path("M50 80 Q70 66 82 78 Q66 90 50 80Z", "#51cf66") + [0, 72, 144, 216, 288].map((deg) => elli(50, 28, 11, 17, "#f783ac", `transform="rotate(${deg} 50 44)"`)).join("") + circ(50, 44, 11, "#ffd43b")));

  // ---------------- batch 2: classes 2-3 ----------------
  add("tiger", A(
    circ(22, 28, 11, "#f08c00") + circ(78, 28, 11, "#f08c00") + circ(22, 28, 5, "#fff") + circ(78, 28, 5, "#fff") + circ(50, 54, 34, "#f08c00") +
    line("M50 22 L50 34 M42 24 L44 34 M58 24 L56 34 M18 46 L32 50 M16 58 L32 58 M82 46 L68 50 M84 58 L68 58", "#212529", 4) + elli(50, 70, 18, 13, "#fff3e0") +
    eyes(50, 13, 4.5) + path("M44 62 L56 62 L50 68Z", "#212529") + line("M50 68 L50 73 M43 75 Q50 80 57 75", "#212529", 2.5)));
  add("bear", A(
    circ(22, 26, 12, "#7b4a21") + circ(78, 26, 12, "#7b4a21") + circ(22, 26, 6, "#b9804b") + circ(78, 26, 6, "#b9804b") + circ(50, 52, 33, "#7b4a21") + elli(50, 64, 17, 14, "#d9a066") +
    eyes(44, 13, 4) + elli(50, 58, 6, 4.5, "#212529") + line("M50 62 L50 68 M42 70 Q50 76 58 70", "#212529", 2.5)));
  add("giraffe", A(
    line("M40 18 L40 8 M60 18 L60 8", "#8d5524", 3) + circ(40, 8, 4, "#8d5524") + circ(60, 8, 4, "#8d5524") + elli(26, 30, 11, 6, "#ffd43b", 'transform="rotate(-25 26 30)"') + elli(74, 30, 11, 6, "#ffd43b", 'transform="rotate(25 74 30)"') +
    elli(50, 48, 24, 34, "#ffd43b") + elli(50, 78, 20, 14, "#ffe8a3") + circ(36, 36, 5, "#c68642") + circ(62, 30, 4, "#c68642") + circ(58, 52, 5, "#c68642") + eyes(46, 13, 4) + circ(43, 78, 3, "#8d5524") + circ(57, 78, 3, "#8d5524")));
  add("zebra", A(
    path("M28 30 L24 8 L44 24Z", "#212529") + path("M72 30 L76 8 L56 24Z", "#212529") + path("M40 8 Q50 0 60 8 L58 30 Q50 22 42 30Z", "#212529") + elli(50, 54, 25, 38, "#fff", 'stroke="#ced4da" stroke-width="1.5"') +
    line("M30 36 L40 40 M28 50 L40 52 M28 64 L40 62 M70 36 L60 40 M72 50 L60 52 M72 64 L60 62", "#212529", 4.5) + eyes(46, 13, 4) + elli(50, 82, 17, 12, "#495057") + circ(43, 82, 3, "#212529") + circ(57, 82, 3, "#212529")));
  add("snake", A(
    line("M16 84 Q8 62 32 60 Q62 58 50 40 Q42 24 68 22", "#51cf66", 14) + line("M16 84 Q8 62 32 60 Q62 58 50 40 Q42 24 68 22", "#2f9e44", 3) + circ(74, 22, 12, "#51cf66") + circ(78, 18, 3.5, "#222") +
    line("M84 24 L94 24 M94 24 L98 20 M94 24 L98 28", "#e03131", 2.5)));
  add("spider", A(
    line("M40 44 L18 28 L10 40 M38 50 L12 52 M38 56 L14 72 L8 84 M42 62 L30 88 M60 44 L82 28 L90 40 M62 50 L88 52 M62 56 L86 72 L92 84 M58 62 L70 88", "#212529", 3.5) +
    elli(50, 60, 16, 20, "#343a40") + circ(50, 38, 12, "#343a40") + circ(45, 36, 3.5, "#fff") + circ(55, 36, 3.5, "#fff") + circ(45, 36, 1.5, "#111") + circ(55, 36, 1.5, "#111") + circ(50, 58, 5, "#e03131", 'opacity=".8"')));
  add("butterfly", A(
    path("M50 46 Q18 8 14 34 Q12 54 50 52Z", "#f06595") + path("M50 46 Q82 8 86 34 Q88 54 50 52Z", "#f06595") + path("M50 54 Q22 60 26 82 Q40 90 50 62Z", "#ffa94d") + path("M50 54 Q78 60 74 82 Q60 90 50 62Z", "#ffa94d") +
    circ(28, 34, 6, "#fff", 'opacity=".7"') + circ(72, 34, 6, "#fff", 'opacity=".7"') + rect(47, 30, 6, 48, "#495057", 3) + line("M48 30 Q42 16 36 14 M52 30 Q58 16 64 14", "#495057", 2.5)));
  add("wolf", A(
    path("M18 48 L20 10 L44 28Z", "#868e96") + path("M82 48 L80 10 L56 28Z", "#868e96") + circ(50, 54, 33, "#868e96") + path("M30 62 Q50 40 70 62 Q64 90 50 92 Q36 90 30 62Z", "#e9ecef") + eyes(48, 13, 4.2) +
    path("M44 66 L56 66 L50 74Z", "#212529") + line("M50 74 L50 80 M42 82 Q50 86 58 82", "#212529", 2.5)));
  add("fox", A(
    path("M14 50 L22 8 L46 30Z", "#f76707") + path("M86 50 L78 8 L54 30Z", "#f76707") + path("M22 8 L28 22 L18 22Z", "#212529") + path("M78 8 L72 22 L82 22Z", "#212529") +
    path("M14 52 Q50 34 86 52 Q70 90 50 92 Q30 90 14 52Z", "#f76707") + path("M24 60 Q50 42 76 60 Q64 90 50 92 Q36 90 24 60Z", "#fff") + eyes(52, 14, 4) + circ(50, 76, 5.5, "#212529")));
  add("crocodile", A(
    path("M6 60 L6 46 Q6 40 14 40 L60 40 Q92 40 94 62 L94 70 L6 70Z", "#40c057") + path("M6 70 L94 70 L94 76 Q50 84 6 76Z", "#b2f2bb") + circ(64, 38, 9, "#40c057") + circ(64, 38, 5, "#fff") + circ(65, 38, 2.5, "#111") +
    path("M12 70 L18 62 L24 70 L30 62 L36 70 L42 62 L48 70 L54 62 L60 70 L66 62 L72 70Z", "#fff") + circ(16, 48, 2, "#2b8a3e") + circ(26, 48, 2, "#2b8a3e")));
  add("parrot", A(
    path("M46 70 L38 98 L52 90 L60 98 L62 70Z", "#2f9e44") + elli(46, 56, 24, 30, "#fa5252") + circ(52, 28, 17, "#fa5252") + path("M66 24 Q82 22 82 38 Q74 34 66 34Z", "#ffd43b") + circ(55, 25, 4.5, "#fff") + circ(56, 25, 2.2, "#111") +
    elli(40, 58, 12, 20, "#339af0", 'transform="rotate(10 40 58)"') + path("M32 50 Q40 74 46 76 Q34 72 32 50Z", "#ffd43b")));
  add("pear", A(
    path("M50 14 Q64 14 66 34 Q68 46 78 60 Q86 88 50 92 Q14 88 22 60 Q32 46 34 34 Q36 14 50 14Z", "#a9e34b") + line("M50 14 Q50 6 56 4", "#6d4c1f", 4) + path("M54 12 Q68 2 78 12 Q66 20 54 12Z", "#51cf66") + elli(38, 62, 5, 11, "#fff", 'opacity=".35"')));
  add("lemon", A(
    path("M6 50 Q14 40 22 38 Q50 20 78 38 Q86 40 94 50 Q86 60 78 62 Q50 80 22 62 Q14 60 6 50Z", "#ffe066", 'stroke="#fab005" stroke-width="2"') + path("M58 30 Q72 14 86 22 Q76 34 58 30Z", "#51cf66") + elli(36, 46, 9, 4, "#fff", 'opacity=".5"')));
  add("cherry", A(
    line("M30 64 Q38 30 62 12 M70 66 Q66 34 62 12", "#6d4c1f", 3.5) + path("M62 12 Q80 4 92 16 Q76 24 62 12Z", "#51cf66") + circ(30, 72, 17, "#e03131") + circ(70, 74, 17, "#c92a2a") + circ(24, 66, 4.5, "#fff", 'opacity=".4"') + circ(64, 68, 4.5, "#fff", 'opacity=".4"')));
  add("potato", A(
    elli(50, 56, 38, 28, "#c68642", 'transform="rotate(-12 50 56)"') + [[36, 48], [56, 44], [66, 62], [44, 66], [30, 62]].map(([x, y]) => circ(x, y, 2.6, "#8d5524")).join("") + elli(36, 44, 9, 4, "#e0b37a", 'opacity=".6"')));
  add("tomato", A(
    circ(50, 56, 36, "#e03131") + path("M50 24 L42 14 L50 18 L58 12 L58 24 L70 22 L58 30 L64 38 L50 32 L36 38 L42 30 L30 22Z", "#2f9e44") + elli(36, 46, 8, 5, "#fff", 'opacity=".35" transform="rotate(-30 36 46)"')));
  add("carrot", A(
    path("M30 30 Q70 30 80 38 Q40 76 14 88 Q18 56 30 30Z", "#fd7e14") + line("M42 40 L52 46 M34 56 L44 60 M26 68 L34 70", "#e8590c", 2.5) + path("M70 36 Q78 14 90 12 Q84 26 80 38Z", "#51cf66") + path("M74 40 Q94 30 96 40 Q86 46 76 44Z", "#2f9e44")));
  add("watermelon", A(
    path("M8 44 Q50 110 92 44Z", "#2f9e44") + path("M13 44 Q50 100 87 44Z", "#f1f3d9") + path("M17 44 Q50 92 83 44Z", "#fa5252") + [[36, 54], [50, 62], [64, 54], [44, 48], [58, 48]].map(([x, y]) => elli(x, y, 2.4, 4, "#212529")).join("") + rect(6, 40, 88, 6, "#2f9e44", 3)));
  add("onion", A(
    path("M50 10 Q54 22 62 34 Q86 50 80 70 Q72 92 50 92 Q28 92 20 70 Q14 50 38 34 Q46 22 50 10Z", "#f783ac") + path("M50 10 Q40 40 36 90 M50 10 Q60 40 64 90", "none", 'stroke="#c2255c" stroke-width="2" opacity=".5"') + path("M44 92 L38 98 M56 92 L62 98", "none", 'stroke="#868e96" stroke-width="3"')));
  add("cucumber", A(
    `<g transform="rotate(-35 50 50)">${rect(8, 36, 84, 28, "#40c057", 14)}${circ(26, 50, 2, "#2b8a3e")}${circ(46, 44, 2, "#2b8a3e")}${circ(62, 56, 2, "#2b8a3e")}${circ(78, 48, 2, "#2b8a3e")}${rect(14, 40, 40, 5, "#8ce99a", 2.5, 'opacity=".6"')}</g>`));
  add("train", A(
    rect(8, 40, 56, 32, "#339af0", 4) + rect(52, 26, 36, 46, "#1c7ed6", 4) + rect(58, 32, 24, 18, "#a5d8ff", 3) + rect(14, 24, 12, 18, "#495057", 2) + rect(10, 18, 20, 6, "#495057", 3) + rect(8, 58, 80, 6, "#e03131") +
    circ(22, 76, 9, "#343a40") + circ(44, 76, 9, "#343a40") + circ(72, 76, 9, "#343a40") + line("M4 88 L96 88", "#868e96", 3)));
  add("plane", A(
    `<g transform="rotate(-20 50 50)">${elli(50, 50, 42, 11, "#f1f3f5", 'stroke="#ced4da" stroke-width="2"')}${path("M44 48 L22 18 L34 18 L60 46Z", "#339af0")}${path("M44 52 L22 82 L34 82 L60 54Z", "#339af0")}${path("M12 46 L6 32 L18 32 L24 46Z", "#339af0")}${elli(74, 49, 5, 3, "#a5d8ff")}${circ(60, 50, 2, "#a5d8ff")}${circ(52, 50, 2, "#a5d8ff")}${circ(44, 50, 2, "#a5d8ff")}</g>`));
  add("bike", A(
    circ(24, 66, 18, "none", 'stroke="#343a40" stroke-width="5"') + circ(76, 66, 18, "none", 'stroke="#343a40" stroke-width="5"') + line("M24 66 L42 38 L66 38 L76 66 M42 38 L50 66 L24 66 M50 66 L66 38 M40 32 L50 32 M64 30 L70 32 L66 38", "#fa5252", 4) + circ(50, 66, 4, "#343a40")));
  add("boat", A(
    path("M10 68 L90 68 L78 86 L22 86Z", "#8d5524") + rect(48, 14, 4, 54, "#495057") + path("M52 16 L86 62 L52 62Z", "#fff", 'stroke="#ced4da" stroke-width="2"') + path("M48 24 L20 62 L48 62Z", "#ff8787") + line("M2 92 Q14 86 26 92 T50 92 T74 92 T98 92", "#74c0fc", 3)));
  add("ship", A(
    path("M6 62 L94 62 L80 84 L20 84Z", "#e03131") + rect(24, 40, 52, 22, "#f1f3f5", 3) + rect(40, 24, 20, 16, "#339af0", 3) + rect(64, 16, 10, 24, "#ffd43b", 2) + [30, 42, 54, 66].map((x) => circ(x, 51, 4, "#74c0fc")).join("") + line("M2 92 Q14 86 26 92 T50 92 T74 92 T98 92", "#74c0fc", 3)));
  add("moon", A(
    path("M62 10 Q18 16 18 56 Q20 88 62 92 Q38 76 38 50 Q38 24 62 10Z", "#ffd43b") + path("M74 20 L77 28 L86 29 L79 35 L81 44 L74 39 L66 44 L68 35 L61 29 L70 28Z", "#ffe066") + circ(82, 70, 3, "#ffe066") + circ(70, 84, 2.4, "#ffe066")));
  add("star", A(path("M50 8 L61 36 L92 38 L68 58 L76 88 L50 72 L24 88 L32 58 L8 38 L39 36Z", "#ffd43b", 'stroke="#fab005" stroke-width="3" stroke-linejoin="round"') + elli(42, 36, 5, 3, "#fff", 'opacity=".5"')));
  add("sea", A(
    rect(0, 20, 100, 80, "#a5d8ff", 0) + circ(78, 20, 12, "#ffd43b") + path("M0 46 Q12 36 25 46 T50 46 T75 46 T100 46 L100 100 L0 100Z", "#4dabf7") + path("M0 66 Q12 56 25 66 T50 66 T75 66 T100 66 L100 100 L0 100Z", "#339af0") + path("M0 86 Q12 76 25 86 T50 86 T75 86 T100 86 L100 100 L0 100Z", "#1c7ed6")));
  add("grass", A(
    [[16, 12], [28, 0], [40, 14], [50, 4], [62, 14], [72, 0], [84, 12]].map(([x, h]) => path(`M${x - 6} 92 Q${x} ${40 + h} ${x + 2} ${30 + h} Q${x + 6} ${50 + h} ${x + 6} 92Z`, "#51cf66")).join("") + rect(6, 88, 88, 8, "#8d5524", 3)));
  add("sofa", A(
    rect(10, 34, 80, 30, "#845ef7", 10) + rect(4, 48, 20, 32, "#7048e8", 8) + rect(76, 48, 20, 32, "#7048e8", 8) + rect(22, 54, 56, 24, "#9775fa", 6) + line("M50 54 L50 78", "#7048e8", 2) + rect(14, 80, 6, 10, "#495057") + rect(80, 80, 6, 10, "#495057")));
  add("lamp", A(
    path("M30 16 L70 16 L82 54 L18 54Z", "#ffd43b", 'stroke="#fab005" stroke-width="2"') + rect(47, 54, 6, 28, "#868e96", 2) + elli(50, 88, 20, 6, "#495057") + path("M26 56 L74 56 L90 70 L10 70Z", "#ffe066", 'opacity=".35"')));
  add("guitar", A(
    `<g transform="rotate(35 50 50)">${rect(46, 2, 8, 46, "#6d4c1f", 2)}${rect(43, 0, 14, 10, "#343a40", 2)}${elli(50, 66, 22, 18, "#e8590c")}${elli(50, 80, 26, 17, "#e8590c")}${circ(50, 72, 7, "#3b2a1a")}${line("M48 8 L48 76 M52 8 L52 76", "#fff", 1)}${rect(40, 88, 20, 4, "#6d4c1f", 2)}</g>`));
  add("piano", A(
    rect(6, 26, 88, 52, "#212529", 5) + [0, 1, 2, 3, 4, 5].map((i) => rect(10 + i * 14, 32, 12, 42, "#fff", 2)).join("") + [0, 1, 3, 4].map((i) => rect(20 + i * 14, 32, 8, 24, "#212529", 1.5)).join("")));
  add("drums", A(
    path("M22 50 Q22 40 50 40 Q78 40 78 50 L78 76 Q78 88 50 88 Q22 88 22 76Z", "#e03131") + elli(50, 50, 28, 8, "#f1f3f5") + path("M22 62 L38 86 M78 62 L62 86 M50 58 L50 88", "none", 'stroke="#fff" stroke-width="2" opacity=".6"') + line("M20 8 L50 44 M80 8 L52 44", "#c68642", 5) + circ(20, 8, 5, "#c68642") + circ(80, 8, 5, "#c68642")));
  add("computer", A(
    rect(12, 12, 76, 52, "#343a40", 6) + rect(18, 18, 64, 40, "#74c0fc", 3) + rect(42, 64, 16, 12, "#868e96") + rect(28, 76, 44, 6, "#868e96", 3) + path("M24 50 L40 34 L52 46 L62 36 L76 50Z", "#fff", 'opacity=".5"')));
  add("tv", A(
    line("M36 6 L50 24 L64 6", "#495057", 3) + rect(8, 24, 84, 56, "#495057", 8) + rect(14, 30, 58, 44, "#74c0fc", 4) + circ(82, 40, 4, "#fa5252") + circ(82, 54, 4, "#ffd43b") + circ(82, 68, 4, "#51cf66") + path("M20 66 L34 48 L44 58 L54 46 L66 66Z", "#fff", 'opacity=".5"')));
  add("sandwich", A(
    path("M10 44 Q10 20 50 20 Q90 20 90 44Z", "#e0a458") + rect(8, 44, 84, 8, "#51cf66", 4) + rect(10, 52, 80, 8, "#e03131", 3) + rect(8, 60, 84, 8, "#ffd43b", 3) + rect(10, 68, 80, 8, "#f783ac", 3) + path("M10 76 L90 76 L88 84 Q50 92 12 84Z", "#e0a458")));
  add("soup", A(
    path("M10 52 L90 52 Q88 88 50 88 Q12 88 10 52Z", "#4dabf7") + elli(50, 52, 40, 9, "#ff922b") + circ(36, 52, 4, "#51cf66") + circ(56, 54, 4, "#ffd43b") + circ(66, 50, 3, "#e03131") + line("M34 36 Q28 28 36 20 M50 38 Q44 28 52 18 M66 36 Q60 28 68 20", "#ced4da", 3.5)));
  add("chicken", A(
    `<g transform="rotate(-35 50 50)">${rect(44, 56, 12, 36, "#f1f3f5", 4)}${circ(40, 94, 6, "#f1f3f5")}${circ(60, 94, 6, "#f1f3f5")}${elli(50, 36, 24, 30, "#e8590c")}${elli(42, 28, 8, 12, "#f59f00", 'opacity=".7"')}</g>`));
  add("tea", A(
    path("M18 38 L72 38 Q72 80 45 80 Q18 80 18 38Z", "#fff", 'stroke="#ced4da" stroke-width="3"') + elli(45, 38, 27, 6, "#e8590c") + path("M72 46 Q92 46 88 62 Q84 72 70 70", "none", 'stroke="#ced4da" stroke-width="5"') + elli(45, 86, 34, 6, "#e9ecef") +
    line("M34 24 Q28 16 36 8 M48 24 Q42 16 50 8 M60 24 Q54 16 62 8", "#ced4da", 3.5)));
  add("doctor", A(
    path("M14 100 Q50 68 86 100Z", "#fff", 'stroke="#ced4da" stroke-width="2"') + path("M42 78 L50 100 L58 78Z", "#4dabf7") + circ(50, 50, 24, SKIN) + path("M26 46 Q28 22 50 22 Q72 22 74 46 Q60 34 50 34 Q40 34 26 46Z", "#3b2a1a") +
    circ(50, 24, 7, "#e9ecef", 'stroke="#868e96" stroke-width="2"') + eyes(52, 10, 3.6) + smile(62, 8) + line("M30 82 Q24 96 40 96", "#495057", 3) + circ(42, 96, 4, "#868e96")));
  add("cook", A(
    circ(34, 20, 14, "#fff", 'stroke="#ced4da" stroke-width="2"') + circ(50, 14, 16, "#fff", 'stroke="#ced4da" stroke-width="2"') + circ(66, 20, 14, "#fff", 'stroke="#ced4da" stroke-width="2"') + rect(34, 22, 32, 14, "#fff") +
    path("M14 100 Q50 72 86 100Z", "#fff", 'stroke="#ced4da" stroke-width="2"') + circ(50, 54, 22, SKIN) + eyes(54, 9, 3.4) + path("M40 64 Q50 60 60 64 Q50 68 40 64Z", "#3b2a1a") + smile(68, 6)));
  add("skirt", A(path("M30 14 L70 14 L74 24 L94 90 L6 90 L26 24Z", "#f06595") + rect(28, 14, 44, 10, "#c2255c", 2) + line("M40 30 L30 88 M50 30 L50 88 M60 30 L70 88", "#c2255c", 2) + circ(50, 19, 2, "#ffd43b")));
  add("coat", A(
    path("M30 10 L10 24 L6 90 L30 90 L32 36 L50 30 L68 36 L70 90 L94 90 L90 24 L70 10 L50 30Z", "#c68642") + path("M36 16 L50 52 L64 16 L50 30Z", "#a66a2f") + [52, 64, 76].map((y) => circ(50, y, 3, "#ffd43b")).join("") + line("M50 30 L50 90", "#a66a2f", 2)));
  add("shirt", A(
    path("M30 12 L8 28 L18 46 L30 40 L30 90 L70 90 L70 40 L82 46 L92 28 L70 12 L50 24Z", "#fff", 'stroke="#ced4da" stroke-width="2"') + path("M30 12 L50 36 L70 12 L50 24Z", "#e9ecef", 'stroke="#ced4da" stroke-width="2"') +
    line("M50 36 L50 90", "#ced4da", 2) + [48, 60, 72].map((y) => circ(50, y, 2.5, "#4dabf7")).join("")));
  add("jumper", A(
    path("M30 12 L6 30 L12 64 L28 60 L28 90 L72 90 L72 60 L88 64 L94 30 L70 12 Q50 24 30 12Z", "#ff8787") + rect(28, 80, 44, 10, "#fa5252") + rect(28, 44, 44, 6, "#fff", 0, 'opacity=".8"') + rect(28, 58, 44, 6, "#fff", 0, 'opacity=".8"') + path("M36 12 Q50 26 64 12", "none", 'stroke="#fa5252" stroke-width="4"')));
  add("tooth", A(
    path("M26 18 Q50 6 74 18 Q86 36 72 60 Q70 92 60 92 Q52 92 50 70 Q48 92 40 92 Q30 92 28 60 Q14 36 26 18Z", "#fff", 'stroke="#ced4da" stroke-width="3" stroke-linejoin="round"') + elli(38, 30, 6, 10, "#e7f5ff", 'transform="rotate(20 38 30)"')));

  // ---------------- redrawn / added to remove ambiguity ----------------
  add("hair", A(
    path("M50 8 Q16 12 18 46 Q20 72 10 90 Q34 88 40 68 Q44 54 50 54 Q56 54 60 68 Q66 88 90 90 Q80 72 82 46 Q84 12 50 8Z", "#6d3b1f") +
    line("M50 14 Q28 18 28 46 Q28 60 24 78", "#8d5a33", 4) + line("M50 14 Q72 18 72 46 Q72 60 76 78", "#8d5a33", 4) +
    rect(30, 76, 44, 9, "#339af0", 3, 'transform="rotate(-8 52 80)"') + [34, 40, 46, 52, 58, 64].map((x) => line(`M${x} 84 L${x - 1} 93`, "#1c7ed6", 2.5)).join("")));
  add("hello", A(
    path("M6 100 Q34 74 62 100Z", "#4dabf7") + circ(34, 58, 22, SKIN) + path("M12 54 Q14 32 34 32 Q54 32 56 54 Q46 42 34 44 Q22 42 12 54Z", "#6d3b1f") +
    circ(27, 60, 3.4, "#222") + circ(41, 60, 3.4, "#222") + line("M26 68 Q34 76 42 68", "#7a2e2e", 2.5) + elli(20, 66, 4, 2.6, "#ff8fa3", 'opacity=".55"') + elli(48, 66, 4, 2.6, "#ff8fa3", 'opacity=".55"') +
    rect(68, 42, 20, 24, SKIN, 9) + [68, 73.5, 79, 84.5].map((x, i) => rect(x, i === 1 || i === 2 ? 20 : 24, 4.6, 30, SKIN, 2.3)).join("") + elli(66, 58, 5, 9, SKIN, 'transform="rotate(-30 66 58)"') +
    line("M93 26 Q99 36 93 46", "#fcc419", 3.5) + line("M62 26 Q57 34 62 42", "#fcc419", 3.5)));
  const figure = (highlight) => {
    const fill = (name) => (highlight === name ? "#ff922b" : "#ced4da");
    const outline = (name) => (highlight === name ? 'stroke="#e8590c" stroke-width="2.5"' : 'stroke="#fff" stroke-width="2"');
    return A(
      rect(32, 60, 15, 32, fill("leg"), 7, outline("leg")) + rect(53, 60, 15, 32, fill("leg"), 7, outline("leg")) + rect(30, 28, 40, 38, "#adb5bd", 12, 'stroke="#fff" stroke-width="2"') +
      rect(15, 30, 12, 38, fill("arm"), 6, outline("arm")) + rect(73, 30, 12, 38, fill("arm"), 6, outline("arm")) +
      circ(50, 15, 13, fill("head"), outline("head")) + circ(45, 14, 1.8, "#212529") + circ(55, 14, 1.8, "#212529") + line("M46 20 Q50 23 54 20", "#212529", 1.6));
  };
  add("head", figure("head"));
  add("arm", figure("arm"));
  add("leg", figure("leg"));
  add("finger", A(
    rect(30, 48, 42, 40, SKIN, 14) + [32, 44, 56, 68].map((x, i) => rect(x - 1, i === 1 || i === 2 ? 8 : 16, 11, 46, i === 1 ? "#ff922b" : SKIN, 5.5, i === 1 ? 'stroke="#e8590c" stroke-width="2.5"' : "")).join("") +
    elli(24, 66, 8, 15, SKIN, 'transform="rotate(-35 24 66)"') + line("M38 60 L38 70 M50 56 L50 68 M62 60 L62 70", "#e8a07a", 2)));
  add("nose", A(
    circ(50, 50, 42, SKIN) + circ(36, 34, 4.5, "#222") + circ(64, 34, 4.5, "#222") + circ(37.5, 32.5, 1.5, "#fff") + circ(65.5, 32.5, 1.5, "#fff") + line("M34 76 Q50 86 66 76", "#7a2e2e", 3) +
    path("M50 40 Q42 58 36 64 Q40 72 50 68 Q60 72 64 64 Q58 58 50 40Z", "#ff922b", 'stroke="#e8590c" stroke-width="2.5" stroke-linejoin="round"') + circ(44, 66, 2, "#a0522d") + circ(56, 66, 2, "#a0522d")));
  add("water", A(
    rect(40, 4, 20, 10, "#4dabf7", 3) + path("M38 16 L62 16 Q64 28 70 36 L70 88 Q70 94 64 94 L36 94 Q30 94 30 88 L30 36 Q36 28 38 16Z", "#e7f5ff", 'stroke="#74c0fc" stroke-width="3"') +
    path("M32 54 Q41 50 50 54 T68 54 L68 88 Q68 92 64 92 L36 92 Q32 92 32 88Z", "#74c0fc") + path("M50 64 Q44 74 50 80 Q56 74 50 64Z", "#fff", 'opacity=".75"')));
  add("tower", A(
    rect(28, 30, 44, 62, "#adb5bd", 3) + [28, 44, 60].map((x) => rect(x, 18, 12, 14, "#868e96", 2)).join("") + rect(26, 28, 48, 6, "#868e96", 2) +
    line("M28 48 L72 48 M28 64 L72 64 M28 80 L72 80 M40 34 L40 48 M58 48 L58 64 M40 64 L40 80 M58 80 L58 92", "#868e96", 2) +
    path("M42 62 L42 54 Q50 46 58 54 L58 62Z", "#495057") + path("M42 92 L42 76 Q50 68 58 76 L58 92Z", "#8d5524") + line("M50 18 L50 4", "#495057", 2.5) + path("M50 4 L66 9 L50 14Z", "#fa5252")));
  add("church", A(
    rect(20, 58, 60, 34, "#f1e4c3", 2) + path("M14 60 L50 44 L86 60Z", "#c92a2a") + rect(40, 32, 20, 30, "#f1e4c3", 2) + path("M38 34 L50 14 L62 34Z", "#c92a2a") + line("M50 14 L50 2 M45 7 L55 7", "#ffd43b", 3) +
    path("M43 92 L43 78 Q50 68 57 78 L57 92Z", "#6d4c1f") + circ(30, 76, 5, "#74c0fc") + circ(70, 76, 5, "#74c0fc") + circ(50, 46, 4, "#74c0fc")));
  add("castle", A(
    rect(10, 36, 22, 56, "#adb5bd", 2) + rect(68, 36, 22, 56, "#adb5bd", 2) + rect(28, 54, 44, 38, "#ced4da", 2) +
    [10, 18, 26].map((x) => rect(x, 28, 7, 9, "#868e96", 1)).join("") + [68, 76, 84].map((x) => rect(x, 28, 7, 9, "#868e96", 1)).join("") + [32, 41, 50, 59].map((x) => rect(x, 46, 8, 9, "#868e96", 1)).join("") +
    path("M42 92 L42 72 Q50 60 58 72 L58 92Z", "#6d4c1f") + line("M18 12 L18 28 M82 12 L82 28", "#495057", 2.5) + path("M18 12 L32 17 L18 22Z", "#fa5252") + path("M82 12 L96 17 L82 22Z", "#339af0") + rect(17, 50, 6, 12, "#495057", 3) + rect(77, 50, 6, 12, "#495057", 3)));
  add("museum", A(
    path("M6 38 L50 10 L94 38Z", "#ced4da", 'stroke="#868e96" stroke-width="2"') + circ(50, 28, 5, "#868e96") + rect(10, 38, 80, 8, "#adb5bd", 1) +
    [16, 32, 48, 64, 80].map((x) => rect(x, 46, 8, 34, "#f1f3f5", 2, 'stroke="#ced4da" stroke-width="1.5"')).join("") + rect(6, 80, 88, 6, "#adb5bd", 1) + rect(2, 86, 96, 8, "#868e96", 1)));
  add("fountain", A(
    path("M6 74 Q50 100 94 74 L88 62 Q50 82 12 62Z", "#adb5bd") + elli(50, 62, 40, 9, "#74c0fc") + rect(46, 36, 8, 28, "#ced4da", 2) + elli(50, 36, 18, 5, "#adb5bd") + elli(50, 34, 14, 3.5, "#74c0fc") +
    line("M50 34 L50 8 M50 28 Q36 10 28 24 M50 28 Q64 10 72 24", "#74c0fc", 3.5) + line("M28 24 Q26 34 30 42 M72 24 Q74 34 70 42", "#74c0fc", 2.5)));
  add("statue", A(
    rect(26, 76, 48, 18, "#868e96", 3) + rect(32, 66, 36, 11, "#adb5bd", 2) + circ(50, 20, 11, "#9fb8a8") + path("M36 64 L38 34 Q50 28 62 34 L64 64Z", "#9fb8a8") +
    rect(28, 34, 9, 30, "#9fb8a8", 4.5) + rect(63, 34, 9, 30, "#9fb8a8", 4.5) + path("M44 48 L56 48 L56 60 L44 60Z", "#ced4da", 'opacity=".7"')));
  add("bridge", A(
    rect(2, 46, 96, 36, "#adb5bd", 2) + path("M8 82 Q20 52 32 82Z", "#e7f5ff") + path("M38 82 Q50 52 62 82Z", "#e7f5ff") + path("M68 82 Q80 52 92 82Z", "#e7f5ff") +
    rect(0, 36, 100, 10, "#868e96", 2) + [8, 22, 36, 50, 64, 78, 92].map((x) => line(`M${x} 22 L${x} 36`, "#495057", 2.5)).join("") + line("M0 22 L100 22", "#495057", 3) +
    path("M0 84 Q12 76 25 84 T50 84 T75 84 T100 84 L100 100 L0 100Z", "#4dabf7") + path("M0 93 Q12 86 25 93 T50 93 T75 93 T100 93 L100 100 L0 100Z", "#339af0")));
})();

// Additional original SVG teaching illustrations.
WORD_ART["numbers:eleven"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><rect x=\"5\" y=\"5\" width=\"90\" height=\"90\" rx=\"16\" fill=\"#e7f5ff\"/><text x=\"50\" y=\"67\" text-anchor=\"middle\" font-size=\"52\" font-weight=\"bold\" fill=\"#1864ab\">11</text></svg>";
WORD_ART["numbers:twelve"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><rect x=\"5\" y=\"5\" width=\"90\" height=\"90\" rx=\"16\" fill=\"#e7f5ff\"/><text x=\"50\" y=\"67\" text-anchor=\"middle\" font-size=\"52\" font-weight=\"bold\" fill=\"#1864ab\">12</text></svg>";
WORD_ART["numbers:thirteen"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><rect x=\"5\" y=\"5\" width=\"90\" height=\"90\" rx=\"16\" fill=\"#e7f5ff\"/><text x=\"50\" y=\"67\" text-anchor=\"middle\" font-size=\"52\" font-weight=\"bold\" fill=\"#1864ab\">13</text></svg>";
WORD_ART["numbers:fourteen"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><rect x=\"5\" y=\"5\" width=\"90\" height=\"90\" rx=\"16\" fill=\"#e7f5ff\"/><text x=\"50\" y=\"67\" text-anchor=\"middle\" font-size=\"52\" font-weight=\"bold\" fill=\"#1864ab\">14</text></svg>";
WORD_ART["numbers:fifteen"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><rect x=\"5\" y=\"5\" width=\"90\" height=\"90\" rx=\"16\" fill=\"#e7f5ff\"/><text x=\"50\" y=\"67\" text-anchor=\"middle\" font-size=\"52\" font-weight=\"bold\" fill=\"#1864ab\">15</text></svg>";
WORD_ART["numbers:sixteen"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><rect x=\"5\" y=\"5\" width=\"90\" height=\"90\" rx=\"16\" fill=\"#e7f5ff\"/><text x=\"50\" y=\"67\" text-anchor=\"middle\" font-size=\"52\" font-weight=\"bold\" fill=\"#1864ab\">16</text></svg>";
WORD_ART["numbers:seventeen"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><rect x=\"5\" y=\"5\" width=\"90\" height=\"90\" rx=\"16\" fill=\"#e7f5ff\"/><text x=\"50\" y=\"67\" text-anchor=\"middle\" font-size=\"52\" font-weight=\"bold\" fill=\"#1864ab\">17</text></svg>";
WORD_ART["numbers:eighteen"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><rect x=\"5\" y=\"5\" width=\"90\" height=\"90\" rx=\"16\" fill=\"#e7f5ff\"/><text x=\"50\" y=\"67\" text-anchor=\"middle\" font-size=\"52\" font-weight=\"bold\" fill=\"#1864ab\">18</text></svg>";
WORD_ART["numbers:nineteen"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><rect x=\"5\" y=\"5\" width=\"90\" height=\"90\" rx=\"16\" fill=\"#e7f5ff\"/><text x=\"50\" y=\"67\" text-anchor=\"middle\" font-size=\"52\" font-weight=\"bold\" fill=\"#1864ab\">19</text></svg>";
WORD_ART["numbers:twenty"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><rect x=\"5\" y=\"5\" width=\"90\" height=\"90\" rx=\"16\" fill=\"#e7f5ff\"/><text x=\"50\" y=\"67\" text-anchor=\"middle\" font-size=\"52\" font-weight=\"bold\" fill=\"#1864ab\">20</text></svg>";
WORD_ART["numbers:thirty"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><rect x=\"5\" y=\"5\" width=\"90\" height=\"90\" rx=\"16\" fill=\"#e7f5ff\"/><text x=\"50\" y=\"67\" text-anchor=\"middle\" font-size=\"52\" font-weight=\"bold\" fill=\"#1864ab\">30</text></svg>";
WORD_ART["numbers:forty"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><rect x=\"5\" y=\"5\" width=\"90\" height=\"90\" rx=\"16\" fill=\"#e7f5ff\"/><text x=\"50\" y=\"67\" text-anchor=\"middle\" font-size=\"52\" font-weight=\"bold\" fill=\"#1864ab\">40</text></svg>";
WORD_ART["numbers:fifty"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><rect x=\"5\" y=\"5\" width=\"90\" height=\"90\" rx=\"16\" fill=\"#e7f5ff\"/><text x=\"50\" y=\"67\" text-anchor=\"middle\" font-size=\"52\" font-weight=\"bold\" fill=\"#1864ab\">50</text></svg>";
WORD_ART["numbers:sixty"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><rect x=\"5\" y=\"5\" width=\"90\" height=\"90\" rx=\"16\" fill=\"#e7f5ff\"/><text x=\"50\" y=\"67\" text-anchor=\"middle\" font-size=\"52\" font-weight=\"bold\" fill=\"#1864ab\">60</text></svg>";
WORD_ART["numbers:seventy"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><rect x=\"5\" y=\"5\" width=\"90\" height=\"90\" rx=\"16\" fill=\"#e7f5ff\"/><text x=\"50\" y=\"67\" text-anchor=\"middle\" font-size=\"52\" font-weight=\"bold\" fill=\"#1864ab\">70</text></svg>";
WORD_ART["numbers:eighty"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><rect x=\"5\" y=\"5\" width=\"90\" height=\"90\" rx=\"16\" fill=\"#e7f5ff\"/><text x=\"50\" y=\"67\" text-anchor=\"middle\" font-size=\"52\" font-weight=\"bold\" fill=\"#1864ab\">80</text></svg>";
WORD_ART["numbers:ninety"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><rect x=\"5\" y=\"5\" width=\"90\" height=\"90\" rx=\"16\" fill=\"#e7f5ff\"/><text x=\"50\" y=\"67\" text-anchor=\"middle\" font-size=\"52\" font-weight=\"bold\" fill=\"#1864ab\">90</text></svg>";
WORD_ART["colours:gold"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><rect x=\"12\" y=\"12\" width=\"76\" height=\"76\" rx=\"18\" fill=\"#d4af37\" stroke=\"#495057\" stroke-width=\"2\"/></svg>";
WORD_ART["colours:silver"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><rect x=\"12\" y=\"12\" width=\"76\" height=\"76\" rx=\"18\" fill=\"#b8bdc5\" stroke=\"#495057\" stroke-width=\"2\"/></svg>";
WORD_ART["colours:dark"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><rect x=\"12\" y=\"12\" width=\"76\" height=\"76\" rx=\"18\" fill=\"#343a40\" stroke=\"#495057\" stroke-width=\"2\"/></svg>";
WORD_ART["colours:light blue"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><rect x=\"12\" y=\"12\" width=\"76\" height=\"76\" rx=\"18\" fill=\"#74c0fc\" stroke=\"#495057\" stroke-width=\"2\"/></svg>";
WORD_ART["colours:dark green"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><rect x=\"12\" y=\"12\" width=\"76\" height=\"76\" rx=\"18\" fill=\"#14532d\" stroke=\"#495057\" stroke-width=\"2\"/></svg>";

// v28: additional offline vector illustrations
WORD_ART["neck"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><circle cx=\"50\" cy=\"25\" r=\"18\" fill=\"#ffd8b1\"/><rect x=\"41\" y=\"40\" width=\"18\" height=\"24\" fill=\"#f59f00\"/><path d=\"M15 90 Q15 59 41 59 H59 Q85 59 85 90\" fill=\"#74c0fc\"/></svg>";
WORD_ART["knee"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M35 10 L50 49 L72 90\" stroke=\"#ffd8b1\" stroke-width=\"24\" fill=\"none\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"49\" r=\"12\" fill=\"#f59f00\"/></svg>";
WORD_ART["roof"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><rect x=\"23\" y=\"45\" width=\"54\" height=\"45\" fill=\"#ffd8a8\"/><path d=\"M8 48 L50 10 L92 48Z\" fill=\"#e03131\"/><rect x=\"44\" y=\"65\" width=\"15\" height=\"25\" fill=\"#795548\"/></svg>";
WORD_ART["wall"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><rect x=\"10\" y=\"15\" width=\"80\" height=\"70\" fill=\"#d97757\"/><path d=\"M10 38H90 M10 62H90 M35 15V38 M65 15V38 M50 38V62 M35 62V85 M65 62V85\" stroke=\"#fff\" stroke-width=\"3\"/></svg>";
WORD_ART["stairs"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M8 90 V72 H28 V52 H48 V32 H68 V12 H90 V90Z\" fill=\"#a67c52\" stroke=\"#654321\" stroke-width=\"3\"/></svg>";
WORD_ART["desk"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><rect x=\"9\" y=\"30\" width=\"82\" height=\"12\" rx=\"3\" fill=\"#a67c52\"/><path d=\"M20 42V90 M80 42V90\" stroke=\"#654321\" stroke-width=\"8\"/><rect x=\"28\" y=\"20\" width=\"28\" height=\"10\" fill=\"#74c0fc\"/></svg>";
WORD_ART["rubber"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><rect x=\"18\" y=\"32\" width=\"64\" height=\"36\" rx=\"7\" fill=\"#f783ac\"/><path d=\"M51 32H75Q82 32 82 39V61Q82 68 75 68H51Z\" fill=\"#74c0fc\"/></svg>";
WORD_ART["glue"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><rect x=\"32\" y=\"30\" width=\"36\" height=\"57\" rx=\"8\" fill=\"#fff\" stroke=\"#495057\" stroke-width=\"2\"/><rect x=\"37\" y=\"13\" width=\"26\" height=\"22\" rx=\"4\" fill=\"#e8590c\"/><rect x=\"32\" y=\"49\" width=\"36\" height=\"23\" fill=\"#74c0fc\"/></svg>";
WORD_ART["plum"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><ellipse cx=\"50\" cy=\"57\" rx=\"26\" ry=\"34\" fill=\"#7048a8\"/><path d=\"M50 24Q52 10 64 9\" stroke=\"#795548\" stroke-width=\"4\" fill=\"none\"/><path d=\"M55 22Q78 0 84 19Q70 32 55 22\" fill=\"#2f9e44\"/></svg>";
WORD_ART["river"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M0 0H100V100H0Z\" fill=\"#b2f2bb\"/><path d=\"M35 0Q85 25 48 50T65 100\" fill=\"none\" stroke=\"#339af0\" stroke-width=\"22\"/></svg>";
WORD_ART["lake"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><rect width=\"100\" height=\"100\" fill=\"#b2f2bb\"/><ellipse cx=\"50\" cy=\"53\" rx=\"39\" ry=\"27\" fill=\"#339af0\"/><path d=\"M25 50H48 M55 64H75\" stroke=\"#fff\" stroke-width=\"3\"/></svg>";
WORD_ART["hill"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M0 85Q50 -15 100 85Z\" fill=\"#69db7c\"/><path d=\"M0 85H100V100H0Z\" fill=\"#2f9e44\"/></svg>";
WORD_ART["rock"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M12 75L24 36L55 19L80 35L91 75L65 86L27 85Z\" fill=\"#868e96\" stroke=\"#495057\" stroke-width=\"3\"/><path d=\"M24 36L55 50L80 35\" fill=\"none\" stroke=\"#adb5bd\" stroke-width=\"4\"/></svg>";
WORD_ART["waterfall"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M0 0H100V100H0Z\" fill=\"#b2f2bb\"/><path d=\"M10 10H75V78H10Z\" fill=\"#868e96\"/><path d=\"M20 15H65V75Q45 90 20 75Z\" fill=\"#74c0fc\"/><ellipse cx=\"50\" cy=\"83\" rx=\"45\" ry=\"12\" fill=\"#339af0\"/><path d=\"M30 20V70 M45 20V70 M58 20V70\" stroke=\"#fff\" stroke-width=\"3\"/></svg>";
WORD_ART["windy"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M8 30H72Q92 30 88 15Q84 5 73 12 M8 50H88 M8 70H62Q82 70 78 85Q72 94 62 87\" fill=\"none\" stroke=\"#74c0fc\" stroke-width=\"6\" stroke-linecap=\"round\"/></svg>";
WORD_ART["foggy"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><rect width=\"100\" height=\"100\" fill=\"#e9ecef\"/><path d=\"M8 25H90 M15 42H82 M5 60H95 M20 77H85\" stroke=\"#adb5bd\" stroke-width=\"8\" stroke-linecap=\"round\"/></svg>";
WORD_ART["football"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><rect width=\"100\" height=\"100\" rx=\"8\" fill=\"#69db7c\"/><path d=\"M12 12H88V88H12Z M50 12V88\" stroke=\"white\" stroke-width=\"2\" fill=\"none\"/><circle cx=\"50\" cy=\"50\" r=\"17\" fill=\"white\" stroke=\"#343a40\" stroke-width=\"2\"/><path d=\"M50 40L60 47L56 58H44L40 47Z\" fill=\"#343a40\"/></svg>";

// v29: additional offline SVG illustrations
WORD_ART["pencil case"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><rect x=\"9\" y=\"34\" width=\"82\" height=\"40\" rx=\"12\" fill=\"#7950f2\"/><path d=\"M12 46H88\" stroke=\"#fff\" stroke-width=\"4\"/><rect x=\"72\" y=\"44\" width=\"7\" height=\"13\" fill=\"#fcc419\"/></svg>";
WORD_ART["board"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><rect x=\"8\" y=\"12\" width=\"84\" height=\"66\" rx=\"3\" fill=\"#96643d\"/><rect x=\"14\" y=\"18\" width=\"72\" height=\"54\" fill=\"#28654a\"/><path d=\"M22 60H45 M25 30L35 48L45 30\" stroke=\"white\" stroke-width=\"3\" fill=\"none\"/></svg>";
WORD_ART["notebook"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><rect x=\"22\" y=\"9\" width=\"65\" height=\"82\" rx=\"5\" fill=\"#339af0\"/><rect x=\"30\" y=\"15\" width=\"50\" height=\"69\" fill=\"#fff\"/><path d=\"M36 30H73 M36 43H73 M36 56H73 M36 69H73\" stroke=\"#adb5bd\" stroke-width=\"2\"/><path d=\"M15 20H29 M15 35H29 M15 50H29 M15 65H29 M15 80H29\" stroke=\"#343a40\" stroke-width=\"4\"/></svg>";
WORD_ART["sharpener"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><rect x=\"22\" y=\"20\" width=\"56\" height=\"62\" rx=\"9\" fill=\"#f59f00\"/><rect x=\"34\" y=\"29\" width=\"32\" height=\"44\" rx=\"4\" fill=\"#adb5bd\"/><circle cx=\"50\" cy=\"42\" r=\"5\" fill=\"#495057\"/><path d=\"M40 64L61 48\" stroke=\"#495057\" stroke-width=\"4\"/></svg>";
WORD_ART["balloon"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><ellipse cx=\"50\" cy=\"34\" rx=\"27\" ry=\"31\" fill=\"#f06595\"/><ellipse cx=\"40\" cy=\"22\" rx=\"7\" ry=\"11\" fill=\"#fff\" opacity=\".6\"/><path d=\"M50 64L44 72H56Z\" fill=\"#c2255c\"/><path d=\"M50 72Q65 83 46 98\" fill=\"none\" stroke=\"#495057\" stroke-width=\"2\"/></svg>";
WORD_ART["robot"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><rect x=\"24\" y=\"12\" width=\"52\" height=\"35\" rx=\"8\" fill=\"#adb5bd\"/><circle cx=\"38\" cy=\"29\" r=\"6\" fill=\"#339af0\"/><circle cx=\"62\" cy=\"29\" r=\"6\" fill=\"#339af0\"/><rect x=\"30\" y=\"50\" width=\"40\" height=\"33\" rx=\"5\" fill=\"#868e96\"/><path d=\"M18 53V77 M82 53V77 M38 82V96 M62 82V96 M50 12V3\" stroke=\"#495057\" stroke-width=\"7\"/><circle cx=\"50\" cy=\"64\" r=\"6\" fill=\"#ff6b6b\"/></svg>";
WORD_ART["present"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><rect x=\"14\" y=\"34\" width=\"72\" height=\"57\" fill=\"#74c0fc\"/><rect x=\"9\" y=\"26\" width=\"82\" height=\"15\" rx=\"3\" fill=\"#339af0\"/><path d=\"M50 28C12 28 24 0 50 28C76 0 88 28 50 28\" fill=\"none\" stroke=\"#e03131\" stroke-width=\"7\"/><rect x=\"44\" y=\"26\" width=\"12\" height=\"65\" fill=\"#e03131\"/></svg>";
WORD_ART["butter"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><ellipse cx=\"50\" cy=\"75\" rx=\"45\" ry=\"15\" fill=\"#dee2e6\"/><path d=\"M18 38L62 22L83 38V68L39 82L18 65Z\" fill=\"#fcc419\"/><path d=\"M18 38L39 52L83 38L62 22Z\" fill=\"#fff3bf\"/><path d=\"M39 52V82\" stroke=\"#e0a800\" stroke-width=\"2\"/></svg>";
WORD_ART["rice"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M10 48Q50 20 90 48L79 82H21Z\" fill=\"#74c0fc\"/><ellipse cx=\"50\" cy=\"46\" rx=\"39\" ry=\"20\" fill=\"#fff3bf\"/><ellipse cx=\"25\" cy=\"42\" rx=\"5\" ry=\"2\" fill=\"#d9c99c\" transform=\"rotate(-25 25 42)\"/><ellipse cx=\"38\" cy=\"35\" rx=\"5\" ry=\"2\" fill=\"#d9c99c\" transform=\"rotate(-25 38 35)\"/><ellipse cx=\"50\" cy=\"43\" rx=\"5\" ry=\"2\" fill=\"#d9c99c\" transform=\"rotate(-25 50 43)\"/><ellipse cx=\"65\" cy=\"36\" rx=\"5\" ry=\"2\" fill=\"#d9c99c\" transform=\"rotate(-25 65 36)\"/><ellipse cx=\"74\" cy=\"48\" rx=\"5\" ry=\"2\" fill=\"#d9c99c\" transform=\"rotate(-25 74 48)\"/><ellipse cx=\"36\" cy=\"51\" rx=\"5\" ry=\"2\" fill=\"#d9c99c\" transform=\"rotate(-25 36 51)\"/><ellipse cx=\"57\" cy=\"54\" rx=\"5\" ry=\"2\" fill=\"#d9c99c\" transform=\"rotate(-25 57 54)\"/><ellipse cx=\"18\" cy=\"48\" rx=\"5\" ry=\"2\" fill=\"#d9c99c\" transform=\"rotate(-25 18 48)\"/></svg>";
WORD_ART["hamburger"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M10 40Q13 8 50 8Q87 8 90 40Z\" fill=\"#e9a23b\"/><rect x=\"10\" y=\"44\" width=\"80\" height=\"9\" rx=\"4\" fill=\"#2f9e44\"/><rect x=\"10\" y=\"55\" width=\"80\" height=\"13\" rx=\"6\" fill=\"#795548\"/><path d=\"M10 72H90Q90 90 75 90H25Q10 90 10 72\" fill=\"#e9a23b\"/><path d=\"M25 25L31 22 M45 18L51 20 M66 25L72 22\" stroke=\"#fff3bf\" stroke-width=\"3\"/></svg>";
WORD_ART["pineapple"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><ellipse cx=\"50\" cy=\"61\" rx=\"29\" ry=\"34\" fill=\"#fcc419\"/><path d=\"M50 31L25 8L44 17L50 0L58 17L76 8Z\" fill=\"#2f9e44\"/><path d=\"M24 45L70 80 M21 62L55 91 M39 30L78 62 M76 44L30 80 M79 62L45 91 M61 30L22 62\" stroke=\"#b7791f\" stroke-width=\"2\"/></svg>";
WORD_ART["peach"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M50 27C18 8 4 43 20 70C34 94 66 94 80 70C96 43 82 8 50 27Z\" fill=\"#ffa07a\"/><path d=\"M50 27Q65 51 50 87\" fill=\"none\" stroke=\"#e8590c\" stroke-width=\"3\"/><path d=\"M50 27Q56 5 80 10Q75 29 50 27\" fill=\"#2f9e44\"/></svg>";
WORD_ART["melon"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><ellipse cx=\"50\" cy=\"53\" rx=\"38\" ry=\"34\" fill=\"#d9bd79\"/><path d=\"M15 48Q50 20 85 48 M15 60Q50 90 85 60 M40 20Q20 53 40 85 M60 20Q80 53 60 85\" stroke=\"#a88b53\" stroke-width=\"2\" fill=\"none\"/><path d=\"M50 19L55 10\" stroke=\"#557a38\" stroke-width=\"5\"/></svg>";
WORD_ART["scarf"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M24 25Q50 8 76 25L67 43L59 38V92H40V38L32 43Z\" fill=\"#e03131\"/><path d=\"M40 54H59 M40 70H59 M40 86H59\" stroke=\"#fff\" stroke-width=\"4\"/></svg>";
WORD_ART["jeans"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M24 10H76L83 93H57L50 45L43 93H17Z\" fill=\"#386fa4\"/><path d=\"M24 22H76 M50 12V45 M29 24Q30 38 42 38 M71 24Q70 38 58 38\" stroke=\"#e9c46a\" stroke-width=\"2\" fill=\"none\"/></svg>";
WORD_ART["shorts"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M22 20H78L86 76H56L50 55L44 76H14Z\" fill=\"#339af0\"/><path d=\"M22 31H78 M50 22V55\" stroke=\"#1864ab\" stroke-width=\"3\"/></svg>";
WORD_ART["jacket"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M35 12L12 26L4 76L22 81L32 48V91H68V48L78 81L96 76L88 26L65 12L50 25Z\" fill=\"#f59f00\"/><path d=\"M50 25V91 M35 12L42 35L50 25L58 35L65 12\" stroke=\"#795548\" stroke-width=\"3\" fill=\"none\"/></svg>";
WORD_ART["shower"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M25 90V20Q25 8 42 8H55Q72 8 72 25\" fill=\"none\" stroke=\"#868e96\" stroke-width=\"7\"/><path d=\"M55 28Q72 12 89 28Z\" fill=\"#495057\"/><path d=\"M60 38L56 52 M72 38V55 M84 38L88 52 M60 62L56 76 M72 65V82 M84 62L88 76\" stroke=\"#339af0\" stroke-width=\"3\"/></svg>";
WORD_ART["bath"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M10 48H90L82 78Q50 92 18 78Z\" fill=\"#dee2e6\" stroke=\"#868e96\" stroke-width=\"3\"/><path d=\"M18 48V27Q18 17 30 17H38V29\" fill=\"none\" stroke=\"#868e96\" stroke-width=\"5\"/><path d=\"M16 48Q25 39 34 48T52 48T70 48T88 48\" fill=\"none\" stroke=\"#339af0\" stroke-width=\"4\"/></svg>";
WORD_ART["radio"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><rect x=\"8\" y=\"32\" width=\"84\" height=\"54\" rx=\"8\" fill=\"#495057\"/><path d=\"M22 32L75 5\" stroke=\"#868e96\" stroke-width=\"4\"/><circle cx=\"34\" cy=\"59\" r=\"18\" fill=\"#adb5bd\"/><path d=\"M24 49H44 M20 56H48 M20 63H48 M24 70H44\" stroke=\"#495057\" stroke-width=\"2\"/><rect x=\"58\" y=\"42\" width=\"25\" height=\"12\" fill=\"#b2f2bb\"/><circle cx=\"70\" cy=\"69\" r=\"8\" fill=\"#dee2e6\"/></svg>";

// v30: original offline illustrations
WORD_ART["scissors"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><circle cx=\"25\" cy=\"75\" r=\"14\" fill=\"none\" stroke=\"#e03131\" stroke-width=\"8\"/><circle cx=\"75\" cy=\"75\" r=\"14\" fill=\"none\" stroke=\"#e03131\" stroke-width=\"8\"/><path d=\"M34 64L80 10L50 57L20 10L66 64\" fill=\"#adb5bd\" stroke=\"#495057\" stroke-width=\"3\"/></svg>";
WORD_ART["block"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M12 30L50 10L88 30V75L50 94L12 75Z\" fill=\"#f59f00\"/><path d=\"M12 30L50 50L88 30M50 50V94\" fill=\"none\" stroke=\"#9c6500\" stroke-width=\"3\"/></svg>";
WORD_ART["puzzle"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M15 15H43Q30 36 50 36T57 15H85V43Q64 30 64 50T85 57V85H57Q70 64 50 64T43 85H15V57Q36 70 36 50T15 43Z\" fill=\"#7950f2\"/></svg>";
WORD_ART["card"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><rect x=\"12\" y=\"20\" width=\"76\" height=\"60\" rx=\"4\" fill=\"#fff0f6\" stroke=\"#c2255c\" stroke-width=\"3\"/><path d=\"M50 66C10 40 35 25 50 43C65 25 90 40 50 66\" fill=\"#f06595\"/></svg>";
WORD_ART["salt"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><rect x=\"32\" y=\"30\" width=\"36\" height=\"58\" rx=\"9\" fill=\"#f1f3f5\" stroke=\"#868e96\" stroke-width=\"3\"/><rect x=\"30\" y=\"18\" width=\"40\" height=\"17\" rx=\"5\" fill=\"#adb5bd\"/><path d=\"M40 23H43M49 23H52M58 23H61\" stroke=\"#343a40\" stroke-width=\"3\"/></svg>";
WORD_ART["coffee"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M15 38H70V70Q70 86 43 86T15 70Z\" fill=\"#e9ecef\" stroke=\"#868e96\" stroke-width=\"3\"/><ellipse cx=\"43\" cy=\"38\" rx=\"27\" ry=\"8\" fill=\"#795548\"/><path d=\"M70 45Q98 40 87 65Q80 72 70 68M35 27Q25 17 35 7M52 27Q42 17 52 7\" fill=\"none\" stroke=\"#868e96\" stroke-width=\"4\"/></svg>";
WORD_ART["chips"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M25 55L18 15H30L40 55M42 55L40 5H53L57 55M62 55L72 12H84L75 55\" fill=\"#fcc419\" stroke=\"#e0a800\" stroke-width=\"3\"/><path d=\"M15 48H85L75 92H25Z\" fill=\"#e03131\"/></svg>";
WORD_ART["crisps"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M20 10H80L87 90H13Z\" fill=\"#339af0\"/><ellipse cx=\"43\" cy=\"48\" rx=\"18\" ry=\"12\" fill=\"#fcc419\" transform=\"rotate(-30 43 48)\"/><ellipse cx=\"61\" cy=\"63\" rx=\"18\" ry=\"12\" fill=\"#ffe066\" transform=\"rotate(25 61 63)\"/></svg>";
WORD_ART["boots"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M20 10H58V60L83 72Q95 90 75 92H20Z\" fill=\"#795548\"/><path d=\"M20 83H88\" stroke=\"#343a40\" stroke-width=\"8\"/></svg>";
WORD_ART["gloves"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M30 90V58L13 40Q8 30 18 28L30 40V12Q30 4 38 8L43 34V8Q50 0 56 8V34L62 12Q70 5 75 14L71 43L80 25Q90 20 90 30L78 65V90Z\" fill=\"#7950f2\"/></svg>";
WORD_ART["sandals"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><ellipse cx=\"50\" cy=\"50\" rx=\"24\" ry=\"44\" fill=\"#d4a373\"/><path d=\"M27 32Q50 15 73 32M27 48Q50 31 73 48M30 72Q50 85 70 72\" fill=\"none\" stroke=\"#1864ab\" stroke-width=\"9\"/></svg>";
WORD_ART["ice"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M15 30L55 10L85 30V75L45 92L15 70Z\" fill=\"#a5d8ff\" stroke=\"#339af0\" stroke-width=\"3\"/><path d=\"M15 30L45 50L85 30M45 50V92\" fill=\"none\" stroke=\"#fff\" stroke-width=\"4\"/></svg>";
WORD_ART["leaf"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M15 80Q5 10 90 10Q90 90 15 80Z\" fill=\"#51cf66\"/><path d=\"M8 92L76 23M35 65L30 35M55 45L77 50\" fill=\"none\" stroke=\"#2b8a3e\" stroke-width=\"4\"/></svg>";
WORD_ART["rainbow"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M10 80A40 40 0 0 1 90 80\" fill=\"none\" stroke=\"#e03131\" stroke-width=\"8\"/><path d=\"M18 80A32 32 0 0 1 82 80\" fill=\"none\" stroke=\"#f59f00\" stroke-width=\"8\"/><path d=\"M26 80A24 24 0 0 1 74 80\" fill=\"none\" stroke=\"#51cf66\" stroke-width=\"8\"/><path d=\"M34 80A16 16 0 0 1 66 80\" fill=\"none\" stroke=\"#339af0\" stroke-width=\"8\"/></svg>";
WORD_ART["fire"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M50 5Q80 40 70 48Q90 35 90 70Q85 95 50 95Q10 95 10 65Q10 45 30 30Q25 55 42 48Q55 30 50 5\" fill=\"#e8590c\"/><path d=\"M50 48Q75 75 62 90H38Q20 75 50 48\" fill=\"#fcc419\"/></svg>";
WORD_ART["mobile phone"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><rect x=\"25\" y=\"5\" width=\"50\" height=\"90\" rx=\"9\" fill=\"#343a40\"/><rect x=\"30\" y=\"16\" width=\"40\" height=\"65\" rx=\"3\" fill=\"#74c0fc\"/><circle cx=\"50\" cy=\"88\" r=\"4\" fill=\"#fff\"/></svg>";
WORD_ART["numbers:one hundred"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><rect x=\"5\" y=\"5\" width=\"90\" height=\"90\" rx=\"16\" fill=\"#e7f5ff\"/><text x=\"50\" y=\"65\" text-anchor=\"middle\" font-size=\"42\" font-weight=\"bold\" fill=\"#1864ab\">100</text></svg>";
WORD_ART["mountain"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M2 88L42 12L65 52L77 32L98 88Z\" fill=\"#868e96\"/><path d=\"M25 44L42 12L59 42L47 36L40 46L34 36Z\" fill=\"#fff\"/></svg>";
WORD_ART["island"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><rect width=\"100\" height=\"100\" fill=\"#74c0fc\"/><ellipse cx=\"50\" cy=\"72\" rx=\"37\" ry=\"16\" fill=\"#ffd43b\"/><path d=\"M50 72Q58 48 53 24\" stroke=\"#795548\" stroke-width=\"7\" fill=\"none\"/><path d=\"M53 25Q15 5 18 39Q36 22 53 25Q80 0 92 32Q70 20 53 25Q75 30 77 48\" fill=\"#2f9e44\"/></svg>";
WORD_ART["forest"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M0 90H100V100H0Z\" fill=\"#69db7c\"/><rect x=\"19\" y=\"65\" width=\"6\" height=\"25\" fill=\"#795548\"/><path d=\"M22 20L0 75H44Z\" fill=\"#2f9e44\"/><rect x=\"75\" y=\"65\" width=\"6\" height=\"25\" fill=\"#795548\"/><path d=\"M78 20L56 75H100Z\" fill=\"#2f9e44\"/><rect x=\"47\" y=\"65\" width=\"6\" height=\"25\" fill=\"#795548\"/><path d=\"M50 5L28 75H72Z\" fill=\"#2f9e44\"/></svg>";

// v35: clearer offline illustrations
WORD_ART["seed"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><ellipse cx=\"50\" cy=\"50\" rx=\"19\" ry=\"34\" transform=\"rotate(35 50 50)\" fill=\"#a66b35\" stroke=\"#70421d\" stroke-width=\"3\"/><path d=\"M32 75Q65 48 68 23\" fill=\"none\" stroke=\"#e5b77d\" stroke-width=\"3\"/></svg>";
WORD_ART["insect"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><ellipse cx=\"50\" cy=\"54\" rx=\"15\" ry=\"26\" fill=\"#795548\"/><circle cx=\"50\" cy=\"23\" r=\"11\" fill=\"#343a40\"/><path d=\"M43 15L31 5M57 15L69 5M38 38L17 24M35 53L12 53M38 68L17 83M62 38L83 24M65 53L88 53M62 68L83 83\" stroke=\"#343a40\" stroke-width=\"4\" fill=\"none\"/></svg>";
WORD_ART["head"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M35 92V70H65V92\" fill=\"#ced4da\"/><ellipse cx=\"50\" cy=\"42\" rx=\"32\" ry=\"36\" fill=\"#ffd8b1\" stroke=\"#e8590c\" stroke-width=\"4\"/><path d=\"M20 33Q25 0 50 6Q80 5 82 33\" fill=\"#795548\"/><circle cx=\"39\" cy=\"43\" r=\"3\"/><circle cx=\"61\" cy=\"43\" r=\"3\"/><path d=\"M40 60Q50 68 60 60\" fill=\"none\" stroke=\"#795548\" stroke-width=\"3\"/></svg>";
WORD_ART["magazine"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M16 8H80V91H16Z\" fill=\"#f8f9fa\" stroke=\"#495057\" stroke-width=\"3\"/><rect x=\"22\" y=\"15\" width=\"52\" height=\"12\" fill=\"#e64980\"/><rect x=\"22\" y=\"33\" width=\"52\" height=\"32\" fill=\"#74c0fc\"/><path d=\"M22 65L40 43L53 55L65 40L74 65\" fill=\"#2f9e44\"/><path d=\"M22 73H74M22 81H62\" stroke=\"#495057\" stroke-width=\"3\"/></svg>";
WORD_ART["passport"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><rect x=\"20\" y=\"8\" width=\"60\" height=\"84\" rx=\"5\" fill=\"#862e3d\"/><circle cx=\"50\" cy=\"49\" r=\"18\" fill=\"none\" stroke=\"#ffd43b\" stroke-width=\"2\"/><ellipse cx=\"50\" cy=\"49\" rx=\"8\" ry=\"18\" fill=\"none\" stroke=\"#ffd43b\" stroke-width=\"2\"/><path d=\"M32 49H68M35 39H65M35 59H65\" stroke=\"#ffd43b\" stroke-width=\"2\"/><rect x=\"38\" y=\"75\" width=\"24\" height=\"10\" rx=\"2\" fill=\"#ffd43b\"/></svg>";

// v36: revised illustrations
WORD_ART["onion"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M50 12L45 28Q10 48 19 73Q25 91 50 91Q75 91 81 73Q90 48 55 28Z\" fill=\"#d9a1bd\" stroke=\"#9c4775\" stroke-width=\"3\"/><path d=\"M50 29Q20 64 43 88M50 29Q80 64 57 88M50 12L57 4M50 12L44 4\" fill=\"none\" stroke=\"#9c4775\" stroke-width=\"3\"/></svg>";
WORD_ART["desk"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><rect x=\"8\" y=\"24\" width=\"84\" height=\"12\" rx=\"3\" fill=\"#a66b35\"/><rect x=\"12\" y=\"36\" width=\"8\" height=\"54\" fill=\"#795548\"/><rect x=\"57\" y=\"36\" width=\"31\" height=\"54\" fill=\"#c68c53\"/><path d=\"M57 53H88M57 70H88M67 45H78M67 62H78M67 79H78\" stroke=\"#70421d\" stroke-width=\"3\"/></svg>";
WORD_ART["gloves"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M24 89V60L10 43Q5 34 14 31Q19 30 27 42V15Q27 8 34 10L38 35V9Q45 3 49 10V35L55 15Q62 8 65 16L62 40L70 27Q78 23 80 32L70 62V89Z\" fill=\"#7950f2\" stroke=\"#5f3dc4\" stroke-width=\"2\"/></svg>";

// v37: offline replacements
WORD_ART["sausage"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M20 22Q4 40 22 66Q45 94 78 71Q92 61 81 47Q73 37 62 49Q45 63 36 42Q30 20 20 22Z\" fill=\"#a84e36\" stroke=\"#73301e\" stroke-width=\"3\"/><path d=\"M19 24L12 15L29 17L26 25M79 70L91 76L90 62\" fill=\"#a84e36\"/><path d=\"M22 35Q22 63 46 72\" fill=\"none\" stroke=\"#e89970\" stroke-width=\"4\"/></svg>";
WORD_ART["pumpkin"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M46 30Q44 13 58 8L64 15Q52 19 55 31\" fill=\"#47752e\"/><ellipse cx=\"50\" cy=\"59\" rx=\"44\" ry=\"32\" fill=\"#e87913\" stroke=\"#b6530a\" stroke-width=\"2\"/><ellipse cx=\"35\" cy=\"59\" rx=\"23\" ry=\"32\" fill=\"#f59b23\" stroke=\"#d66b0d\" stroke-width=\"2\"/><ellipse cx=\"65\" cy=\"59\" rx=\"23\" ry=\"32\" fill=\"#f59b23\" stroke=\"#d66b0d\" stroke-width=\"2\"/><ellipse cx=\"50\" cy=\"59\" rx=\"18\" ry=\"32\" fill=\"#ffb43b\" stroke=\"#d66b0d\" stroke-width=\"2\"/></svg>";
WORD_ART["calendar"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><rect x=\"12\" y=\"17\" width=\"76\" height=\"75\" rx=\"6\" fill=\"#fff\" stroke=\"#495057\" stroke-width=\"3\"/><path d=\"M13 23Q13 17 20 17H80Q87 17 87 23V37H13Z\" fill=\"#e03131\"/><path d=\"M30 9V25M70 9V25\" stroke=\"#495057\" stroke-width=\"6\" stroke-linecap=\"round\"/><rect x=\"20\" y=\"44\" width=\"8\" height=\"7\" rx=\"1\" fill=\"#adb5bd\"/><rect x=\"20\" y=\"54\" width=\"8\" height=\"7\" rx=\"1\" fill=\"#adb5bd\"/><rect x=\"20\" y=\"64\" width=\"8\" height=\"7\" rx=\"1\" fill=\"#adb5bd\"/><rect x=\"20\" y=\"74\" width=\"8\" height=\"7\" rx=\"1\" fill=\"#adb5bd\"/><rect x=\"32\" y=\"44\" width=\"8\" height=\"7\" rx=\"1\" fill=\"#adb5bd\"/><rect x=\"32\" y=\"54\" width=\"8\" height=\"7\" rx=\"1\" fill=\"#adb5bd\"/><rect x=\"32\" y=\"64\" width=\"8\" height=\"7\" rx=\"1\" fill=\"#adb5bd\"/><rect x=\"32\" y=\"74\" width=\"8\" height=\"7\" rx=\"1\" fill=\"#adb5bd\"/><rect x=\"44\" y=\"44\" width=\"8\" height=\"7\" rx=\"1\" fill=\"#adb5bd\"/><rect x=\"44\" y=\"54\" width=\"8\" height=\"7\" rx=\"1\" fill=\"#adb5bd\"/><rect x=\"44\" y=\"64\" width=\"8\" height=\"7\" rx=\"1\" fill=\"#adb5bd\"/><rect x=\"44\" y=\"74\" width=\"8\" height=\"7\" rx=\"1\" fill=\"#adb5bd\"/><rect x=\"56\" y=\"44\" width=\"8\" height=\"7\" rx=\"1\" fill=\"#adb5bd\"/><rect x=\"56\" y=\"54\" width=\"8\" height=\"7\" rx=\"1\" fill=\"#adb5bd\"/><rect x=\"56\" y=\"64\" width=\"8\" height=\"7\" rx=\"1\" fill=\"#e03131\"/><rect x=\"56\" y=\"74\" width=\"8\" height=\"7\" rx=\"1\" fill=\"#adb5bd\"/><rect x=\"68\" y=\"44\" width=\"8\" height=\"7\" rx=\"1\" fill=\"#adb5bd\"/><rect x=\"68\" y=\"54\" width=\"8\" height=\"7\" rx=\"1\" fill=\"#adb5bd\"/><rect x=\"68\" y=\"64\" width=\"8\" height=\"7\" rx=\"1\" fill=\"#adb5bd\"/><rect x=\"68\" y=\"74\" width=\"8\" height=\"7\" rx=\"1\" fill=\"#adb5bd\"/></svg>";
WORD_ART["suitcase"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><rect x=\"36\" y=\"10\" width=\"28\" height=\"20\" rx=\"5\" fill=\"none\" stroke=\"#343a40\" stroke-width=\"6\"/><rect x=\"10\" y=\"27\" width=\"80\" height=\"58\" rx=\"10\" fill=\"#3976a8\" stroke=\"#234b70\" stroke-width=\"3\"/><path d=\"M28 29V83M72 29V83\" stroke=\"#f1c27d\" stroke-width=\"8\"/><rect x=\"23\" y=\"46\" width=\"10\" height=\"9\" rx=\"2\" fill=\"#495057\"/><rect x=\"67\" y=\"46\" width=\"10\" height=\"9\" rx=\"2\" fill=\"#495057\"/></svg>";

WORD_ART["paintbrush"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M25 83L65 32\" stroke=\"#a66b35\" stroke-width=\"12\" stroke-linecap=\"round\"/><path d=\"M58 38L72 22\" stroke=\"#adb5bd\" stroke-width=\"15\"/><path d=\"M67 28Q63 10 91 5Q91 29 78 35Z\" fill=\"#e64980\"/></svg>";
WORD_ART["folder"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M8 25H42L50 35H92V83H8Z\" fill=\"#e9b949\" stroke=\"#9c721b\" stroke-width=\"3\"/><path d=\"M8 42H92L84 83H8Z\" fill=\"#ffd86b\"/></svg>";
WORD_ART["cash"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><rect x=\"8\" y=\"22\" width=\"84\" height=\"45\" rx=\"4\" fill=\"#8ce99a\" stroke=\"#2b8a3e\" stroke-width=\"3\"/><ellipse cx=\"50\" cy=\"44\" rx=\"13\" ry=\"17\" fill=\"#51cf66\"/><circle cx=\"76\" cy=\"72\" r=\"17\" fill=\"#ffd43b\" stroke=\"#e0a800\" stroke-width=\"3\"/></svg>";
WORD_ART["bus ticket"] = "<svg class=\"art\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><rect x=\"8\" y=\"24\" width=\"84\" height=\"52\" rx=\"6\" fill=\"#fff3bf\" stroke=\"#e0a800\" stroke-width=\"3\"/><path d=\"M70 25V75\" stroke=\"#868e96\" stroke-dasharray=\"4 4\"/><rect x=\"18\" y=\"35\" width=\"40\" height=\"25\" rx=\"5\" fill=\"#339af0\"/><rect x=\"23\" y=\"39\" width=\"30\" height=\"10\" fill=\"#d0ebff\"/><circle cx=\"27\" cy=\"61\" r=\"5\"/><circle cx=\"49\" cy=\"61\" r=\"5\"/></svg>";
// v53 – home
function homeArt(body) {
  return `<svg class="art" viewBox="0 0 100 100" aria-hidden="true"><g stroke="#303b55" stroke-linejoin="round" stroke-width="3">${body}</g></svg>`;
}
WORD_ART.mirror = homeArt('<ellipse cx="50" cy="50" rx="35" ry="46" fill="#eca345"/><ellipse cx="50" cy="50" rx="28" ry="39" fill="#ace4f5"/><path d="M32 46L55 23M37 60L66 31" stroke="#fff" stroke-width="6" stroke-linecap="round"/>');
WORD_ART.pillow = homeArt('<path d="M9 29Q3 10 23 21Q50 14 77 21Q97 10 91 29Q97 50 91 71Q97 90 77 79Q50 86 23 79Q3 90 9 71Q3 50 9 29Z" fill="#c6d9fc"/><path d="M13 28Q49 15 87 28Q96 51 84 68Q49 78 16 68Q5 50 13 28" fill="#f3f8ff" stroke="#88a5da"/><path d="M13 28L24 36M87 28L77 36M84 68L75 61M16 68L24 62" stroke="#88a5da"/>');
WORD_ART.carpet = homeArt('<path d="M12 28H4M12 39H4M12 50H4M12 61H4M12 72H4M88 28H96M88 39H96M88 50H96M88 61H96M88 72H96"/><rect x="12" y="21" width="76" height="58" fill="#c73954"/><path d="M19 28H81V72H19Z M50 32L74 50L50 68L26 50Z" fill="#ffc85b" fill-rule="evenodd"/><path d="M50 41L61 50L50 59L39 50Z" fill="#fff1d2"/>');
WORD_ART.shelf = homeArt('<path d="M19 66V87L38 66M81 66V87L62 66" fill="#bf7549"/><rect x="6" y="55" width="88" height="12" rx="2" fill="#eaa563"/><path d="M19 55V19H30V55Z" fill="#ff7982"/><path d="M30 55V13H42V55Z" fill="#74d2ac"/><path d="M42 20L53 16L66 51L55 55Z" fill="#94bafa"/>');

// Visual cues for drinks and body parts in picture-only rounds.
WORD_ART.tea = homeArt('<path fill="#f3f9ff" d="M75 41C108 28 99 72 73 66Z"/><path d="M9 34H81Q81 82 45 82Q9 82 9 34Z" fill="#d0ebff"/><ellipse cx="45" cy="34" rx="36" ry="10" fill="#bf702a"/><path d="M48 34Q18 19 18 57" fill="none"/><path d="M9 55L18 50L27 55V73H9Z" fill="#68c989"/><path d="M44 21Q32 14 43 5M61 21Q49 14 60 5" stroke="#90a5b8" fill="none"/><path d="M9 84H84L77 90H16Z" fill="#91c5f6"/>');
WORD_ART.coffee = homeArt('<path d="M63 40C99 24 95 69 63 63Z" fill="#fff"/><path d="M8 32H68V61Q68 77 52 77H24Q8 77 8 61Z" fill="#f4b77e"/><ellipse cx="38" cy="32" rx="30" ry="9" fill="#542d20"/><path d="M27 19Q15 12 26 3M43 19Q31 12 42 3" stroke="#90a5b8" fill="none"/><g transform="rotate(32 78 79)"><ellipse cx="78" cy="79" rx="10" ry="15" fill="#925230"/><path d="M78 64C68 78 87 81 78 94" fill="none"/></g><ellipse cx="49" cy="88" rx="13" ry="8" fill="#925230"/><path d="M36 88Q44 82 50 88T62 88" fill="none"/>');
WORD_ART.head = homeArt('<path d="M39 59V69Q12 72 12 96H88Q88 72 61 69V59" fill="#b9c5d0"/><circle cx="50" cy="37" r="28" fill="#ffdaac"/><path d="M22 37Q13 7 50 7Q82 7 78 37L60 23Q47 34 22 37Z" fill="#805343"/><circle cx="41" cy="41" r="2"/><circle cx="59" cy="41" r="2"/><path d="M43 52Q50 58 57 52" fill="none"/><circle cx="50" cy="36" r="34" stroke="#dd344d" stroke-width="4" fill="none"/>');
