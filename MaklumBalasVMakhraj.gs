/**
 * V-MAKHRAJ: SIMPANAN MAKLUM BALAS (Google Sheets + Apps Script)
 * ----------------------------------------------------------------
 * Skrip ini menjadikan satu Google Sheet sebagai "database" maklum balas.
 * Website menghantar komen ke sini dan membaca semula senarai komen untuk dipaparkan.
 *
 * CARA PASANG (sekali sahaja):
 *  1. Buka https://sheets.google.com dan buat spreadsheet baharu, contoh nama: "Maklum Balas V-Makhraj".
 *  2. Dalam spreadsheet itu: menu Extensions (Sambungan) > Apps Script.
 *  3. Padam kod yang ada, tampal SEMUA kod fail ini, kemudian tekan Simpan.
 *  4. Tekan Deploy (Gunakan) > New deployment (Penggunaan baharu).
 *       - Ikon gear > pilih "Web app"
 *       - Execute as (Laksanakan sebagai): Me (Saya)
 *       - Who has access (Siapa boleh akses): Anyone (Sesiapa sahaja)
 *     Tekan Deploy, benarkan akses (Advanced > Go to ... > Allow).
 *  5. Salin "Web app URL" (berakhir dengan /exec) dan tampal ke dalam data2.js:
 *       const MAKLUM_BALAS_URL = 'https://script.google.com/macros/s/..../exec';
 *
 * MENGURUS KOMEN:
 *  - Semua komen masuk ke helaian "MaklumBalas".
 *  - Untuk sembunyikan komen yang tidak sesuai, tukar lajur "papar" kepada FALSE. Komen itu hilang dari website.
 *  - Jika mahu semak dahulu sebelum dipaparkan, tukar AUTO_PAPAR di bawah kepada false
 *    (komen baharu masuk sebagai FALSE; tukar kepada TRUE untuk paparkan).
 *  - Jika kod ini diubah, buat Deploy > Manage deployments > Edit > Version: New version.
 */

const AUTO_PAPAR = true;     // true = komen terus dipaparkan; false = perlu kelulusan dahulu
const HAD_PAPAR = 60;        // bilangan komen terbaru yang dihantar ke website
const NAMA_HELAIAN = 'MaklumBalas';
// Perkataan yang ditapis (boleh tambah sendiri, huruf kecil)
const KATA_LARANG = ['bodoh', 'babi', 'sial', 'celaka', 'bangsat', 'pukimak', 'puki', 'lancau', 'kimak', 'butoh', 'pantat', 'fuck', 'shit', 'bitch'];

function helaian() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(NAMA_HELAIAN);
  if (!sh) {
    sh = ss.insertSheet(NAMA_HELAIAN);
    sh.appendRow(['masa', 'nama', 'rating', 'komen', 'papar']);
    sh.setFrozenRows(1);
  }
  return sh;
}

function jsonOut(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// Website membaca senarai komen
function doGet() {
  const data = helaian().getDataRange().getValues().slice(1);
  const senarai = data
    .filter(r => r[4] === true || String(r[4]).toUpperCase() === 'TRUE')
    .map(r => ({ masa: new Date(r[0]).getTime(), nama: String(r[1]), rating: Number(r[2]) || 0, komen: String(r[3]) }))
    .sort((a, b) => b.masa - a.masa);
  const jumlah = senarai.length;
  const purata = jumlah ? senarai.reduce((s, x) => s + x.rating, 0) / jumlah : 0;
  return jsonOut({ ok: true, jumlah: jumlah, purata: Math.round(purata * 10) / 10, senarai: senarai.slice(0, HAD_PAPAR) });
}

function bersih(t, had) {
  return String(t || '').replace(/[<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, had);
}
function tapis(t) {
  let h = t;
  KATA_LARANG.forEach(k => { h = h.replace(new RegExp('\\b' + k + '\\b', 'gi'), '*'.repeat(k.length)); });
  return h;
}

// Website menghantar komen baharu
function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents || '{}');
    if (d.lapik) return jsonOut({ ok: true }); // perangkap bot: medan tersembunyi diisi
    const nama = tapis(bersih(d.nama, 30)) || 'Tanpa nama';
    const komen = tapis(bersih(d.komen, 300));
    const rating = Math.max(1, Math.min(5, parseInt(d.rating, 10) || 0));
    if (komen.length < 3) return jsonOut({ ok: false, ralat: 'Komen terlalu pendek.' });
    const kunci = LockService.getScriptLock(); kunci.waitLock(10000);
    try { helaian().appendRow([new Date(), nama, rating, komen, AUTO_PAPAR]); }
    finally { kunci.releaseLock(); }
    return jsonOut({ ok: true, dipapar: AUTO_PAPAR });
  } catch (err) {
    return jsonOut({ ok: false, ralat: 'Ralat pelayan.' });
  }
}
