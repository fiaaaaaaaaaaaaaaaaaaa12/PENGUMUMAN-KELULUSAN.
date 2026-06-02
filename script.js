const siswaLulus = [
  "M.ABD ASIS",
  "MUH.FAIZ ARBANI",
  "MUHAMMAD AKBAR KADIR",
  "MUHAMMAD AYARIF RAHMAN",
  "FARHAN PAWES",
  "AINUN  JARIAH  RAMADHAN",
  "AULIA  IZZATUNNISA",
  "AZ ZAHRA NUR  FADHILA",
  "HUMAIRAH VINAYA",
  "HUSNUL  KHATIMAH",
  "MUFIDA SALSABILA",
  "PUTRI ZAHRA HASAR",
  "SYAKIRAH AS SYAHRA",
  "MUFIDA SAHAR",
];

function cekKelulusan() {
  const nama = document.getElementById("nama").value.trim();
  const loading = document.getElementById("loading");
  const hasil = document.getElementById("hasil");

  if (nama === "") {
    alert("Masukkan nama terlebih dahulu");
    return;
  }

  hasil.innerHTML = "";

  const proses = [
    "🔍 Memeriksa data siswa...",
    "📊 Memvalidasi hasil akhir...",
    "🎓 Menentukan status kelulusan...",
  ];

  let i = 0;

  loading.innerHTML = proses[0];

  const interval = setInterval(() => {
    i++;

    if (i < proses.length) {
      loading.innerHTML = proses[i];
    }
  }, 1500);

  setTimeout(() => {
    clearInterval(interval);

    loading.innerHTML = "";

    if (siswaLulus.includes(nama)) {
      confetti({
        particleCount: 250,
        spread: 180,
        origin: { y: 0.6 },
      });

      hasil.innerHTML = `
            <div class="card lulus">
                <h2>🎉 SELAMAT  ANDA DINYATAKAN 🎉</h2>

                <div class="nama">${nama}</div>

                <div class="status">
                    LULUS
                </div>

                <div class="keterangan">
                    Dinyatakan lulus dari
                    SD NEGERI 7 TEKOLABBUA
                    Kelas VI SD Tahun Pelajaran 2025/2026
                </div>

                <br>

                <small>
                Semoga sukses pada jenjang pendidikan berikutnya.
                </small>
            </div>
            `;
    } else {
      hasil.innerHTML = `
            <div class="card lulus">
                <h2>MOHON MAAF ANDA DINYATAKAN TIDAK LULUS</h2>

                <br>

                <p>
                Tetap semangat dan jangan menyerah! Teruslah belajar dan berusaha untuk meraih kesuksesan di masa depan. sampai jumpa tahun depan
                </p>
            </div>
            `;
    }
  }, 6000);
}
