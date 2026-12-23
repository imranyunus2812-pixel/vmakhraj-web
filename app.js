// ===== UTILITI =====
// Ikon SVG (set ikon ada dalam index.html). Contoh: ik('star', 'isi')
const ik = (nama, kelas = '') => `<svg class="ik ${kelas}" aria-hidden="true"><use href="#i-${nama}"/></svg>`;
const bintangSvg = (n, jumlah = 3) => ik('star', 'isi').repeat(n) + ik('star', 'pudar').repeat(jumlah - n);
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const rawak = a => a[Math.floor(Math.random() * a.length)];
// Kocok Fisher-Yates: setiap susunan mempunyai peluang yang sama
const kocok = a => {
    const b = [...a];
    for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; }
    return b;
};

let audioCtx;
function bunyi(jenis) {
    if (window.BISU) return;
    const urutan = {
        klik: [520], betul: [660, 880], salah: [300, 220], cp: [523, 659, 784],
        menang: [523, 659, 784, 1047], kalah: [392, 330, 262]
    }[jenis] || [520];
    try {
        audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
        urutan.forEach((f, i) => {
            const o = audioCtx.createOscillator(), g = audioCtx.createGain();
            o.frequency.value = f; o.type = 'sine';
            const t = audioCtx.currentTime + i * 0.14;
            g.gain.setValueAtTime(0.14, t);
            g.gain.exponentialRampToValueAtTime(0.001, t + 0.25);
            o.connect(g); g.connect(audioCtx.destination);
            o.start(t); o.stop(t + 0.3);
        });
    } catch (e) { /* abaikan */ }
}

// Sebutan bersukun (Belajar). Fail rakaman: assets/audio/<nama>-sukun.mp3
// (huruf mad: <nama>-mad.mp3, Al-Khaisyum: <nama>-ghunnah.mp3). Jika tiada, guna suara komputer.
// Huruf Al-Khaisyum (نّ, مّ) sentiasa guna rakaman ghunnah: assets/audio/nun-ghunnah.mp3 dan mim-ghunnah.mp3
function sebutHuruf(huruf, mk) {
    if (mk === 'khaisyum') sebutSukun(huruf, mk); else sebut(huruf);
}

function sebutSukun(huruf, mk) {
    const asas = typeof FAIL_AUDIO !== 'undefined' && FAIL_AUDIO[huruf];
    const akhiran = mk === 'jauf' ? '-mad' : mk === 'khaisyum' ? '-ghunnah' : '-sukun';
    sebut(huruf, { fail: asas ? asas + akhiran : null, teks: bacaSukun(huruf, mk) });
}

function sebut(huruf, pilihan) {
    if (window.BISU) return;
    // Suara komputer (ganti jika tiada fail audio)
    const tts = () => {
        const teks = pilihan ? pilihan.teks : huruf === 'ا' ? 'أَ' : huruf + 'َ';
        // Dalam aplikasi Android (APK): guna suara TextToSpeech Android
        if (window.AndroidTTS) { try { window.AndroidTTS.sebut(teks); } catch (e) { } return; }
        if (!('speechSynthesis' in window)) return;
        const u = new SpeechSynthesisUtterance(teks);
        u.lang = 'ar-SA'; u.rate = 0.7;
        speechSynthesis.cancel(); speechSynthesis.speak(u);
    };
    // Utamakan rakaman sebenar: assets/audio/<nama>.mp3 (lihat FAIL_AUDIO dalam data2.js)
    const fail = pilihan ? pilihan.fail : typeof FAIL_AUDIO !== 'undefined' && FAIL_AUDIO[huruf];
    if (!fail) { tts(); return; }
    let sekali = false; const ganti = () => { if (!sekali) { sekali = true; tts(); } };
    try {
        if (window._audioSemasa) window._audioSemasa.pause();
        const au = window._audioSemasa = new Audio(`assets/audio/${fail}.mp3`);
        au.addEventListener('error', ganti, { once: true });
        const p = au.play(); if (p && p.catch) p.catch(ganti);
    } catch (e) { ganti(); }
}

function confetti(n = 18) {
    const warna = ['#F0D58C', '#D9B563', '#22D3EE', '#34D399', '#A78BFA', '#F472B6'];
    for (let i = 0; i < n; i++) {
        const s = document.createElement('span');
        s.className = 'confetti'; s.style.background = rawak(warna);
        s.style.left = Math.random() * 100 + 'vw';
        s.style.animationDuration = 1.2 + Math.random() * 1.5 + 's';
        document.body.appendChild(s);
        setTimeout(() => s.remove(), 3000);
    }
}

// ===== PROFIL PEMAIN (dikongsi game) =====
function muatProfil() {
    try { return JSON.parse(localStorage.getItem('makhraj_profil') || 'null'); } catch (e) { return null; }
}

// ===== REKOD TERBAIK AKTIVITI (localStorage) =====
// Sim.rekod digunakan oleh aktiviti.js (Padanan, Susun, Seret, Tersembunyi)
function muatSim() {
    try { return Object.assign({ rekod: {} }, JSON.parse(localStorage.getItem('makhraj_adv') || '{}')); }
    catch (e) { return { rekod: {} }; }
}
let Sim = muatSim();
function simpanSim() { try { localStorage.setItem('makhraj_adv', JSON.stringify(Sim)); } catch (e) { } }

// ===== SEJARAH NAVIGASI (butang Kembali) =====
// Setiap kali pengguna berpindah tempat, tempat lama (halaman, skrol, makhraj yang dibuka) disimpan.
// Butang Kembali di bahagian atas, dan butang back telefon/pelayar, membawa pengguna ke tempat sebelumnya.
const Nav = {
    sejarah: [], akhir: 0, pulihSedang: false,
    keadaan() {
        return { view: document.body.dataset.tab || 'home', y: window.scrollY, detail: detailSemasa };
    },
    simpan() {
        if (this.pulihSedang) return;
        this.sejarah.push(this.keadaan());
        if (this.sejarah.length > 50) this.sejarah.shift();
        this.kemasButang();
    },
    // Butang Kembali hanya di luar halaman Utama
    kemasButang() { const b = $('#bar-kembali'); if (b) b.hidden = (document.body.dataset.tab || 'home') === 'home'; },
    // Dipanggil oleh butang Kembali: guna sejarah pelayar supaya butang back telefon turut serasi
    kembali() {
        bunyi('klik');
        if (this.sejarah.length) history.back();
        else papar('home', { tanpaSejarah: true }); // tiada sejarah (cth. buka terus dari pautan): ke Utama
    },
    pulih() {
        const k = this.sejarah.pop(); this.kemasButang();
        if (!k) return false;
        tutupModal();
        this.pulihSedang = true;
        papar(k.view, { tanpaSejarah: true });
        if (k.view === 'belajar' && k.detail) bukaDetail(k.detail);
        this.pulihSedang = false;
        // pulihkan kedudukan skrol selepas halaman siap dilukis
        setTimeout(() => window.scrollTo({ top: k.y, behavior: 'instant' }), 60);
        return true;
    }
};
window.addEventListener('popstate', () => {
    if (!Nav.pulih()) { // tiada sejarah dalaman: ikut alamat (#hash)
        const h = location.hash.slice(1);
        if (h && h !== document.body.dataset.tab && $('#view-' + h)) papar(h, { tanpaSejarah: true });
    }
});
let detailSemasa = null;

