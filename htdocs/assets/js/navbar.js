// Mengubah tombol "Masuk" di navbar sesuai status login (admin / customer / tamu).
(function () {
  const btn = document.querySelector('.btnMasuk');
  if (!btn) return;

  const inPages = window.location.pathname.includes('/pages/');
  const root = inPages ? '../' : '';
  const pagesDir = inPages ? '' : 'pages/';

  fetch(`${root}api/auth/me.php`, { credentials: 'same-origin' })
    .then((res) => (res.ok ? res.json() : null))
    .then((json) => {
      const user = json?.data?.user;
      if (!user) return;

      if (user.role === 'admin') {
        btn.textContent = 'Admin';
        btn.href = `${pagesDir}admin/index.html`;
      } else {
        const firstName = String(user.name || 'Profil').trim().split(/\s+/)[0];
        btn.textContent = firstName;
        btn.href = `${pagesDir}profil.html`;
      }
    })
    .catch(() => {
      /* gagal cek sesi: biarkan tombol tetap "Masuk" */
    });
})();
