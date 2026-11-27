// NusaStat — halaman-halaman situs (satu pekerjaan: merangkai tampilan tiap rute).
// Setiap halaman mengembalikan HTML; main.js memasangnya dan memanggil bind-nya.

var provSort = { key: "penduduk", dir: -1 };
var provQuery = "";

function factRows(facts) {
  return facts.map(function (f) {
    return '<div class="fact"><div class="fact-label">' + esc(f.label) + '</div>' +
      '<div class="fact-value">' + esc(f.value) + '</div>' +
      '<div class="fact-source">Sumber: ' + esc(f.source) + '</div></div>';
  }).join("");
}

function sourceLine(text) {
  return '<p class="source">Sumber: ' + esc(text) + '</p>';
}

// Blok grafik interaktif: tombol jenis grafik + tombol tahun/periode.
function chartBlock(id, seriesKey, decimals) {
  const s = NUSA.series[seriesKey];
  const years = s.points.map(function (p, i) {
    return '<button type="button" class="year-btn' + (i === s.points.length - 1 ? " active" : "") +
      '" data-chart="' + id + '" data-idx="' + i + '">' + esc(p.label) + '</button>';
  }).join("");
  return '<section class="card chart-card"><h2>' + esc(s.title) + ' <span class="unit">(' + esc(s.unit) + ')</span></h2>' +
    '<div class="chart-controls">' +
    '<div class="seg" role="group" aria-label="Jenis grafik">' +
    '<button type="button" class="seg-btn active" data-chart="' + id + '" data-type="bar">Batang</button>' +
    '<button type="button" class="seg-btn" data-chart="' + id + '" data-type="line">Garis</button>' +
    '</div>' +
    '<div class="years" role="group" aria-label="Pilih periode">' + years + '</div>' +
    '</div>' +
    '<div class="chart" id="chart-' + id + '"></div>' +
    '<p class="chart-detail" id="detail-' + id + '"></p>' +
    sourceLine(s.source) +
    '</section>';
}

function drawChart(id, seriesKey, type, highlight, decimals) {
  const s = NUSA.series[seriesKey];
  const el = document.getElementById("chart-" + id);
  if (!el) return;
  el.innerHTML = type === "line" ? lineChart(s.points, { highlight: highlight, decimals: decimals })
                                 : barChart(s.points, { highlight: highlight, decimals: decimals });
  const p = s.points[highlight];
  const d = document.getElementById("detail-" + id);
  if (d) d.textContent = p.label + ": " + fmtID(p.value, decimals) + " " + s.unit + ".";
}

// Mengikat semua tombol grafik di halaman yang sedang tampil.
function bindCharts(specs) {
  specs.forEach(function (sp) {
    const state = { type: "bar", highlight: NUSA.series[sp.key].points.length - 1 };
    drawChart(sp.id, sp.key, state.type, state.highlight, sp.decimals);
    document.querySelectorAll('[data-chart="' + sp.id + '"].seg-btn').forEach(function (b) {
      b.addEventListener("click", function () {
        state.type = b.getAttribute("data-type");
        document.querySelectorAll('[data-chart="' + sp.id + '"].seg-btn').forEach(function (x) { x.classList.toggle("active", x === b); });
        drawChart(sp.id, sp.key, state.type, state.highlight, sp.decimals);
      });
    });
    document.querySelectorAll('[data-chart="' + sp.id + '"].year-btn').forEach(function (b) {
      b.addEventListener("click", function () {
        state.highlight = parseInt(b.getAttribute("data-idx"), 10);
        document.querySelectorAll('[data-chart="' + sp.id + '"].year-btn').forEach(function (x) { x.classList.toggle("active", x === b); });
        drawChart(sp.id, sp.key, state.type, state.highlight, sp.decimals);
      });
    });
  });
}

function kpiCards() {
  return NUSA.kpi.map(function (k) {
    return '<a class="kpi" href="' + k.href + '"><div class="kpi-label">' + esc(k.label) + '</div>' +
      '<div class="kpi-value">' + esc(k.fmt) + ' <span class="kpi-unit">' + esc(k.unit) + '</span></div>' +
      '<div class="kpi-detail">' + esc(k.detail) + '</div>' +
      '<div class="kpi-source">Sumber: ' + esc(k.source) + '</div></a>';
  }).join("");
}

function topProvinces(n) {
  const sorted = NUSA.provinsi.slice().sort(function (a, b) { return b.penduduk - a.penduduk; });
  return sorted.slice(0, n).map(function (p, i) {
    return '<tr><td>' + (i + 1) + '</td><td>' + esc(p.nama) + '</td>' +
      '<td class="num">' + esc(fmtID(p.penduduk, 2)) + '</td>' +
      '<td class="num">' + esc(fmtID(p.penduduk / 281.6 * 100, 2)) + '%</td></tr>';
  }).join("");
}