// ===== NAVIGASI =====
function papar(view, opsyen = {}) {
    const lama = document.body.dataset.tab;
    const tukar = lama && lama !== view;
    if (tukar && !opsyen.tanpaSejarah && !Nav.pulihSedang) {
        Nav.simpan(); Nav.akhir = performance.now();
        history.pushState({ v: view }, '', '#' + view);
    } else if (location.hash !== '#' + view) history.replaceState({ v: view }, '', '#' + view);
    if (view !== 'game') G.tok++;
    $$('.view').forEach(v => v.classList.toggle('aktif', v.id === 'view-' + view));
    const dalamAktiviti = ['aktiviti', 'game', 'padanan', 'susun', 'seret', 'sembunyi'].includes(view);
    const navAktif = dalamAktiviti ? 'aktiviti' : view === 'perbandingan' ? 'belajar' : view;
    $$('.nav-btn').forEach(b => b.classList.toggle('aktif', b.dataset.view === navAktif));
    document.body.dataset.tab = view; // bukan data-view: pendengar klik global mencari [data-view]
    Nav.kemasButang();
    if (view !== 'model3d') keluarPenuh3D();
    if (view === 'model3d') {
        // Panduan Model 3D muncul sendiri kali pertama halaman ini dibuka dalam satu sesi
        let sudah = false; try { sudah = sessionStorage.getItem('makhraj_panduan3d') === '1'; sessionStorage.setItem('makhraj_panduan3d', '1'); } catch (e) { }
        if (!sudah) setTimeout(() => { if (document.body.dataset.tab === 'model3d') tunjukPanduan3D(); }, 600);
    }
    window.scrollTo({ top: 0, behavior: tukar ? 'smooth' : 'instant' });
    if (view === 'belajar') {
        tutupDetail();
        // Panduan muncul sendiri kali pertama halaman Belajar dibuka dalam satu sesi
        let sudah = false; try { sudah = sessionStorage.getItem('makhraj_panduan') === '1'; sessionStorage.setItem('makhraj_panduan', '1'); } catch (e) { }
        if (!sudah) setTimeout(() => { if (document.body.dataset.tab === 'belajar' && $('#detail-makhraj').hidden) tunjukPanduan(); }, 500);
    }
    if (view === 'game') tunjukMulaKuiz();
    if (view === 'home') kemasHome();
    if (typeof Aktiviti !== 'undefined') Aktiviti.papar(view);
    if (typeof Animasi !== 'undefined') Animasi.view(view); // main semula animasi masuk
}
document.addEventListener('click', e => {
    const t = e.target.closest('[data-view]');
    if (t) { bunyi('klik'); papar(t.dataset.view); }
});

function kemasHome() { } // halaman Utama tiada statistik kuiz lagi

// ===== TEMA (cerah / gelap) =====
function setTema(t, animasi) {
    const h = document.documentElement;
    if (animasi) { h.classList.add('tukar-tema'); setTimeout(() => h.classList.remove('tukar-tema'), 400); }
    h.dataset.tema = t;
    try { localStorage.setItem('makhraj_tema', t); } catch (e) { }
    const m = $('meta[name="theme-color"]'); if (m) m.content = t === 'cerah' ? '#7CC6EE' : '#0B1233';
    const b = $('#btn-tema');
    if (b) { const lain = t === 'cerah' ? 'gelap' : 'cerah'; b.title = `Tukar ke tema ${lain}`; b.setAttribute('aria-label', `Tukar ke tema ${lain}`); }
}
function bina_tema() {
    setTema(document.documentElement.dataset.tema === 'gelap' ? 'gelap' : 'cerah');
    const b = $('#btn-tema'); if (!b) return;
    b.onclick = () => { bunyi('klik'); setTema(document.documentElement.dataset.tema === 'cerah' ? 'gelap' : 'cerah', true); };
}

// ===== SLAID HALAMAN UTAMA =====
function bina_slaid() {
    const baris = $('#slaid-baris'); if (!baris) return;
    const kad = $$('.kad-slaid', baris), no = $('#slaid-no');
    let i = 0;
    const set = (n, skrol = true) => {
        i = (n + kad.length) % kad.length;
        kad.forEach((k, j) => k.classList.toggle('aktif', j === i));
        if (no) no.textContent = `${i + 1}/${kad.length}`;
        if (skrol && baris.scrollWidth > baris.clientWidth + 4) // telefon: slaid melintang
            baris.scrollTo({ left: kad[i].offsetLeft - (baris.clientWidth - kad[i].offsetWidth) / 2, behavior: 'smooth' });
    };
    // butang anak panah dan nombor 1/3 telah dibuang; slaid masih boleh diseret (telefon) atau dihover (komputer)
    kad.forEach((k, j) => {
        k.addEventListener('mouseenter', () => set(j, false));
        k.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); k.click(); } });
    });
    let t; baris.addEventListener('scroll', () => { // telefon: kemas kini nombor semasa diseret
        clearTimeout(t); t = setTimeout(() => {
            const tengah = baris.scrollLeft + baris.clientWidth / 2;
            let dekat = 0, jarak = 1e9;
            kad.forEach((k, j) => { const d = Math.abs(k.offsetLeft + k.offsetWidth / 2 - tengah); if (d < jarak) { jarak = d; dekat = j; } });
            if (dekat !== i) set(dekat, false);
        }, 80);
    });
    set(0, false);
}

// ===== BELAJAR =====
function bina_belajar() {
    const grid = $('#grid-makhraj');
    grid.innerHTML = MAKHRAJ.map((m, i) => `
    <button class="kad-makhraj" data-id="${m.id}" style="--w:${m.warna}">
      <span class="arab-nama arab">${m.arab}</span>
      <span class="km-no">${i + 1}</span>
      <strong>${m.nama}</strong>
      <small>${m.terjemah}</small>
      <span class="huruf-mini arab">${[...new Set(m.tempat.flatMap(t => t.huruf))].map(h => `<span class="hm">${h}</span>`).join('')}</span>
      <span class="km-mula">Mula belajar ${ik('arrow-right')}</span>
    </button>`).join('');
    grid.addEventListener('click', e => {
        const k = e.target.closest('.kad-makhraj');
        if (k) { bunyi('klik'); bukaDetail(k.dataset.id); }
    });
}

