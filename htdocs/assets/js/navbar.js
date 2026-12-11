// Menandai link navbar aktif dan mengubah tombol "Masuk" sesuai status login.
(function () {
  function setActiveNavLink() {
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
  }

  function updateLoginButton() {
    const btn = document.querySelector(".btnMasuk");
    if (!btn) return;

    const inPages = window.location.pathname.includes("/pages/");
    const root = inPages ? "../" : "";
    const pagesDir = inPages ? "" : "pages/";

    fetch(`${root}api/auth/me.php`, { credentials: "same-origin" })
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        const user = json?.data?.user;
        if (!user) return;

        if (user.role === "admin") {
          btn.textContent = "Admin";
          btn.href = `${pagesDir}admin/index.html`;
        } else {
          const firstName = String(user.name || "Profil").trim().split(/\s+/)[0];
          btn.textContent = firstName;
          btn.href = `${pagesDir}profil.html`;
        }
      })
      .catch(() => {
        /* gagal cek sesi: biarkan tombol tetap "Masuk" */
      });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      setActiveNavLink();
      updateLoginButton();
    });
  } else {
    setActiveNavLink();
    updateLoginButton();
  }
})();
