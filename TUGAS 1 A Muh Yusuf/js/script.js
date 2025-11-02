// LOGIN
function login() {
  const email = document.getElementById("email").value;
  const pass = document.getElementById("password").value;

  const user = dataPengguna.find(
    (u) => u.email === email && u.password === pass
  );

  if (!user) {
    alert("Email atau password salah! 😭");
  } else {
    alert("Login Berhasil ✅");
    window.location.href = "dashboard.html";
  }
}

// MODAL
function openModal(id) {
  document.getElementById(id).style.display = "block";
}

function closeModal(id) {
  document.getElementById(id).style.display = "none";
}

// TRACKING
function cariTracking() {
  const no = document.getElementById("noDO").value;
  const data = dataTracking[no];

  const div = document.getElementById("hasil");

  if (!data) {
    div.innerHTML = "<p>Nomor DO tidak ditemukan ❌</p>";
    return;
  }

  let perjalanan = "";
  data.perjalanan.forEach((p) => {
    perjalanan += `<li>${p.waktu} — ${p.keterangan}</li>`;
  });

  div.innerHTML = `
    <h3>${data.nama}</h3>
    <p>Status: <b>${data.status}</b></p>
    <p>Ekspedisi: ${data.ekspedisi}</p>
    <p>Tanggal Kirim: ${data.tanggalKirim}</p>
    <p>Paket: ${data.paket}</p>
    <p>Total: ${data.total}</p>
    <h4>Riwayat Perjalanan:</h4>
    <ul>${perjalanan}</ul>
  `;
}

// STOK
window.onload = function () {
  if (document.getElementById("tabelStok")) {
    const tbody = document.querySelector("#tabelStok tbody");

    dataBahanAjar.forEach((b) => {
      tbody.innerHTML += `
        <tr>
          <td>${b.kodeLokasi}</td>
          <td>${b.kodeBarang}</td>
          <td>${b.namaBarang}</td>
          <td>${b.jenisBarang}</td>
          <td>${b.edisi}</td>
          <td>${b.stok}</td>
        </tr>
      `;
    });
  }
};

function tambahStok() {
  const tbody = document.querySelector("#tabelStok tbody");

  tbody.innerHTML += `
    <tr>
      <td>NEW001</td>
      <td>BARU9999</td>
      <td>Barang Baru</td>
      <td>BMP</td>
      <td>1</td>
      <td>100</td>
    </tr>
  `;

  alert("Stok baru ditambahkan ✅");
}