// ===== PANDUAN BELAJAR (popup langkah demi langkah) =====
const PANDUAN_BELAJAR = [
    { ke: 'takrif', t: 'Apa itu makhraj?', p: 'Mula di sini. Baca maksud makhraj, makhraj am dan makhraj khas.' },
    { ke: 'pilih-makhraj', t: 'Pembahagian makhraj', p: 'Tekan kad makhraj mengikut turutan: Al-Jauf, Al-Halq, Al-Lisan, Asy-Syafatain dan Al-Khaisyum. Tekan setiap huruf untuk dengar sebutannya, dan kotak <b>Bersukun</b> untuk dengar sebutan makhraj yang betul.' },
    { ke: 'pilih-makhraj', t: 'Lihat dalam 3D', p: 'Dalam setiap makhraj, tekan <b>Tengok dalam 3D</b> untuk melihat tempat keluar huruf pada model kepala.' },
    { ke: 'keliru', t: 'Huruf keliru', p: 'Bandingkan huruf yang sering tertukar. Tekan <b>Lihat perbandingan</b> untuk menonton video.' },
    { ke: 'sifat', t: 'Sifat huruf', p: 'Selepas faham makhraj, pelajari cara setiap huruf disebut: bergetar, berdesis, melantun dan lain-lain.' },
    { ke: null, t: 'Uji kefahaman', p: 'Akhir sekali, pergi ke <b>Aktiviti</b> dan cuba kuiz serta permainan untuk menguji apa yang telah dipelajari.' }
];
// ===== PANDUAN MODEL 3D =====
const PANDUAN_3D = [
    { t: 'Pilih makhraj', p: 'Pilih bahagian mulut pada model untuk lihat tempat keluarnya huruf.' },
    { t: 'Kenali huruf', p: 'Tekan huruf untuk lihat namanya dan di mana ia disebut.' },
    { t: 'Dengar sebutan', p: 'Tekan <b>Dengar Sebutan</b> dan ikut sebutannya dengan betul.' }
];
function tunjukPanduan3D() {
    bukaModal(`<div class="panduan">
        <div class="besar-ikon">${ik('cube')}</div>
        <h2>Panduan Model 3D</h2>
        <p class="panduan-sub">Ikut langkah ini untuk menggunakan model 3D.</p>
        <ol class="panduan-langkah">${PANDUAN_3D.map((x, i) => `<li><span class="pl-no">${i + 1}</span><div><b>${x.t}</b><p>${x.p}</p></div></li>`).join('')}</ol>
        <div class="modal-butang"><button class="btn-utama" data-act="ok">Faham!</button></div></div>`, { ok() { } });
}
// Maskot: tunjuk panduan yang sesuai dengan halaman semasa
function panduanSemasa() { if (document.body.dataset.tab === 'model3d') tunjukPanduan3D(); else tunjukPanduan(); }

function tunjukPanduan() {
    bukaModal(`<div class="panduan">
        <div class="besar-ikon">${ik('book')}</div>
        <h2>Panduan belajar</h2>
        <p class="panduan-sub">Ikut langkah ini mengikut turutan supaya kamu faham dengan mudah.</p>
        <ol class="panduan-langkah">${PANDUAN_BELAJAR.map((x, i) => `<li><span class="pl-no">${i + 1}</span><div><b>${x.t}</b><p>${x.p}</p></div></li>`).join('')}</ol>
        <div class="modal-butang"><button class="btn-utama" data-act="ok">Faham!</button></div></div>`, { ok() { } });
}

// Maskot panduan boleh ditarik ke mana-mana. Bila dilepaskan, ia melekat semula di tepi kiri atau kanan skrin
// (separuh tersembunyi). Tekan tanpa menarik = buka Panduan belajar. Kedudukan diingat dalam pelayar ini.
function seretMaskot(el) {
    if (!el) return;
    const KUNCI = 'makhraj_maskot';
    const had = y => Math.min(Math.max(y, 70), window.innerHeight - el.offsetHeight - 90);
    const letak = (sisi, y) => {
        el.classList.toggle('kiri', sisi === 'kiri');
        el.style.left = ''; el.style.right = ''; el.style.bottom = 'auto';
        el.style.top = had(y) + 'px';
    };
    try { const k = JSON.parse(localStorage.getItem(KUNCI) || 'null'); if (k) letak(k.sisi, k.y * window.innerHeight); } catch (e) { }
    let mula = null, seret = false, dx = 0, dy = 0;
    el.addEventListener('pointerdown', e => {
        if (e.button > 0) return;
        const r = el.getBoundingClientRect();
        mula = { x: e.clientX, y: e.clientY }; dx = e.clientX - r.left; dy = e.clientY - r.top; seret = false;
        el.setPointerCapture(e.pointerId);
    });
    el.addEventListener('pointermove', e => {
        if (!mula) return;
        if (!seret && Math.hypot(e.clientX - mula.x, e.clientY - mula.y) < 8) return;
        if (!seret) { seret = true; el.classList.add('diseret'); el.classList.remove('sapa', 'kiri'); el.style.right = 'auto'; el.style.bottom = 'auto'; }
        const x = Math.min(Math.max(e.clientX - dx, 0), window.innerWidth - el.offsetWidth);
        const y = Math.min(Math.max(e.clientY - dy, 0), window.innerHeight - el.offsetHeight);
        el.style.left = x + 'px'; el.style.top = y + 'px';
    });
    const lepas = e => {
        if (!mula) return;
        mula = null;
        if (!seret) { bunyi('klik'); el.classList.remove('sapa'); panduanSemasa(); return; }
        seret = false; el.classList.remove('diseret');
        const r = el.getBoundingClientRect();
        const sisi = r.left + r.width / 2 < window.innerWidth / 2 ? 'kiri' : 'kanan';
        letak(sisi, r.top); bunyi('klik');
        try { localStorage.setItem(KUNCI, JSON.stringify({ sisi, y: parseFloat(el.style.top) / window.innerHeight })); } catch (e) { }
    };
    el.addEventListener('pointerup', lepas);
    el.addEventListener('pointercancel', lepas);
    el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); panduanSemasa(); } });
    el.addEventListener('click', e => e.preventDefault());
    window.addEventListener('resize', () => { if (el.style.top) el.style.top = had(parseFloat(el.style.top)) + 'px'; });
}

// ===== TENTANG KAMI =====
// Gambar ahli: letak dalam assets/pasukan/ ikut nama fail dalam PASUKAN (data2.js). Jika tiada, huruf awal nama dipaparkan.
function bina_tentang() {
    const el = $('#view-tentang'); if (!el || typeof PASUKAN === 'undefined') return;
    const awal = n => n.replace(/^(Muhammad|Puan|Encik|Ahmad)\s+/i, '').split(/\s+/).filter(w => !/^bin(ti)?$/i.test(w)).slice(0, 2).map(w => w[0]).join('').toUpperCase();
    const kad = a => `<article class="tk-ahli" style="--w:${a.warna}">
        <div class="tk-foto"><span>${awal(a.nama)}</span>${a.gambar ? `<img src="${a.gambar}" alt="${a.nama}" loading="lazy" onerror="this.remove()">` : ''}</div>
        <h3>${a.nama}</h3>
        ${a.tugas ? `<p>${a.tugas}</p>` : ''}</article>`;
    const pembangun = PASUKAN.filter(a => a.kumpulan === 'pembangun'), penyelia = PASUKAN.filter(a => a.kumpulan === 'penyelia');
    el.innerHTML = `
      <div class="tk-hero">
        <img class="tk-logo" src="assets/vmakhraj_Logo.png" alt="Logo V-Makhraj">
        <h2 class="tajuk">Tentang Kami</h2>
        <p class="sub">${TENTANG.ringkas}</p>
      </div>
      <div class="tk-grid tk-matlamat">${TENTANG.kad.map(k => `<article class="tk-kad"><h3>${ik(k.ikon)} ${k.tajuk}</h3><p>${k.teks}</p></article>`).join('')}</div>
      <h3 class="bel-kecil tk-sub">Pembangun</h3>
      <div class="tk-pasukan">${pembangun.map(kad).join('')}</div>
      <h3 class="bel-kecil tk-sub">Penyelia</h3>
      <div class="tk-pasukan dua">${penyelia.map(kad).join('')}</div>
      <p class="tk-penutup">${ik('heart')} ${TENTANG.penutup}</p>`;
}