var PAGES = {
  beranda: {
    title: "Beranda",
    render: function () {
      return '<section class="hero"><p class="eyebrow">Portal statistik Indonesia</p>' +
        '<h1>Angka Indonesia,<br>terbuka untuk semua.</h1>' +
        '<p class="lede">NusaStat merangkum angka-angka resmi tentang penduduk, ekonomi, pekerjaan, harga, dan kemiskinan Indonesia — tiap angka disertai sumber dan tahunnya, agar Anda bisa memeriksa sendiri.</p>' +
        '<p class="hero-meta">' + esc(NUSA.meta.updated) + '</p></section>' +
        chartBlock("home-penduduk", "penduduk", 2) +
        '<section><h2 class="section-title">Indikator utama 2024</h2><div class="kpi-grid">' + kpiCards() + '</div></section>' +
        '<section class="two-col"><div class="card"><h2>Rilis terbaru</h2>' +
        NUSA.rilis.map(function (r) {
          return '<article class="rilis"><div class="rilis-date">' + esc(r.date) + '</div>' +
            '<h3>' + esc(r.title) + '</h3><p>' + esc(r.text) + '</p>' +
            '<p class="source">Sumber: ' + esc(r.source) + '</p></article>';
        }).join("") + '</div>' +
        '<div class="card"><h2>Lima provinsi berpenduduk terbanyak</h2>' +
        '<table class="tbl"><thead><tr><th>#</th><th>Provinsi</th><th class="num">Juta jiwa</th><th class="num">Pangsa</th></tr></thead>' +
        '<tbody>' + topProvinces(5) + '</tbody></table>' +
        sourceLine("BPS, Juni 2024. Pangsa terhadap total nasional 281,6 juta jiwa.") +
        '<p><a class="btn" href="#/provinsi">Lihat 38 provinsi →</a></p></div></section>' +
        '<section><h2 class="section-title">Jelajahi datanya</h2><div class="explore-grid">' +
        exploreCard("Penduduk", "281,6 juta jiwa pada 2024, tersebar di 38 provinsi dan 17.380 pulau.", "#/penduduk") +
        exploreCard("Ekonomi", "Tumbuh 5,03% pada 2024; PDB Rp22.139 triliun.", "#/ekonomi") +
        exploreCard("Ketenagakerjaan", "Pengangguran 4,91%; angkatan kerja 152,11 juta orang.", "#/ketenagakerjaan") +
        exploreCard("Harga & Inflasi", "Inflasi 2024 sebesar 1,57%, terendah sejak 2019.", "#/harga") +
        exploreCard("Kemiskinan", "8,57% penduduk miskin pada September 2024.", "#/kemiskinan") +
        exploreCard("Provinsi", "Bandingkan 38 provinsi: penduduk, pangsa, dan peringkat.", "#/provinsi") +
        '</div></section>';
    },
    bind: function () { bindCharts([{ id: "home-penduduk", key: "penduduk", decimals: 2 }]); }
  },

  penduduk: {
    title: "Penduduk",
    render: function () {
      return pageHead("Penduduk", "Siapa dan di mana penduduk Indonesia tinggal — jumlah, sebaran, dan kualitas hidupnya.") +
        chartBlock("penduduk", "penduduk", 2) +
        chartBlock("ipm", "ipm", 2) +
        '<section class="card"><h2>Fakta penduduk</h2><div class="fact-grid">' + factRows(NUSA.pendudukFacts) + '</div>' +
        '<p class="note">Tiga provinsi di Pulau Jawa — Jawa Barat, Jawa Timur, dan Jawa Tengah — menampung sekitar 46% penduduk nasional. Kepadatan tertinggi ada di DKI Jakarta, sementara provinsi paling sedikit penduduknya adalah Kalimantan Utara (0,74 juta jiwa).</p>' +
        sourceLine("BPS, Statistical Yearbook of Indonesia 2024 dan Hasil Proyeksi Penduduk 2020–2050.") +
        '</section>';
    },
    bind: function () {
      bindCharts([{ id: "penduduk", key: "penduduk", decimals: 2 }, { id: "ipm", key: "ipm", decimals: 2 }]);
    }
  },

  ekonomi: {
    title: "Ekonomi",
    render: function () {
      return pageHead("Ekonomi", "Seberapa besar dan seberapa cepat ekonomi Indonesia bergerak — pertumbuhan, nilai PDB, dan perdagangan.") +
        chartBlock("ekonomi", "ekonomi", 2) +
        '<section class="card"><h2>Angka kunci 2024</h2><div class="fact-grid">' + factRows(NUSA.ekonomiFacts) + '</div>' +
        '<p class="note">Ekonomi 2024 tumbuh 5,03%, sedikit melambat dari 5,05% pada 2023. Dari sisi produksi, lapangan usaha Jasa Lainnya tumbuh paling cepat (9,80%). Dari sisi pengeluaran, semua komponen tumbuh positif.</p>' +
        sourceLine("BPS, Berita Resmi Statistik, 5 Februari 2025.") +
        '</section>';
    },
    bind: function () { bindCharts([{ id: "ekonomi", key: "ekonomi", decimals: 2 }]); }
  },

  ketenagakerjaan: {
    title: "Ketenagakerjaan",
    render: function () {
      return pageHead("Ketenagakerjaan", "Siapa yang bekerja, siapa yang mencari kerja, dan bagaimana pasar kerja pulih setelah pandemi.") +
        chartBlock("tpt", "tpt", 2) +
        '<section class="card"><h2>Pasar kerja, Agustus 2024</h2><div class="fact-grid">' + factRows(NUSA.kerjaFacts) + '</div>' +
        '<p class="note">Tingkat pengangguran terbuka turun setiap tahun sejak puncak pandemi 7,07% pada Agustus 2020. Pada Agustus 2024, dari 215,37 juta penduduk usia kerja, 152,11 juta masuk angkatan kerja dan 144,64 juta di antaranya bekerja.</p>' +
        sourceLine("BPS, Keadaan Ketenagakerjaan Indonesia, Agustus 2024.") +
        '</section>';
    },
    bind: function () { bindCharts([{ id: "tpt", key: "tpt", decimals: 2 }]); }
  },

  harga: {
    title: "Harga & Inflasi",
    render: function () {
      return pageHead("Harga & Inflasi", "Seberapa cepat harga-harga naik — dan tahun mana yang paling terasa di dompet.") +
        chartBlock("inflasi", "inflasi", 2) +
        '<section class="card"><h2>Yang perlu diketahui</h2><div class="fact-grid">' + factRows(NUSA.hargaFacts) + '</div>' +
        '<p class="note">Inflasi 2022 melonjak ke 5,51% — tertinggi dalam enam tahun terakhir — seiring penyesuaian harga bahan bakar. Setelah itu inflasi kembali turun: 2,61% pada 2023 dan 1,57% pada 2024, di bawah batas bawah sasaran Bank Indonesia.</p>' +
        sourceLine("BPS, Berita Resmi Statistik; Bank Indonesia, 2024.") +
        '</section>';
    },
    bind: function () { bindCharts([{ id: "inflasi", key: "inflasi", decimals: 2 }]); }
  },

  kemiskinan: {
    title: "Kemiskinan",
    render: function () {
      return pageHead("Kemiskinan", "Berapa banyak penduduk yang hidup di bawah garis kemiskinan — dan ke mana arahnya.") +
        chartBlock("kemiskinan", "kemiskinan", 2) +
        '<section class="card"><h2>Potret September 2024</h2><div class="fact-grid">' + factRows(NUSA.miskinFacts) + '</div>' +
        '<p class="note">Persentase penduduk miskin September 2024 sebesar 8,57% adalah yang terendah sejak data kemiskinan pertama kali dirilis. Kemiskinan di perdesaan (11,34%) masih hampir dua kali lipat perkotaan (6,66%). Garis kemiskinan Rp595.242 per kapita per bulan, dengan makanan menyumbang sekitar tiga perempatnya.</p>' +
        sourceLine("BPS, Profil Kemiskinan di Indonesia, September 2024.") +
        '</section>';
    },
    bind: function () { bindCharts([{ id: "kemiskinan", key: "kemiskinan", decimals: 2 }]); }
  },

  provinsi: {
    title: "Provinsi",
    render: function () {
      return pageHead("Provinsi", "Penduduk 38 provinsi, pertengahan 2024. Klik judul kolom untuk mengurutkan, ketik untuk mencari, atau bandingkan dua provinsi.") +
        '<section class="card"><h2>Bandingkan dua provinsi</h2>' +
        '<div class="compare-controls">' +
        '<label>Provinsi A <select id="cmp-a"></select></label>' +
        '<label>Provinsi B <select id="cmp-b"></select></label>' +
        '</div><div id="cmp-out"></div></section>' +
        '<section class="card"><h2>Semua provinsi</h2>' +
        '<div class="table-tools"><input id="prov-search" type="search" placeholder="Cari provinsi…" aria-label="Cari provinsi">' +
        '<span class="table-count" id="prov-count"></span></div>' +
        '<div class="table-wrap"><table class="tbl sortable"><thead><tr>' +
        '<th data-sort="rank">Peringkat</th><th data-sort="nama">Provinsi</th>' +
        '<th data-sort="penduduk" class="num">Penduduk (juta jiwa)</th><th data-sort="pangsa" class="num">Pangsa</th>' +
        '</tr></thead><tbody id="prov-body"></tbody></table></div>' +
        sourceLine("BPS, Juni 2024 (Statistical Yearbook of Indonesia 2024). Angka memakai pembulatan satu desimal; total nasional 281,6 juta jiwa.") +
        '</section>';
    },
    bind: function () { bindProvinsi(); }
  }
};

