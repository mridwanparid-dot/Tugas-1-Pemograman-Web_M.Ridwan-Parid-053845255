// script.js

// =====================
// Helper umum
// =====================

// Greeting berdasarkan jam lokal
function getGreeting() {
  const jam = new Date().getHours();
  if (jam >= 4 && jam < 11) return "Selamat pagi";
  if (jam >= 11 && jam < 15) return "Selamat siang";
  if (jam >= 15 && jam < 18) return "Selamat sore";
  return "Selamat malam";
}

// Proteksi: halaman-halaman tertentu harus login dulu
function requireLogin() {
  if (!localStorage.getItem('isLogin')) {
    window.location.href = 'index.html';
  }
}

// =====================
// INDEX (LOGIN PAGE)
// =====================
function initLoginPage() {
  const form = document.getElementById('loginForm');
  if (!form) return; // bukan di index.html

  const modalLupa = document.getElementById('modalLupa');
  const modalDaftar = document.getElementById('modalDaftar');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();

    // dataPengguna berasal dari data.js
    const user = dataPengguna.find(u => u.email === email && u.password === password);

    if (!user) {
      alert('email/password yang anda masukkan salah');
      return;
    }

    // Simpan info login di localStorage (simulasi session)
    localStorage.setItem('isLogin', 'true');
    localStorage.setItem('namaUser', user.nama);
    localStorage.setItem('roleUser', user.role);
    localStorage.setItem('lokasiUser', user.lokasi);

    window.location.href = 'dashboard.html';
  });

  // Tombol-modal lupa password & daftar
  const btnLupa = document.getElementById('btnLupa');
  const btnDaftar = document.getElementById('btnDaftar');
  const closeLupa = document.getElementById('closeLupa');
  const closeDaftar = document.getElementById('closeDaftar');
  const btnKirimReset = document.getElementById('btnKirimReset');
  const btnSimpanDaftar = document.getElementById('btnSimpanDaftar');

  if (btnLupa && modalLupa) {
    btnLupa.onclick = () => modalLupa.style.display = 'flex';
  }
  if (btnDaftar && modalDaftar) {
    btnDaftar.onclick = () => modalDaftar.style.display = 'flex';
  }
  if (closeLupa && modalLupa) {
    closeLupa.onclick = () => modalLupa.style.display = 'none';
  }
  if (closeDaftar && modalDaftar) {
    closeDaftar.onclick = () => modalDaftar.style.display = 'none';
  }
  if (btnKirimReset && modalLupa) {
    btnKirimReset.onclick = () => {
      alert('Link reset password telah dikirim (simulasi).');
      modalLupa.style.display = 'none';
    };
  }
  if (btnSimpanDaftar && modalDaftar) {
    btnSimpanDaftar.onclick = () => {
      alert('Pendaftaran berhasil (simulasi, tidak menyimpan ke dataPengguna).');
      modalDaftar.style.display = 'none';
    };
  }

  window.addEventListener('click', (e) => {
    if (e.target === modalLupa) modalLupa.style.display = 'none';
    if (e.target === modalDaftar) modalDaftar.style.display = 'none';
  });
}

// =====================
// DASHBOARD
// =====================
function initDashboardPage() {
  const greetingEl = document.getElementById('greeting');
  if (!greetingEl) return; // bukan di dashboard.html

  requireLogin();

  const namaUserEl = document.getElementById('namaUser');
  const roleUserEl = document.getElementById('roleUser');
  const lokasiUserEl = document.getElementById('lokasiUser');
  const btnLogout = document.getElementById('btnLogout');

  greetingEl.textContent = getGreeting();
  if (namaUserEl) namaUserEl.textContent = localStorage.getItem('namaUser') || '-';
  if (roleUserEl) roleUserEl.textContent = localStorage.getItem('roleUser') || '-';
  if (lokasiUserEl) lokasiUserEl.textContent = localStorage.getItem('lokasiUser') || '-';

  if (btnLogout) {
    btnLogout.onclick = () => {
      localStorage.clear();
      window.location.href = 'index.html';
    };
  }

  // Statistik sederhana dari dataBahanAjar (data.js)
  const statTotalStok = document.getElementById('statTotalStok');
  const statJudul = document.getElementById('statJudul');
  const statStokRendah = document.getElementById('statStokRendah');

  if (typeof dataBahanAjar !== 'undefined') {
    const totalStok = dataBahanAjar.reduce((sum, item) => sum + item.stok, 0);
    const jumlahJudul = dataBahanAjar.length;
    const stokRendah = dataBahanAjar.filter(item => item.stok < 200).length;

    if (statTotalStok) statTotalStok.textContent = totalStok.toLocaleString('id-ID');
    if (statJudul) statJudul.textContent = jumlahJudul;
    if (statStokRendah) statStokRendah.textContent = stokRendah;
  }
}