// ===== HALAMAN MAKLUM BALAS =====
function bina_maklumbalas() {
    const el = $('#view-maklumbalas'); if (!el) return;
    el.innerHTML = `
      <div class="tk-hero">
        <h2 class="tajuk">Maklum Balas</h2>
        <p class="sub">Kongsikan pendapat anda tentang V-Makhraj. Komen anda akan dipaparkan kepada semua pengguna.</p>
      </div>
      <section class="mb" id="maklum-balas">
        <div class="mb-susun">
          <form class="mb-borang" id="mb-borang" autocomplete="off">
            <label class="mb-label">Penilaian anda</label>
            <div class="mb-bintang" id="mb-bintang" role="radiogroup" aria-label="Penilaian 1 hingga 5 bintang">
              ${[1, 2, 3, 4, 5].map(n => `<button type="button" data-n="${n}" role="radio" aria-label="${n} bintang">${ik('star', 'isi')}</button>`).join('')}
            </div>
            <label class="mb-label" for="mb-nama">Nama (pilihan)</label>
            <input id="mb-nama" maxlength="30" placeholder="Contoh: Aisyah, 11 tahun">
            <label class="mb-label" for="mb-komen">Komen</label>
            <textarea id="mb-komen" maxlength="300" rows="4" placeholder="Apa yang anda suka? Apa yang boleh diperbaiki?"></textarea>
            <input type="text" id="mb-lapik" tabindex="-1" aria-hidden="true" class="mb-lapik">
            <div class="mb-bawah"><small id="mb-kira">0/300</small><button type="submit" class="btn-utama" id="mb-hantar">${ik('send')} Hantar</button></div>
            <p class="mb-mesej" id="mb-mesej" role="status"></p>
            <p class="mb-nota">Jangan tulis maklumat peribadi seperti nombor telefon atau alamat.</p>
          </form>
          <div class="mb-senarai-bungkus">
            <div class="mb-ringkas" id="mb-ringkas"></div>
            <div class="mb-senarai" id="mb-senarai"><p class="mb-kosong">Memuatkan komen...</p></div>
          </div>
        </div>
      </section>
`;
    MaklumBalas.mula();
}

// ===== MAKLUM BALAS PENGGUNA (live) =====
// Disimpan dalam Google Sheets melalui Google Apps Script (lihat MAKLUM_BALAS_URL dalam data2.js).
// Senarai komen dimuat semula setiap 20 saat semasa halaman Maklum Balas dibuka.
const MaklumBalas = {
    rating: 0, tim: null,
    mula() {
        const f = $('#mb-borang'); if (!f) return;
        $('#mb-bintang').onclick = e => { const b = e.target.closest('button'); if (b) { bunyi('klik'); this.setRating(+b.dataset.n); } };
        $('#mb-komen').oninput = e => { $('#mb-kira').textContent = `${e.target.value.length}/300`; };
        f.onsubmit = e => { e.preventDefault(); this.hantar(); };
        this.muat();
        clearInterval(this.tim);
        this.tim = setInterval(() => { if (document.body.dataset.tab === 'maklumbalas' && !document.hidden) this.muat(); }, 20000);
    },
    setRating(n) {
        this.rating = n;
        $$('#mb-bintang button').forEach((b, i) => { b.classList.toggle('aktif', i < n); b.setAttribute('aria-checked', i === n - 1); });
    },
    esc: t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])),
    bila(ms) {
        const s = Math.max(0, (Date.now() - ms) / 1000);
        if (s < 60) return 'sebentar tadi';
        if (s < 3600) return Math.floor(s / 60) + ' minit lalu';
        if (s < 86400) return Math.floor(s / 3600) + ' jam lalu';
        if (s < 86400 * 30) return Math.floor(s / 86400) + ' hari lalu';
        return new Date(ms).toLocaleDateString('ms-MY', { day: 'numeric', month: 'short', year: 'numeric' });
    },
    bintang(n) { return [1, 2, 3, 4, 5].map(i => `<span class="${i <= n ? 'on' : ''}">${ik('star', 'isi')}</span>`).join(''); },
    async muat() {
        const el = $('#mb-senarai'); if (!el) return;
        if (!MAKLUM_BALAS_URL) { el.innerHTML = '<p class="mb-kosong">Ruangan komen belum disambungkan. (Pentadbir: isi MAKLUM_BALAS_URL dalam data2.js.)</p>'; return; }
        try {
            const r = await fetch(MAKLUM_BALAS_URL + '?t=' + Date.now());
            const d = await r.json();
            if (!d.ok) throw 0;
            $('#mb-ringkas').innerHTML = d.jumlah ? `<b>${d.purata.toFixed(1)}</b><span class="mb-bt">${this.bintang(Math.round(d.purata))}</span><small>${d.jumlah} maklum balas</small>` : '';
            el.innerHTML = d.senarai.length ? d.senarai.map(x => `<article class="mb-item">
                <header><span class="mb-avatar">${this.esc((x.nama || '?').trim()[0] || '?').toUpperCase()}</span>
                  <div><b>${this.esc(x.nama)}</b><small>${this.bila(x.masa)}</small></div>
                  <span class="mb-bt">${this.bintang(x.rating)}</span></header>
                <p>${this.esc(x.komen)}</p></article>`).join('')
                : '<p class="mb-kosong">Belum ada komen. Jadilah yang pertama!</p>';
        } catch (e) {
            if (!el.querySelector('.mb-item')) el.innerHTML = '<p class="mb-kosong">Komen tidak dapat dimuatkan. Semak sambungan internet.</p>';
        }
    },
    async hantar() {
        const mesej = $('#mb-mesej'), btn = $('#mb-hantar');
        const komen = $('#mb-komen').value.trim(), nama = $('#mb-nama').value.trim();
        const tunjuk = (t, jenis) => { mesej.textContent = t; mesej.className = 'mb-mesej ' + (jenis || ''); };
        if (!this.rating) return tunjuk('Sila pilih bilangan bintang dahulu.', 'salah');
        if (komen.length < 3) return tunjuk('Sila tulis komen anda.', 'salah');
        if (!MAKLUM_BALAS_URL) return tunjuk('Ruangan komen belum disambungkan.', 'salah');
        let akhir = 0; try { akhir = +localStorage.getItem('makhraj_mb_akhir') || 0; } catch (e) { }
        if (Date.now() - akhir < 60000) return tunjuk('Tunggu sebentar sebelum menghantar komen lagi.', 'salah');
        btn.disabled = true; tunjuk('Menghantar...');
        const badan = JSON.stringify({ nama, komen, rating: this.rating, lapik: $('#mb-lapik').value });
        let ok = false, dipapar = true;
        try {
            const r = await fetch(MAKLUM_BALAS_URL, { method: 'POST', body: badan });
            const d = await r.json(); ok = d.ok; dipapar = d.dipapar !== false;
            if (!ok) tunjuk(d.ralat || 'Komen tidak dapat dihantar.', 'salah');
        } catch (e) {
            // sesetengah pelayar menyekat bacaan jawapan; hantar semula tanpa membaca jawapan
            try { await fetch(MAKLUM_BALAS_URL, { method: 'POST', mode: 'no-cors', body: badan }); ok = true; } catch (e2) { tunjuk('Tiada sambungan internet. Cuba lagi.', 'salah'); }
        }
        btn.disabled = false;
        if (!ok) return;
        try { localStorage.setItem('makhraj_mb_akhir', Date.now()); } catch (e) { }
        $('#mb-komen').value = ''; $('#mb-kira').textContent = '0/300'; this.setRating(0);
        bunyi('betul'); confetti(14);
        tunjuk(dipapar ? 'Terima kasih! Komen anda telah dihantar.' : 'Terima kasih! Komen anda akan dipaparkan selepas disemak.', 'ok');
        setTimeout(() => this.muat(), 1200);
    }
};