function pageHead(title, intro) {
  return '<section class="page-head"><h1>' + esc(title) + '</h1><p class="lede">' + esc(intro) + '</p></section>';
}

function exploreCard(title, text, href) {
  return '<a class="explore" href="' + href + '"><h3>' + esc(title) + '</h3><p>' + esc(text) + '</p><span class="explore-link">Buka →</span></a>';
}

// ---- Halaman provinsi: tabel + perbandingan ----

function rankedProvinces() {
  const sorted = NUSA.provinsi.slice().sort(function (a, b) { return b.penduduk - a.penduduk; });
  const rank = {};
  sorted.forEach(function (p, i) { rank[p.nama] = i + 1; });
  return NUSA.provinsi.map(function (p) {
    return { nama: p.nama, penduduk: p.penduduk, pangsa: p.penduduk / 281.6 * 100, rank: rank[p.nama] };
  });
}

function renderProvRows() {
  const rows = rankedProvinces().filter(function (p) {
    return p.nama.toLowerCase().indexOf(provQuery) !== -1;
  });
  rows.sort(function (a, b) {
    const k = provSort.key;
    const d = (a[k] < b[k]) ? -1 : (a[k] > b[k]) ? 1 : 0;
    return d * provSort.dir;
  });
  const body = document.getElementById("prov-body");
  if (!body) return;
  body.innerHTML = rows.map(function (p) {
    return '<tr><td>' + p.rank + '</td><td>' + esc(p.nama) + '</td>' +
      '<td class="num">' + esc(fmtID(p.penduduk, 2)) + '</td>' +
      '<td class="num">' + esc(fmtID(p.pangsa, 2)) + '%</td></tr>';
  }).join("");
  const count = document.getElementById("prov-count");
  if (count) count.textContent = rows.length + " dari 38 provinsi";
  document.querySelectorAll("th[data-sort]").forEach(function (th) {
    const k = th.getAttribute("data-sort");
    th.textContent = th.textContent.replace(/ [▲▼]$/, "");
    if (provSort.key === k) th.textContent += provSort.dir === 1 ? " ▲" : " ▼";
  });
}

