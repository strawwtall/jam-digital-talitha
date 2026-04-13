function tampilkanJam() {
  let sekarang = new Date();

  let hari = sekarang.getDay();
  let tanggal = sekarang.getDate();
  let bulan = sekarang.getMonth();
  let tahun = sekarang.getFullYear();

  let jam = sekarang.getHours();
  let menit = sekarang.getMinutes();
  let detik = sekarang.getSeconds();

  // format 2 digit
  jam = String(jam).padStart(2, "0");
  menit = String(menit).padStart(2, "0");
  detik = String(detik).padStart(2, "0");

  // nama hari
  let namaHari = ["Minggu","Senin","Selasa","Rabu","Kamis","Jumat","Sabtu"];

  // nama bulan
  let namaBulan = [
    "Januari","Februari","Maret","April","Mei","Juni",
    "Juli","Agustus","September","Oktober","November","Desember"
  ];

  // tampilkan tanggal
  document.getElementById("tanggal").innerHTML =
    `${namaHari[hari]}, ${tanggal} ${namaBulan[bulan]} ${tahun}`;

  // tampilkan jam
  document.getElementById("jam").innerHTML =
    `${jam}<span class='kedip'>:</span>${menit}<span class='kedip'>:</span>${detik}`;
}

// update tiap 1 detik
setInterval(tampilkanJam, 1000);

// tampil pertama kali
tampilkanJam();