function tunjukTahukah(m) {
    bukaModal(`<div class="tahukah" style="--w:${m.warna}">
        <div class="besar-ikon">${ik('bulb')}</div>
        <small class="tahukah-mk"><span class="arab">${m.arab}</span> ${m.nama}</small>
        <h2>Tahukah anda?</h2>
        <p>${teksTahukah(m.id)}</p>
        <div class="modal-butang"><button class="btn-utama" data-act="ok">Faham!</button></div></div>`, { ok() { } });
}

function bukaDetail(id) {
    // Buka makhraj dari dalam halaman Belajar = satu langkah baharu (boleh Kembali)
    if (!Nav.pulihSedang && document.body.dataset.tab === 'belajar' && detailSemasa !== id && performance.now() - Nav.akhir > 400) {
        Nav.simpan(); history.pushState({ v: 'belajar' }, '', '#belajar');
    }
    detailSemasa = id;
    const m = MAKHRAJ.find(x => x.id === id);
    const d = $('#detail-makhraj');
    d.style.setProperty('--w', m.warna);
    d.innerHTML = `
    <div class="detail-kepala">
      <span class="arab-nama besar arab">${m.arab}</span>
      <div><h2>${m.nama}</h2><p>${m.terjemah}</p></div>
    </div>
    <p class="ringkas">${m.ringkas}</p>
    <button class="btn-tahukah" id="btn-tahukah">${ik('bulb')} Tahukah anda?</button>
    ${m.id === 'jauf' ? '' : `<p class="nota-sukun">${ik('volume')} <span>Kotak kedua ialah <b>bunyi sebutan huruf makhraj yang betul ${m.id === 'khaisyum' ? '(berdengung)' : 'bersukun'}</b>. Tekan untuk dengar.</span></p>`}
    ${m.tempat.map((t, i) => `
      <div class="tempat">
        <div class="tempat-no">${i + 1}</div>
        <div class="tempat-isi">
          <p>${t.info}</p>
          <p class="istilah">${ISTILAH[t.huruf.join('')] || ''}</p>
          <div class="chip-baris">
            ${t.huruf.map(h => m.id === 'jauf' // Al-Jauf: huruf asal sahaja, tiada kotak kedua
                ? `<button class="chip arab" data-h="${h}" title="Dengar huruf">${h}<small>${NAMA_HURUF[h]}</small></button>`
                : `<div class="huruf-pasang">
              <button class="chip arab" data-h="${h}" title="Dengar huruf">${h}<small>${NAMA_HURUF[h]}</small></button>
              <button class="chip chip-sukun arab" data-h="${h}" data-sukun="1" title="Dengar sebutan ${labelSukun(m.id).toLowerCase()}">${bacaSukun(h, m.id)}</button>
            </div>`).join('')}
          </div>
        </div>
      </div>`).join('')}
    <div class="tip">${ik('bulb')} <b>Tip:</b> ${m.tip}</div>
    <button class="btn-utama" id="btn-3d">${ik('cube')} Tengok dalam 3D</button>`;
    $('#grid-makhraj').hidden = true;
    if (!Nav.pulihSedang) window.scrollTo({ top: 0, behavior: 'instant' }); // supaya butang Kembali kelihatan
    $$('.bel-lain').forEach(e => e.hidden = true);
    d.hidden = false;
    $('#btn-3d').onclick = () => { papar('model3d'); hantarKe3D(m.id); };
    $('#btn-tahukah').onclick = () => { bunyi('klik'); tunjukTahukah(m); };
    // Popup "Tahukah anda?" muncul setiap kali halaman makhraj ini dibuka
    setTimeout(() => { if (detailSemasa === m.id && !d.hidden && document.body.dataset.tab === 'belajar') tunjukTahukah(m); }, 450);
    $$('.chip', d).forEach(c => c.onclick = () => {
        if (c.dataset.sukun) sebutSukun(c.dataset.h, m.id); else sebut(c.dataset.h); // kotak pertama: nun.mp3 / mim.mp3
        c.classList.add('lantun');
        setTimeout(() => c.classList.remove('lantun'), 500);
    });
}
function tutupDetail() {
    detailSemasa = null;
    $('#detail-makhraj').hidden = true;
    $('#grid-makhraj').hidden = false;
    $$('.bel-lain').forEach(e => e.hidden = false);
}

// ===== MODEL 3D (UNITY WEBGL) =====
const TIP3D = [
    'Makhraj bermaksud tempat keluarnya huruf.',
    'Ada 5 makhraj umum: Al-Jauf, Al-Halq, Al-Lisan, Asy-Syafatain dan Al-Khaisyum.',
    'Lidah mempunyai 10 tempat keluar huruf. Paling banyak!',
    'Huruf mad (ا و ي) keluar dari rongga mulut, iaitu Al-Jauf.',
    'Dengung (ghunnah) keluar dari pangkal hidung.',
    'Sebut huruf perlahan-lahan dan rasa di mana lidah dan bibir bertemu.'
];
const CINCIN = 326.7; // lilitan bulatan jejari 52
const M3D = { state: 'idle', stage: null, frame: null, tipT: 0, tipI: 0, dapatMesej: false, tunggu: 0 };

