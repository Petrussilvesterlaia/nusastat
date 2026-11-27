// NusaStat — penggambar grafik SVG (digambar kode sendiri, tanpa pustaka).
// Satu pekerjaan: mengubah deret angka menjadi grafik batang atau garis.

function fmtID(n, decimals) {
  const d = (decimals === undefined) ? 2 : decimals;
  return n.toLocaleString("id-ID", { minimumFractionDigits: d, maximumFractionDigits: d });
}

function niceMax(values) {
  let m = Math.max.apply(null, values.map(Math.abs));
  if (m === 0) return 1;
  const step = Math.pow(10, Math.floor(Math.log10(m)));
  return Math.ceil(m / step) * step;
}

function niceStep(raw) {
  const p = Math.pow(10, Math.floor(Math.log10(raw)));
  const n = raw / p;
  let s;
  if (n <= 1) s = 1; else if (n <= 2) s = 2; else if (n <= 2.5) s = 2.5; else if (n <= 5) s = 5; else s = 10;
  return s * p;
}

// Nilai grid yang bulat (1, 2, 2.5, 5, 10 × 10^k) di antara min dan max.
function niceTicks(min, max, count) {
  const step = niceStep((max - min) / count);
  const start = Math.ceil(min / step - 1e-9) * step;
  const ticks = [];
  for (let v = start; v <= max + step * 0.001; v += step) ticks.push(parseFloat(v.toFixed(10)));
  return { ticks: ticks, step: step };
}

function tickDecimals(step) {
  if (Number.isInteger(step)) return 0;
  if (Number.isInteger(step * 10)) return 1;
  return 2;
}
function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// Grafik batang. opts: {unit, highlight (indeks), decimals, color}
function barChart(points, opts) {
  const o = opts || {};
  const W = 720, H = 300, PL = 56, PR = 16, PT = 30, PB = 34;
  const vals = points.map(function (p) { return p.value; });
  const min = Math.min(0, Math.min.apply(null, vals));
  const max = niceMax(vals);
  const range = max - min;
  const iw = W - PL - PR, ih = H - PT - PB;
  const bw = Math.min(64, (iw / points.length) * 0.62);
  const gap = iw / points.length;
  const y = function (v) { return PT + ih - ((v - min) / range) * ih; };
  const zeroY = y(0);
  let s = "";
  s += '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Grafik batang">';
  // Garis grid pada nilai bulat.
  const grid = niceTicks(min, max, 4);
  const tdec = tickDecimals(grid.step);
  grid.ticks.forEach(function (v) {
    const yy = y(v);
    s += '<line x1="' + PL + '" y1="' + yy.toFixed(1) + '" x2="' + (W - PR) + '" y2="' + yy.toFixed(1) + '" stroke="#e3ddd0" stroke-width="1"/>';
    s += '<text x="' + (PL - 8) + '" y="' + (yy + 4).toFixed(1) + '" text-anchor="end" font-size="12" fill="#6d675c">' + esc(fmtID(v, tdec)) + '</text>';
  });
  s += '<line x1="' + PL + '" y1="' + zeroY.toFixed(1) + '" x2="' + (W - PR) + '" y2="' + zeroY.toFixed(1) + '" stroke="#b9b2a4" stroke-width="1.5"/>';
  points.forEach(function (p, i) {
    const cx = PL + gap * i + gap / 2;
    const top = y(Math.max(p.value, 0));
    const bot = y(Math.min(p.value, 0));
    const hot = (o.highlight === i);
    const col = hot ? "#c98a1b" : (o.color || "#0c3b2e");
    s += '<rect x="' + (cx - bw / 2).toFixed(1) + '" y="' + top.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + Math.max(1, bot - top).toFixed(1) + '" rx="3" fill="' + col + '"/>';
    s += '<text x="' + cx.toFixed(1) + '" y="' + (top - 7).toFixed(1) + '" text-anchor="middle" font-size="13" font-weight="700" fill="#1e2a24">' + esc(fmtID(p.value, o.decimals === undefined ? 2 : o.decimals)) + '</text>';
    s += '<text x="' + cx.toFixed(1) + '" y="' + (H - 10) + '" text-anchor="middle" font-size="12.5" fill="#4c463d">' + esc(p.label) + '</text>';
  });
  s += "</svg>";
  return s;
}