function renderCompare() {
  const a = document.getElementById("cmp-a");
  const b = document.getElementById("cmp-b");
  const out = document.getElementById("cmp-out");
  if (!a || !b || !out) return;
  const pa = NUSA.provinsi.find(function (p) { return p.nama === a.value; });
  const pb = NUSA.provinsi.find(function (p) { return p.nama === b.value; });
  if (!pa || !pb) return;
  const big = pa.penduduk >= pb.penduduk ? pa : pb;
  const small = pa.penduduk >= pb.penduduk ? pb : pa;
  const ratio = (big.penduduk / small.penduduk).toFixed(1).replace(".", ",");
  out.innerHTML = compareBars(pa, pb) +
    '<p class="note">' + esc(big.nama) + ' berpenduduk ' + esc(ratio) +
    ' kali ' + esc(small.nama) + '. Bersama-sama, keduanya menampung ' +
    esc(fmtID((pa.penduduk + pb.penduduk) / 281.6 * 100, 1)) +
    '% penduduk Indonesia (BPS, Juni 2024).</p>';
}

function bindProvinsi() {
  renderProvRows();
  const search = document.getElementById("prov-search");
  if (search) search.addEventListener("input", function () {
    provQuery = search.value.trim().toLowerCase();
    renderProvRows();
  });
  document.querySelectorAll("th[data-sort]").forEach(function (th) {
    th.addEventListener("click", function () {
      const k = th.getAttribute("data-sort");
      if (provSort.key === k) provSort.dir = -provSort.dir;
      else { provSort.key = k; provSort.dir = (k === "nama") ? 1 : -1; }
      renderProvRows();
    });
  });
  const a = document.getElementById("cmp-a");
  const b = document.getElementById("cmp-b");
  if (a && b) {
    const opts = NUSA.provinsi.map(function (p) { return '<option value="' + esc(p.nama) + '">' + esc(p.nama) + '</option>'; }).join("");
    a.innerHTML = opts; b.innerHTML = opts;
    a.value = "Jawa Barat"; b.value = "Jawa Timur";
    a.addEventListener("change", renderCompare);
    b.addEventListener("change", renderCompare);
    renderCompare();
  }
}