function set3D(state) {
    M3D.state = state;
    M3D.stage.dataset.state = state;
    $('.bar3d').dataset.state = state;
    $('#status-teks').textContent = { idle: 'Belum dimuatkan', loading: 'Memuatkan model…', ready: 'Sedia digunakan', error: 'Ralat pemuatan' }[state];
    $('#btn-muat-semula3d').disabled = state === 'idle';
    clearInterval(M3D.tipT);
    if (state === 'loading') mulaTip();
}
function mulaTip() {
    const el = $('#tip3d');
    M3D.tipI = Math.floor(Math.random() * TIP3D.length);
    const tunjuk = () => {
        el.classList.remove('masuk'); void el.offsetWidth;
        el.innerHTML = ik('bulb') + ' ' + TIP3D[M3D.tipI++ % TIP3D.length];
        el.classList.add('masuk');
    };
    tunjuk(); M3D.tipT = setInterval(tunjuk, 4200);
}
function progress3D(p) {
    const pct = Math.round(Math.max(0, Math.min(1, p)) * 100);
    $('#peratus').textContent = pct + '%';
    $('#cincin-isi').style.strokeDashoffset = CINCIN * (1 - pct / 100);
}
function ralat3D(mesej) {
    if (M3D.state === 'ready') { console.error(mesej); return; }
    clearTimeout(M3D.tunggu);
    $('#ralat3d').textContent = String(mesej || 'Sebab tidak diketahui.').split('\n')[0].slice(0, 240);
    set3D('error'); bunyi('salah');
}

async function mula3D() {
    if (M3D.state === 'loading' || M3D.state === 'ready') return;
    bunyi('klik');
    M3D.dapatMesej = false; progress3D(0); set3D('loading');
    // Telefon (menegak atau melintang): terus skrin penuh (mesti dalam gerakan sentuhan pengguna)
    if (matchMedia('(max-width: 760px) and (orientation: portrait), (max-height: 520px) and (orientation: landscape) and (pointer: coarse)').matches) penuh3D(true);
    try {
        const r = await fetch('unity/index.html', { method: 'HEAD', cache: 'no-store' });
        if (!r.ok) return ralat3D('Folder unity/ tidak dijumpai. Letakkan hasil build Unity WebGL dalam folder unity/ (mesti ada unity/index.html dan unity/Build).');
    } catch (e) { /* teruskan: biar iframe yang cuba */ }
    M3D.frame.src = 'unity/index.html';
}
function muatSemula3D() {
    clearTimeout(M3D.tunggu);
    M3D.frame.src = 'about:blank';
    M3D.state = 'idle';
    mula3D();
}

// --- Skrin penuh (API sebenar, atau CSS untuk iPhone) ---
function dalamPenuh3D() {
    return !!(document.fullscreenElement || document.webkitFullscreenElement) || M3D.stage.classList.contains('penuh-css');
}
function segerak3D() {
    const fs = dalamPenuh3D();
    M3D.stage.classList.toggle('is-penuh', fs);
    document.body.classList.toggle('kunci-skrol', M3D.stage.classList.contains('penuh-css'));
    $('#btn-penuh3d').innerHTML = fs ? ik('minimize') + ' Keluar skrin penuh' : ik('maximize') + ' Skrin penuh';
    if (!fs) { try { screen.orientation && screen.orientation.unlock && screen.orientation.unlock(); } catch (e) { } }
}
function penuh3D(on) {
    const st = M3D.stage;
    if (on) {
        const req = st.requestFullscreen || st.webkitRequestFullscreen;
        if (req && (document.fullscreenEnabled || document.webkitFullscreenEnabled)) {
            let p; try { p = req.call(st); } catch (e) { p = Promise.reject(e); }
            Promise.resolve(p).then(() => {
                if (matchMedia('(pointer: coarse)').matches) {
                    try { screen.orientation && screen.orientation.lock && screen.orientation.lock('landscape').catch(() => { }); } catch (e) { }
                }
            }).catch(() => { st.classList.add('penuh-css'); segerak3D(); });
        } else st.classList.add('penuh-css');
    } else {
        const ex = document.exitFullscreen || document.webkitExitFullscreen;
        if ((document.fullscreenElement || document.webkitFullscreenElement) && ex) { try { ex.call(document); } catch (e) { } }
        st.classList.remove('penuh-css');
    }
    segerak3D();
}
function keluarPenuh3D() { if (M3D.stage && dalamPenuh3D()) penuh3D(false); }

function bina_3d() {
    M3D.stage = $('#stage3d'); M3D.frame = $('#unity-frame');
    $('#pautan-belajar').innerHTML = MAKHRAJ.map(m =>
        `<button class="chip-pautan" style="--w:${m.warna}" data-id="${m.id}"><span class="arab">${m.arab}</span>${m.nama}</button>`).join('');
    $('#pautan-belajar').addEventListener('click', e => {
        const b = e.target.closest('[data-id]'); if (!b) return;
        bunyi('klik'); papar('belajar'); bukaDetail(b.dataset.id);
    });

    $('#btn-mula3d').onclick = mula3D;
    $('#btn-cuba3d').onclick = muatSemula3D;
    $('#btn-muat-semula3d').onclick = () => { bunyi('klik'); muatSemula3D(); };
    $('#btn-penuh3d').onclick = () => { bunyi('klik'); penuh3D(!dalamPenuh3D()); };
    $('#btn-keluar-penuh').onclick = () => { bunyi('klik'); penuh3D(false); };
    ['fullscreenchange', 'webkitfullscreenchange'].forEach(ev => document.addEventListener(ev, segerak3D));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && M3D.stage.classList.contains('penuh-css')) penuh3D(false); });

    // Status daripada unity/index.html (progress, ready, error)
    window.addEventListener('message', e => {
        if (e.source !== M3D.frame.contentWindow) return;
        const d = e.data; if (!d || d.src !== 'vmakhraj-unity') return;
        M3D.dapatMesej = true;
        if (d.type === 'progress' && M3D.state === 'loading') progress3D(d.value);
        else if (d.type === 'ready') { clearTimeout(M3D.tunggu); progress3D(1); set3D('ready'); }
        else if (d.type === 'error') ralat3D(d.message);
    });
    // Jika unity/index.html masih templat lalai Unity (tiada laporan status), dedahkan iframe selepas 10 saat
    M3D.frame.addEventListener('load', () => {
        const s = M3D.frame.getAttribute('src');
        if (!s || s === 'about:blank') return;
        clearTimeout(M3D.tunggu);
        M3D.tunggu = setTimeout(() => { if (M3D.state === 'loading' && !M3D.dapatMesej) set3D('ready'); }, 10000);
    });
    set3D('idle');
}
// Dari halaman Belajar: hantar pilihan makhraj kepada Unity (hanya jika diaktifkan dalam unity/index.html)
function hantarKe3D(id) {
    if (M3D.state === 'ready' && M3D.frame && M3D.frame.contentWindow) M3D.frame.contentWindow.postMessage({ type: 'makhraj', id }, '*');
}

// ===== PENJANA SOALAN =====
const M = id => MAKHRAJ.find(m => m.id === id);
const kunciT = t => t.huruf.join('');