// Grafik garis. opts: {unit, highlight (indeks), decimals, color}
function lineChart(points, opts) {
  const o = opts || {};
  const W = 720, H = 300, PL = 56, PR = 28, PT = 30, PB = 34;
  const vals = points.map(function (p) { return p.value; });
  let min = Math.min.apply(null, vals);
  let max = Math.max.apply(null, vals);
  const pad = (max - min) * 0.18 || 1;
  min -= pad; max += pad;
  const range = max - min;
  const iw = W - PL - PR, ih = H - PT - PB;
  const x = function (i) { return PL + (iw * i) / (points.length - 1); };
  const y = function (v) { return PT + ih - ((v - min) / range) * ih; };
  const col = o.color || "#0c3b2e";
  let s = "";
  s += '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Grafik garis">';
  const grid = niceTicks(min, max, 5);
  const tdec = tickDecimals(grid.step);
  grid.ticks.forEach(function (v) {
    const yy = y(v);
    s += '<line x1="' + PL + '" y1="' + yy.toFixed(1) + '" x2="' + (W - PR) + '" y2="' + yy.toFixed(1) + '" stroke="#e3ddd0" stroke-width="1"/>';
    s += '<text x="' + (PL - 8) + '" y="' + (yy + 4).toFixed(1) + '" text-anchor="end" font-size="12" fill="#6d675c">' + esc(fmtID(v, tdec)) + '</text>';
  });
  // Area di bawah garis.
  let area = "M" + x(0).toFixed(1) + "," + (PT + ih).toFixed(1);
  points.forEach(function (p, i) { area += " L" + x(i).toFixed(1) + "," + y(p.value).toFixed(1); });
  area += " L" + x(points.length - 1).toFixed(1) + "," + (PT + ih).toFixed(1) + " Z";
  s += '<path d="' + area + '" fill="' + col + '" opacity="0.08"/>';
  let line = "";
  points.forEach(function (p, i) { line += (i === 0 ? "M" : " L") + x(i).toFixed(1) + "," + y(p.value).toFixed(1); });
  s += '<path d="' + line + '" fill="none" stroke="' + col + '" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>';
  points.forEach(function (p, i) {
    const hot = (o.highlight === i);
    s += '<circle cx="' + x(i).toFixed(1) + '" cy="' + y(p.value).toFixed(1) + '" r="' + (hot ? 7 : 4.5) + '" fill="' + (hot ? "#c98a1b" : "#ffffff") + '" stroke="' + col + '" stroke-width="2.5"/>';
    s += '<text x="' + x(i).toFixed(1) + '" y="' + (y(p.value) - 13).toFixed(1) + '" text-anchor="middle" font-size="13" font-weight="700" fill="#1e2a24">' + esc(fmtID(p.value, o.decimals === undefined ? 2 : o.decimals)) + '</text>';
    s += '<text x="' + x(i).toFixed(1) + '" y="' + (H - 10) + '" text-anchor="middle" font-size="12.5" fill="#4c463d">' + esc(p.label) + '</text>';
  });
  s += "</svg>";
  return s;
}

// Dua batang horizontal untuk membandingkan dua provinsi.
function compareBars(a, b) {
  const max = Math.max(a.penduduk, b.penduduk);
  function row(p) {
    const w = Math.max(2, (p.penduduk / max) * 100);
    return '<div class="cmp-row"><div class="cmp-name">' + esc(p.nama) + '</div>' +
      '<div class="cmp-track"><div class="cmp-fill" style="width:' + w.toFixed(1) + '%"></div></div>' +
      '<div class="cmp-val">' + esc(fmtID(p.penduduk, 2)) + ' jt</div></div>';
  }
  return row(a) + row(b);
}
