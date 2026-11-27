// NusaStat — router hash dan pemuat halaman (satu pekerjaan: rute → tampilan).

var ROUTES = {
  "": "beranda",
  "/": "beranda",
  "/penduduk": "penduduk",
  "/ekonomi": "ekonomi",
  "/ketenagakerjaan": "ketenagakerjaan",
  "/harga": "harga",
  "/kemiskinan": "kemiskinan",
  "/provinsi": "provinsi"
};

function currentRoute() {
  const hash = window.location.hash || "#/";
  const path = hash.slice(1);
  return ROUTES[path] || "beranda";
}

function render() {
  const key = currentRoute();
  const page = PAGES[key];
  const app = document.getElementById("app");
  app.innerHTML = page.render();
  document.title = page.title + " — NusaStat";
  document.querySelectorAll(".nav a").forEach(function (a) {
    a.classList.toggle("active", a.getAttribute("data-route") === key);
    if (a.getAttribute("data-route") === key) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  page.bind();
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", render);
render();