// ===== KUIZ MAKHRAJ (soalan mudah) =====
// 10 soalan setiap kali main, dikocok. Jenis soalan:
//  1. Huruf ini keluar dari mana?            (lihat huruf, pilih makhraj am)
//  2. Pilih huruf yang keluar dari [makhraj]  (lihat makhraj, pilih huruf)
//  3. Apakah maksud [nama makhraj]?           (pilih terjemahan)
//  4. Soalan tetap dari SOALAN_MUDAH (data.js)
const KZ_BIL = { huruf: 4, pilihHuruf: 2, maksud: 2, tetap: 2 }; // jumlah = 10 soalan
const labelMk = m => `${m.nama} (${m.terjemah})`;
const MK_HURUF = ['jauf', 'halq', 'lisan', 'syafatain']; // makhraj yang ada huruf biasa

function kzHuruf(x) {
    const betul = M(x.makhraj);
    const lain = kocok(MK_HURUF.filter(id => id !== betul.id)).slice(0, 3).map(M);
    return {
        jenis: 'Kenal makhraj', tanya: 'Huruf ini keluar dari mana?', besar: x.huruf, huruf: x.huruf, mk: betul.id,
        pilihan: kocok([betul, ...lain]).map(m => ({ teks: labelMk(m), betul: m.id === betul.id })),
        terang: `${x.huruf} (${NAMA_HURUF[x.huruf]}) keluar dari ${betul.nama}, iaitu ${betul.terjemah.toLowerCase()}.`
    };
}
function kzPilihHuruf(m, guna) {
    const calon = HURUF_KUIZ.filter(h => h.makhraj === m.id && !guna.has(h.huruf));
    const betul = rawak(calon.length ? calon : HURUF_KUIZ.filter(h => h.makhraj === m.id));
    guna.add(betul.huruf);
    const salah = kocok(HURUF_KUIZ.filter(h => h.makhraj !== m.id)).slice(0, 3);
    return {
        jenis: 'Pilih huruf', tanya: `Pilih huruf yang keluar dari ${labelMk(m)}`, besar: m.arab, mk: m.id,
        pilihan: kocok([betul, ...salah]).map(h => ({ teks: h.huruf, arab: true, betul: h === betul })),
        terang: `${betul.huruf} (${NAMA_HURUF[betul.huruf]}) keluar dari ${m.nama}, iaitu ${m.terjemah.toLowerCase()}.`
    };
}
function kzMaksud(m) {
    const lain = kocok(MAKHRAJ.filter(x => x.id !== m.id)).slice(0, 3);
    return {
        jenis: 'Maksud makhraj', tanya: `Apakah maksud ${m.nama}?`, besar: m.arab, mk: m.id,
        pilihan: kocok([m, ...lain]).map(x => ({ teks: x.terjemah, betul: x.id === m.id })),
        terang: `${m.nama} (${m.arab}) bermaksud ${m.terjemah.toLowerCase()}.`
    };
}
function kzTetap(s) {
    return {
        jenis: 'Fakta makhraj', tanya: s.tanya, mk: s.mk,
        pilihan: kocok([s.betul, ...s.salah]).map(t => ({ teks: t, betul: t === s.betul })),
        terang: s.terang
    };
}
function binaKuiz() {
    const guna = new Set();
    const huruf = kocok(HURUF_KUIZ);
    // huruf tidak berulang dalam satu kuiz
    const q1 = huruf.slice(0, KZ_BIL.huruf).map(x => { guna.add(x.huruf); return kzHuruf(x); });
    const q2 = kocok(MK_HURUF.filter(id => id !== 'jauf')).slice(0, KZ_BIL.pilihHuruf).map(id => kzPilihHuruf(M(id), guna));
    const q3 = kocok(MAKHRAJ).slice(0, KZ_BIL.maksud).map(kzMaksud);
    const q4 = kocok(SOALAN_MUDAH).slice(0, KZ_BIL.tetap).map(kzTetap);
    return kocok([...q1, ...q2, ...q3, ...q4]);
}

const G = { tok: 0, soalan: [], n: 0, betul: 0, kunci: false, log: [] };

// Halaman permulaan kuiz
function tunjukMulaKuiz() {
    G.tok++;
    $('#kz-mula').hidden = false; $('#kz-main').hidden = true;
    const p = typeof Skor !== 'undefined' ? Skor.pemain() : null, best = p ? p.kuiz : null;
    $('#kz-terbaik').textContent = typeof best === 'number' && best > 0 ? `Markah terbaik kamu: ${best} / 100` : '';
}

function mulaKuiz() {
    G.tok++;
    Object.assign(G, { soalan: binaKuiz(), n: 0, betul: 0, kunci: false, log: [] });
    $('#kz-mula').hidden = true; $('#kz-main').hidden = false;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    tunjukSoalan();
}

function tunjukSoalan() {
    G.kunci = false;
    const q = G.soalan[G.n], jum = G.soalan.length;
    $('#s-no').textContent = `Soalan ${G.n + 1} / ${jum}`;
    $('#s-jenis').textContent = q.jenis;
    $('#kz-isi').style.width = (G.n / jum * 100) + '%';
    $('#kz-betul').textContent = G.betul;
    $('#s-tanya').textContent = q.tanya;
    const b = $('#s-besar');
    b.classList.remove('ayat', 'dengar', 'petikan', 'panjang');
    if (q.besar) {
        b.hidden = false; b.textContent = q.besar; b.classList.add('arab'); b.classList.toggle('panjang', q.besar.length > 2);
        b.title = q.huruf ? 'Tekan untuk dengar' : '';
        b.onclick = () => { if (q.huruf) { sebut(q.huruf); b.classList.add('lantun'); setTimeout(() => b.classList.remove('lantun'), 500); } };
    } else b.hidden = true;
    $('#s-maklum').textContent = q.huruf ? 'Tekan huruf untuk dengar sebutannya.' : '';
    $('#s-maklum').className = 's-maklum';
    $('#s-terang').hidden = true;
    $('#btn-seterus').hidden = true;
    $('#s-pilihan').classList.toggle('teks', !q.pilihan[0].arab);
    $('#s-pilihan').innerHTML = q.pilihan.map((o, i) =>
        `<button class="pilihan ${o.arab ? 'arab' : ''}" data-i="${i}">${o.teks}</button>`).join('');
    if (q.huruf) sebut(q.huruf);
}