// =====================
// TRACKING PENGIRIMAN
// =====================
function initTrackingPage() {
  const btnCari = document.getElementById('btnCari');
  if (!btnCari) return; // bukan di tracking.html

  requireLogin();

  const hasilDiv = document.getElementById('hasilTracking');
  const notFoundDiv = document.getElementById('notFound');
  const listPerjalanan = document.getElementById('listPerjalanan');

  btnCari.addEventListener('click', function () {
    const input = document.getElementById('noDO');
    const noDO = input ? input.value.trim() : '';
    const data = dataTracking[noDO]; // dataTracking dari data.js

    if (!data) {
      if (hasilDiv) hasilDiv.style.display = 'none';
      if (notFoundDiv) notFoundDiv.style.display = 'block';
      return;
    }

    if (notFoundDiv) notFoundDiv.style.display = 'none';
    if (hasilDiv) hasilDiv.style.display = 'block';

    const noDOText = document.getElementById('noDOText');
    const namaMhs = document.getElementById('namaMhs');
    const statusKirim = document.getElementById('statusKirim');
    const ekspedisi = document.getElementById('ekspedisi');
    const tglKirim = document.getElementById('tglKirim');
    const paketLokasi = document.getElementById('paketLokasi');
    const totalBayar = document.getElementById('totalBayar');

    if (noDOText) noDOText.textContent = data.nomorDO;
    if (namaMhs) namaMhs.textContent = data.nama;
    if (statusKirim) statusKirim.textContent = data.status;
    if (ekspedisi) ekspedisi.textContent = data.ekspedisi;
    if (tglKirim) tglKirim.textContent = data.tanggalKirim;
    if (paketLokasi) paketLokasi.textContent = data.paket;
    if (totalBayar) totalBayar.textContent = data.total;

    if (listPerjalanan) {
      listPerjalanan.innerHTML = '';
      data.perjalanan.forEach(item => {
        const li = document.createElement('li');
        const timeEl = document.createElement('time');
        const span = document.createElement('span');

        timeEl.textContent = item.waktu;
        span.textContent = item.keterangan;

        li.appendChild(timeEl);
        li.appendChild(span);
        listPerjalanan.appendChild(li);
      });
    }
  });
}

// =====================
// STOK BAHAN AJAR
// =====================
function initStokPage() {
  // elemen-elemen yang diperlukan
  const table = document.getElementById('tabelStok');
  const bookGrid = document.getElementById('bookGrid');
  const form = document.getElementById('formStokBaru');

  // kalau satu saja tidak ada, berarti ini bukan stok.html → stop
  if (!table || !bookGrid || !form) return;

  requireLogin();

  const tableBody = table.querySelector('tbody');
  if (!tableBody) return;

  // Render tabel ringkas
  function renderTabel() {
    tableBody.innerHTML = '';
    dataBahanAjar.forEach((item, index) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${index + 1}</td>
        <td>${item.kodeLokasi}</td>
        <td>${item.kodeBarang}</td>
        <td>${item.namaBarang}</td>
        <td>${item.jenisBarang}</td>
        <td>${item.edisi}</td>
        <td>${item.stok}</td>
      `;
      tableBody.appendChild(tr);
    });
  }

  // Render grid kartu dengan cover
  function renderGrid() {
    bookGrid.innerHTML = '';
    dataBahanAjar.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'book-card';

      const coverWrap = document.createElement('div');
      coverWrap.className = 'book-cover-wrap';

      const img = document.createElement('img');
      img.src = item.cover || 'img/default_cover.jpg';
      img.alt = item.namaBarang;

      const badge = document.createElement('span');
      badge.className = 'book-badge';
      badge.textContent = item.jenisBarang;

      coverWrap.appendChild(img);
      coverWrap.appendChild(badge);

      const body = document.createElement('div');
      body.className = 'book-body';

      const title = document.createElement('div');
      title.className = 'book-title';
      title.textContent = item.namaBarang;

      const meta = document.createElement('div');
      meta.className = 'book-meta';
      meta.textContent = `${item.kodeBarang} • ${item.kodeLokasi} • Edisi ${item.edisi}`;

      const stock = document.createElement('div');
      stock.className = 'book-stock';
      stock.innerHTML = `Stok tersedia: <strong>${item.stok}</strong>`;

      body.appendChild(title);
      body.appendChild(meta);
      body.appendChild(stock);

      card.appendChild(coverWrap);
      card.appendChild(body);
      bookGrid.appendChild(card);
    });
  }

  // Render awal
  renderTabel();
  renderGrid();

  // Tambah stok baru via form
  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const kodeLokasi = document.getElementById('kodeLokasiBaru').value.trim();
    const kodeBarang = document.getElementById('kodeBarangBaru').value.trim();
    const namaBarang = document.getElementById('namaBaru').value.trim();
    const jenisBarang = document.getElementById('jenisBaru').value.trim();
    const edisi = document.getElementById('edisiBaru').value.trim();
    const stok = parseInt(document.getElementById('stokBaru').value, 10);
    const cover = document.getElementById('coverBaru').value.trim();

    if (!kodeLokasi || !kodeBarang || !namaBarang || !jenisBarang || !edisi || isNaN(stok)) {
      alert('Semua field wajib diisi.');
      return;
    }

    dataBahanAjar.push({
      kodeLokasi,
      kodeBarang,
      namaBarang,
      jenisBarang,
      edisi,
      stok,
      cover: cover || ''
    });

    renderTabel();
    renderGrid();
    form.reset();
    alert('Stok baru berhasil ditambahkan (simulasi).');
  });
}

// =====================
// Inisialisasi semua halaman
// =====================
document.addEventListener('DOMContentLoaded', () => {
  initLoginPage();
  initDashboardPage();
  initTrackingPage();
  initStokPage();
});
