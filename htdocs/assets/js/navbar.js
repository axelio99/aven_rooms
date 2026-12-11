document.addEventListener("DOMContentLoaded", () => {
  const halamanSekarang = window.location.pathname
    .replace(/\/+$/, "")
    .toLowerCase();

  document.querySelectorAll(".navlist a[href]").forEach((link) => {
    const href = link.getAttribute("href");

    if (!href || href === "#") return;

    const alamatLink = new URL(href, window.location.href).pathname
      .replace(/\/+$/, "")
      .toLowerCase();

    const aktif = alamatLink === halamanSekarang;

    link.classList.toggle("aktif", aktif);

    if (aktif) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
});