function jawab(i) {
    if (G.kunci) return; G.kunci = true;
    const q = G.soalan[G.n];
    const btns = $$('#s-pilihan .pilihan');
    btns.forEach(b => b.disabled = true);
    const betulIdx = q.pilihan.findIndex(o => o.betul);
    const betul = i === betulIdx;
    if (q.mk && typeof Skor !== 'undefined') Skor.jawapan(q.mk, betul);
    G.log.push({ tanya: q.tanya, betul, terang: q.terang });
    const maklum = $('#s-maklum');
    if (betul) {
        G.betul++; $('#kz-betul').textContent = G.betul;
        bunyi('betul'); btns[i].classList.add('betul'); confetti(10);
        maklum.innerHTML = `<b>${rawak(['Hebat!', 'Pandai!', 'Betul!', 'Syabas!'])}</b> ${q.terang}`;
        maklum.className = 's-maklum ok';
    } else {
        bunyi('salah'); btns[i].classList.add('salah'); btns[betulIdx].classList.add('betul');
        maklum.textContent = 'Belum tepat. Tidak mengapa, jom ingat:';
        maklum.className = 's-maklum';
        const jwp = q.pilihan[betulIdx];
        $('#s-terang').innerHTML = `<div class="ks-terang-jawab"><small>Jawapan betul</small><b class="${jwp.arab ? 'arab' : ''}">${jwp.teks}</b>
            ${q.huruf ? `<button class="btn-kaca kecil" id="s-dengar">${ik('volume')} Dengar</button>` : ''}</div>
          <p>${ik('bulb')} <span>${q.terang}</span></p>`;
        $('#s-terang').hidden = false;
        const dg = $('#s-dengar'); if (dg) dg.onclick = () => sebut(q.huruf);
    }
    const akhir = G.n + 1 >= G.soalan.length;
    const bt = $('#btn-seterus'); bt.hidden = false;
    bt.innerHTML = akhir ? `Lihat keputusan ${ik('trophy')}` : `Seterusnya ${ik('arrow-right')}`;
}

function seterusnya() {
    bunyi('klik');
    G.n++;
    if (G.n >= G.soalan.length) tamatKuiz(); else tunjukSoalan();
}

function toast(teks) {
    const t = $('#toast'); if (!t) return; t.innerHTML = teks; t.hidden = false;
    clearTimeout(toast.id); toast.id = setTimeout(() => t.hidden = true, 2200);
}

// ===== MODAL =====
function bukaModal(html, aksi = {}) {
    $('#modal-isi').innerHTML = html;
    $('#modal').hidden = false;
    $$('#modal-isi [data-act]').forEach(b => b.onclick = () => { bunyi('klik'); tutupModal(); aksi[b.dataset.act] && aksi[b.dataset.act](); });
}
function tutupModal() { $('#modal').hidden = true; }

function tamatKuiz() {
    const jum = G.soalan.length, betul = G.betul, markah = Math.round(betul / jum * 100);
    const bintang = markah >= 90 ? 3 : markah >= 60 ? 2 : 1;
    $('#kz-isi').style.width = '100%';
    bunyi('menang'); if (markah >= 60) confetti(40);
    const skorNota = typeof Skor !== 'undefined' ? Skor.selesai('kuiz', markah) : '';
    const salah = G.log.filter(x => !x.betul);
    const rumusan = salah.length
        ? `<details class="rumusan" open><summary>${ik('book')} Perkara untuk diingat (${salah.length})</summary>
            <ul>${salah.map(x => `<li><span>${x.terang}</span></li>`).join('')}</ul></details>`
        : `<p class="rumusan-ok">${ik('check')} Semua soalan dijawab betul. Hebat!</p>`;
    bukaModal(`
    <div class="besar-ikon">${ik('trophy')}</div>
    <h2>${markah >= 90 ? 'Cemerlang!' : markah >= 60 ? 'Syabas!' : 'Teruskan berlatih!'}</h2>
    <div class="bintang-besar">${bintangSvg(bintang)}</div>
    <div class="rumusan-stat"><div><b>${betul}/${jum}</b><small>jawapan betul</small></div><div><b>${markah}</b><small>markah</small></div></div>
    ${rumusan}
    ${skorNota}
    <div class="modal-butang">
      <button class="btn-utama" data-act="ulang">${ik('refresh')} Main semula</button>
      <button class="btn-kaca" data-act="keluar">${ik('arrow-left')} Ke Aktiviti</button>
    </div>`, {
        ulang() { mulaKuiz(); },
        keluar() { papar('aktiviti'); }
    });
}
// ===== MULA =====
// Huruf terapung di halaman Utama: 4 huruf berbeza dipilih secara rawak setiap kali laman dibuka
// (satu Al-Halq, satu Al-Lisan, satu Asy-Syafatain dan satu lagi huruf rawak, susunan dikocok)
function rawakTerapung() {
    const dari = mk => rawak(HURUF_KUIZ.filter(x => x.makhraj === mk));
    const tiga = [dari('halq'), dari('lisan'), dari('syafatain')];
    const satu = rawak(HURUF_KUIZ.filter(x => x.huruf !== 'ا' && !tiga.includes(x)));
    const pilih = kocok([...tiga, satu]);
    $$('.hero-home .terapung').forEach((el, i) => {
        const x = pilih[i]; if (!x) return;
        el.textContent = x.huruf;
        el.title = `${NAMA_HURUF[x.huruf]} (${M(x.makhraj).nama})`;
    });
}

document.addEventListener('DOMContentLoaded', () => {
    rawakTerapung();
    // Maskot panduan di tepi skrin: gelembung "Perlu panduan?" muncul seketika selepas laman dibuka
    seretMaskot($('#maskot-panduan'));
    setTimeout(() => { const m = $('#maskot-panduan'); if (m) { m.classList.add('sapa'); setTimeout(() => m.classList.remove('sapa'), 5000); } }, 2500);
    bina_tema(); bina_belajar(); bina_3d(); bina_slaid();
    // Ukur ketinggian header supaya sub-menu yang melekat (sticky) duduk tepat di bawahnya
    const atas = $('.atas');
    const ukurAtas = () => document.documentElement.style.setProperty('--tinggi-atas', atas.offsetHeight + 'px');
    ukurAtas();
    if ('ResizeObserver' in window) new ResizeObserver(ukurAtas).observe(atas); else window.addEventListener('resize', ukurAtas);
    $('#btn-mula-kuiz').onclick = () => { bunyi('klik'); mulaKuiz(); };
    $('#s-pilihan').addEventListener('click', e => {
        const b = e.target.closest('.pilihan'); if (b) jawab(+b.dataset.i);
    });
    $('#btn-seterus').onclick = seterusnya;
    $('#btn-henti-kuiz').onclick = () => {
        if (G.n === 0 && !G.kunci || confirm('Berhenti kuiz ini? Markah tidak akan disimpan.')) { bunyi('klik'); tunjukMulaKuiz(); }
    };
    $('#btn-kembali').onclick = () => Nav.kembali();
    document.addEventListener('keydown', e => { // Alt + ← juga kembali
        if (e.altKey && e.key === 'ArrowLeft' && document.body.dataset.tab !== 'home') { e.preventDefault(); Nav.kembali(); }
    });
    const awal = location.hash.slice(1);
    bina_tentang();
    bina_maklumbalas();
    papar(['home', 'belajar', 'model3d', 'aktiviti', 'game', 'padanan', 'susun', 'seret', 'sembunyi', 'perbandingan', 'skor', 'tentang', 'maklumbalas'].includes(awal) ? awal : 'home');
});
// ===== PWA: daftar service worker (bukan dalam aplikasi Android, yang memuatkan fail terus dari APK) =====
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol) && location.hostname !== 'appassets.androidplatform.net') {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => { }));
}
