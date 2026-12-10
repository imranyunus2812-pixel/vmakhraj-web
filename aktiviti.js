// ===== BELAJAR TAMBAHAN + AKTIVITI =====
// Bergantung pada data.js, data2.js dan app.js (fungsi $, $$, kocok, rawak, bunyi, sebut, ik, bukaModal, papar ...)

const SEMUA_HURUF = Object.keys(NAMA_HURUF);
const hurufHtml = arr => [...arr].map(h => `<span class="hh arab">${h}</span>`).join('');
const urutMk = ['jauf', 'halq', 'lisan', 'syafatain', 'khaisyum'];

// Kumpulan huruf untuk aktiviti: setiap huruf + dua bunyi ghunnah (Al-Khaisyum)
const POOL = [
    ...HURUF_KUIZ.map(x => ({ tampil: x.huruf, h: x.huruf, mk: x.makhraj })),
    { tampil: 'نّ', h: 'ن', mk: 'khaisyum' },
    { tampil: 'مّ', h: 'م', mk: 'khaisyum' }
];
const pilihPool = (n, minMk) => {
    let p;
    do { p = kocok(POOL).slice(0, n); }
    while (new Set(p.map(x => x.mk)).size < minMk || new Set(p.map(x => x.h)).size < n);
    return p;
};

// ================= BELAJAR: TAKRIF =================
function bina_takrif() {
    const el = $('#takrif-isi'); if (!el) return;
    const baris = MAKHRAJ.map(m => {
        const huruf = m.id === 'jauf' ? 'Bunyi mad' : m.id === 'khaisyum' ? 'Ghunnah'
            : new Set(m.tempat.flatMap(t => t.huruf)).size + ' huruf';
        return `<button class="tk-baris" data-id="${m.id}" style="--w:${m.warna}">
            <span class="tk-arab arab">${m.arab}</span>
            <span class="tk-nama"><b>${m.nama}</b><small>${m.terjemah}</small></span>
            <span class="tk-nilai">${m.tempat.length}<small>tempat khas</small></span>
            <span class="tk-nilai">${huruf}</span>
        </button>`;
    }).join('');
    el.innerHTML = `
      <div class="tk-grid">${TAKRIF.kad.map((k, i) => `<article class="tk-kad"><span class="tk-no">${i + 1}</span><h3>${k.t}</h3><p>${k.p}</p></article>`).join('')}</div>
      <h3 class="bel-kecil">Makhraj am dan makhraj khas</h3>
      <p class="bel-teks">${TAKRIF.amKhas}</p>
      <div class="tk-jadual">
        <div class="tk-kepala"><span>Makhraj am</span><span>Makhraj khas</span><span>Huruf</span></div>
        ${baris}
        <div class="tk-jumlah"><span class="tj tj-1"><b>5</b> kawasan</span><span class="tj tj-2"><b>17</b> tempat khas</span><span class="tj tj-3"><b>30</b> bunyi huruf</span></div>
      </div>
      <p class="bel-nota nota-maskot"><span class="maskot" aria-hidden="true"></span> <span><b>Tahukah kamu?</b> ${TAKRIF.jumlah} Tekan satu baris untuk belajar makhraj itu.</span></p>`;
    el.addEventListener('click', e => {
        const b = e.target.closest('.tk-baris'); if (b) { bunyi('klik'); bukaDetail(b.dataset.id); }
    });
}

// ================= BELAJAR: HURUF KELIRU =================
function bina_keliru() {
    const chip = $('#keliru-pilih'), panel = $('#keliru-panel'); if (!chip) return;
    chip.innerHTML = KELIRU.map((k, i) => `<button class="kl-chip arab" data-i="${i}">${k.tajuk}</button>`).join('');
    const papar_ = i => {
        $$('.kl-chip', chip).forEach((c, j) => c.classList.toggle('aktif', j === i));
        const k = KELIRU[i];
        panel.innerHTML = `<div class="kl-lajur kl-${k.item.length}">` + k.item.map(it => {
            const m = M(it.mk);
            return `<article class="kl-kad" style="--w:${m.warna}">
              <header><span class="kl-huruf arab">${it.h}</span>
                <div><b>${NAMA_HURUF[it.h]}</b><small>${m.nama}</small></div>
                <button class="ikon-btn" data-h="${it.h}" aria-label="Dengar ${NAMA_HURUF[it.h]}">${ik('volume')}</button></header>
              <p class="kl-tempat">${it.tempat}</p>
              <div class="kl-sifat">${it.sifat.map(s => `<span class="tag">${s}</span>`).join('')}</div>
              <button class="btn-kecil kl-banding" data-i="${i}" data-h="${it.h}">${ik('play')} Lihat perbandingan</button>
            </article>`;
        }).join('') + `</div><div class="kl-beza">${ik('bulb')}<p><b>Beza utama:</b> ${k.beza}</p></div>`;
    };
    chip.addEventListener('click', e => { const c = e.target.closest('.kl-chip'); if (c) { bunyi('klik'); papar_(+c.dataset.i); } });
    panel.addEventListener('click', e => {
        const s = e.target.closest('.ikon-btn'); if (s) { sebut(s.dataset.h); return; }
        const b = e.target.closest('.kl-banding'); if (b) { bunyi('klik'); Perbandingan.buka(+b.dataset.i, b.dataset.h); }
    });
    papar_(0);
}

// ================= BELAJAR: PERBANDINGAN HURUF KELIRU (halaman video) =================
// Video setiap kumpulan diset dalam data2.js (medan "video" dalam KELIRU).
// Boleh guna fail sendiri (cth. assets/video/keliru-1.mp4) atau pautan YouTube.
const Perbandingan = {
    i: 0, sorot: null,
    buka(i, h) {
        this.i = i; this.sorot = h || null;
        try { sessionStorage.setItem('makhraj_banding', String(i)); } catch (e) { }
        papar('perbandingan');
    },
    masuk() {
        try { const s = +sessionStorage.getItem('makhraj_banding'); if (KELIRU[s]) this.i = s; } catch (e) { }
        this.render();
    },
    henti() { $$('#view-perbandingan video').forEach(v => v.pause()); const f = $('#view-perbandingan iframe'); if (f) f.src = 'about:blank'; },
    youtube(url) {
        const m = String(url).match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
        return m ? `https://www.youtube.com/embed/${m[1]}?rel=0&playsinline=1` : null;
    },
    videoHtml(k) {
        const slot = teks => `<div class="pb-kosong">${ik('play')}<b>Video belum diletakkan</b><small>${teks}</small></div>`;
        if (!k.video) return slot(`Isi medan <code>video</code> untuk "${k.tajuk}" dalam data2.js`);
        const auto = k.autoplay !== false; // lalai: autoplay (tetapkan autoplay: false dalam data2.js untuk matikan)
        const yt = this.youtube(k.video);
        if (yt) return `<iframe src="${yt}${auto ? '&autoplay=1&mute=1' : ''}${k.loop ? '&loop=1' : ''}" title="Perbandingan ${k.tajuk}" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
        // Pelayar hanya benarkan autoplay jika video disenyapkan (muted) + playsinline untuk iPhone
        return `<video controls playsinline ${auto ? 'autoplay muted' : ''} ${k.loop ? 'loop' : ''} preload="${auto ? 'auto' : 'metadata'}" ${k.poster ? `poster="${k.poster}"` : ''}>
            <source src="${k.video}" type="video/mp4"></video>
          <div class="pb-kosong pb-ralat" hidden>${ik('alert')}<b>Fail video tidak dijumpai</b><small>${k.video}</small></div>`;
    },
    render() {
        const root = $('#view-perbandingan'); if (!root) return;
        const k = KELIRU[this.i];
        root.innerHTML = `
          <div class="akt-kepala">
            <div><h2 class="tajuk">Perbandingan <span class="arab">${k.tajuk}</span></h2>
            <p class="sub">Tonton video, kemudian bandingkan tempat keluar dan sifat setiap huruf.</p></div></div>
          <div class="kl-pilih">${KELIRU.map((x, j) => `<button class="kl-chip arab ${j === this.i ? 'aktif' : ''}" data-pb="${j}">${x.tajuk}</button>`).join('')}</div>
          <div class="pb-video">${this.videoHtml(k)}</div>
          <div class="kl-beza">${ik('bulb')}<p><b>Beza utama:</b> ${k.beza}</p></div>
          <div class="kl-lajur kl-${k.item.length} pb-kad">${k.item.map(it => {
            const m = M(it.mk);
            return `<article class="kl-kad ${it.h === this.sorot ? 'pb-sorot' : ''}" style="--w:${m.warna}">
                <header><span class="kl-huruf arab">${it.h}</span>
                  <div><b>${NAMA_HURUF[it.h]}</b><small>${m.nama}</small></div>
                  <button class="ikon-btn" data-h="${it.h}" aria-label="Dengar ${NAMA_HURUF[it.h]}">${ik('volume')}</button></header>
                <p class="kl-tempat">${it.tempat}</p>
                <div class="kl-sifat">${it.sifat.map(s => `<span class="tag">${s}</span>`).join('')}</div>
              </article>`;
        }).join('')}</div>`;
        const v = $('video', root);
        if (v) {
            v.addEventListener('error', () => { v.hidden = true; $('.pb-ralat', root).hidden = false; }, true);
            if (k.autoplay !== false) { v.muted = true; const p = v.play(); if (p && p.catch) p.catch(() => { }); }
        }
        root.onclick = e => {
            const c = e.target.closest('[data-pb]'); if (c) { bunyi('klik'); this.henti(); this.i = +c.dataset.pb; this.sorot = null; try { sessionStorage.setItem('makhraj_banding', c.dataset.pb); } catch (x) { } this.render(); return; }
            const s = e.target.closest('.ikon-btn'); if (s) { sebut(s.dataset.h); return; }
        };
    }
};

// ================= BELAJAR: SIFAT HURUF =================
function bina_sifat() {
    const el = $('#sifat-isi'); if (!el) return;
    const HURUF_SIFAT = SEMUA_HURUF.filter(h => h !== 'ا'); // 28 huruf (alif tiada sifat sendiri)
    const kepala = it => `<header><b>${it.nama}</b>${it.arab ? `<span class="sf-arab arab">${it.arab}</span>` : ''}<small>${it.makna}</small></header>`;
    el.innerHTML = `
      <div class="tk-grid">
        <article class="tk-kad"><span class="tk-no">1</span><h3>Maksud sifat huruf</h3><p>${SIFAT_INTRO.maksud}</p></article>
        <article class="tk-kad"><span class="tk-no">2</span><h3>Kepentingan sifat huruf</h3><p>${SIFAT_INTRO.penting}</p></article>
        <article class="tk-kad"><span class="tk-no">3</span><h3>Huruf yang hampir sama</h3><p>${SIFAT_INTRO.hampir}</p>
          <div class="sf-hampir">${SIFAT_INTRO.pasangHampir.map(x => `<span class="tag arab">${x}</span>`).join('')}</div></article>
      </div>
      <p class="bel-nota">${ik('bulb')} <span>${SIFAT_INTRO.jumlah}</span></p>
      <h3 class="bel-kecil">Sifat berlawanan <span class="bil">${SIFAT_PASANGAN.length * 2}</span></h3>
      <div class="kl-pilih" id="sifat-pilih">${SIFAT_PASANGAN.map((g, i) => `<button class="kl-chip" data-i="${i}">${g.tajuk}</button>`).join('')}</div>
      <div id="sifat-panel"></div>
      <h3 class="bel-kecil">Sifat tidak berlawanan <span class="bil">${SIFAT_TUNGGAL.length}</span></h3>
      <div class="sf-tunggal">${SIFAT_TUNGGAL.map(s => `<article class="sf-kad kecil">${kepala(s)}<p>${s.teks}</p><div class="sf-huruf">${hurufHtml(s.huruf)}</div>
        ${s.ingat ? `<small class="sf-bil">Dihimpun: <span class="arab">${s.ingat}</span></small>` : ''}</article>`).join('')}</div>`;
    const pilih = $('#sifat-pilih'), panel = $('#sifat-panel');
    const papar_ = i => {
        $$('.kl-chip', pilih).forEach((c, j) => c.classList.toggle('aktif', j === i));
        const g = SIFAT_PASANGAN[i];
        const dipakai = g.item.flatMap(x => x.huruf ? [...x.huruf] : []);
        panel.innerHTML = `<p class="bel-teks">${g.ringkas}</p>
          <div class="sf-lajur sf-${g.item.length}">${g.item.map(it => {
            const hs = it.huruf ? [...it.huruf] : HURUF_SIFAT.filter(h => !dipakai.includes(h));
            return `<article class="sf-kad" style="--w:${it.warna}">${kepala(it)}
              <p>${it.teks}</p><div class="sf-huruf">${hurufHtml(hs)}</div>
              <small class="sf-bil">${hs.length} huruf${it.huruf ? '' : ' (selebihnya)'}</small></article>`;
        }).join('')}</div>
          ${g.ingat ? `<div class="sf-ingat"><span class="arab">${g.ingat}</span><small>${g.nota}</small></div>` : `<p class="bel-nota">${ik('bulb')} <span>${g.nota}</span></p>`}`;
    };
    pilih.addEventListener('click', e => { const c = e.target.closest('.kl-chip'); if (c) { bunyi('klik'); papar_(+c.dataset.i); } });
    papar_(0);
}

// Menu kecil di atas halaman Belajar
function bina_subnav() {
    const n = $('#bel-nav'); if (!n) return;
    n.addEventListener('click', e => {
        const b = e.target.closest('[data-ke]'); if (!b) return;
        bunyi('klik'); const t = document.getElementById(b.dataset.ke);
        if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    // Tandakan bahagian yang sedang dilihat
    const butang = $$('[data-ke]', n);
    const tanda = id => butang.forEach(b => b.classList.toggle('aktif', b.dataset.ke === id));
    tanda(butang[0] && butang[0].dataset.ke);
    if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver(en => {
            const nampak = en.filter(x => x.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
            if (nampak) tanda(nampak.target.id);
        }, { rootMargin: '-30% 0px -60% 0px' });
        butang.forEach(b => { const s = document.getElementById(b.dataset.ke); if (s) io.observe(s); });
    }
}

// ================= KEPALA (digunakan oleh Seret huruf) =================
function kepalaHtml() {
    const zon = Object.entries(ZON_KEPALA).map(([id, z]) =>
        `<button class="zon" data-id="${id}" style="left:${z.x}%;top:${z.y}%" aria-label="${M(id).nama}"><b>${z.no}</b></button>`).join('');
    return `<div class="kepala-kotak">
      <svg class="kepala-svg" viewBox="0 0 200 240" aria-hidden="true">${KEPALA_SVG}</svg>
      <img class="kepala-img" src="assets/kepala.png" alt="" onload="this.parentElement.classList.add('ada')" onerror="this.remove()">
      ${zon}</div>`;
}
function legendaHtml() {
    return `<ul class="legenda">${Object.entries(ZON_KEPALA).sort((a, b) => a[1].no - b[1].no).map(([id, z]) =>
        `<li data-id="${id}" style="--w:${M(id).warna}"><b>${z.no}</b><span>${M(id).nama}</span><span class="lg-huruf arab"></span></li>`).join('')}</ul>`;
}
const tajukAkt = (judul, ayat) => `<div class="akt-kepala"><div><h2 class="tajuk">${judul}</h2><p class="sub">${ayat}</p></div>${typeof Skor !== 'undefined' ? Skor.chipHtml() : ''}</div>`;
const rekod = (k, nilai, kecilLebihBaik) => {
    Sim.rekod = Sim.rekod || {};
    const lama = Sim.rekod[k];
    const baru = lama === undefined || (kecilLebihBaik ? nilai < lama : nilai > lama);
    if (baru) { Sim.rekod[k] = nilai; simpanSim(); }
    return Sim.rekod[k];
};

// ================= PADANAN KAD =================
const Padanan = {
    N: 4, kad: [], terbuka: [], pasang: 0, gerak: 0, saat: 0, tim: null, kunci: false,
    masuk() { this.mula(4); }, // setiap kali dibuka: mula pada tahap 4 pasang, kad dikocok
    henti() { clearInterval(this.tim); this.tim = null; clearInterval(this.tLihat); this.tLihat = null; },
    mula(N) {
        this.henti(); this.siap = true; this.N = N;
        Object.assign(this, { terbuka: [], pasang: 0, gerak: 0, saat: 0, kunci: false });
        // Kad makhraj hanya 5 makhraj am. Setiap makhraj muncul sekali dahulu; jika lebih 5 pasang,
        // makhraj yang ada banyak huruf diulang (Al-Jauf hanya ada satu huruf, iaitu ا).
        const susunMk = [...kocok(urutMk), ...kocok(['halq', 'lisan', 'syafatain', 'khaisyum'])].slice(0, N);
        const guna = new Set(), kad = [];
        susunMk.forEach((mk, i) => {
            const pilihan = kocok(POOL.filter(x => x.mk === mk && !guna.has(x.tampil)));
            const x = pilihan[0]; guna.add(x.tampil);
            const m = M(mk);
            kad.push({ p: i, mk, jenis: 'h', h: x.tampil, sebut: x.h });
            kad.push({ p: i, mk, jenis: 't', arab: m.arab, nama: m.nama, terjemah: m.terjemah });
        });
        this.kad = kocok(kad);
        const best = (Sim.rekod || {})['padanan' + N];
        const root = $('#view-padanan');
        root.innerHTML = tajukAkt('Padanan Kad', 'Balikkan dua kad. Padankan huruf dengan makhrajnya.') + `
          <div class="akt-bar">
            <div class="seg">${[4, 6, 8].map(n => `<button class="g-seg ${n === N ? 'aktif' : ''}" data-n="${n}">${n} pasang</button>`).join('')}</div>
            <div class="akt-stat"><span>Gerakan <b id="pd-gerak">0</b></span><span>Masa <b id="pd-masa">0:00</b></span><span>Terbaik <b>${best === undefined ? '-' : best}</b></span></div>
          </div>
          <div class="pd-lihat" id="pd-lihat" role="status"></div>
          <div class="grid-ingat lihat" id="pd-grid">${this.kad.map((k, i) => `
            <button class="kad-ingat" data-i="${i}" aria-label="Kad ${i + 1}">
              <span class="depan">${ik('quiz')}</span>
              <span class="belakang ${k.jenis}">${k.jenis === 'h' ? `<span class="arab">${k.h}</span>` : `<span class="arab pd-mk-arab">${k.arab}</span><b class="pd-mk-nama">${k.nama}</b><small>${k.terjemah}</small>`}</span>
            </button>`).join('')}</div>`;
        root.onclick = e => {
            const s = e.target.closest('.g-seg'); if (s) { bunyi('klik'); this.mula(+s.dataset.n); return; }
            if (e.target.closest('#pd-langkau')) { bunyi('klik'); this.tutupSemua(); return; }
            const c = e.target.closest('.kad-ingat'); if (c) this.balik(c);
        };
        this.tunjukSemua();
    },
    // Semua kad dibuka dahulu supaya pemain boleh ingat isinya, kemudian ditutup
    tunjukSemua() {
        this.kunci = true;
        $$('#pd-grid .kad-ingat').forEach(k => k.classList.add('buka'));
        let baki = this.N + 1; // 4 pasang = 5 saat, 6 = 7 saat, 8 = 9 saat
        const kemas = () => {
            const el = $('#pd-lihat'); if (!el) return;
            el.innerHTML = `${ik('bulb')} <span>Ingat kedudukan setiap kad! Kad akan ditutup dalam <b>${baki}</b> saat.</span>
              <button class="btn-kaca kecil" id="pd-langkau">Saya dah sedia</button>`;
        };
        kemas();
        this.tLihat = setInterval(() => { baki--; if (baki <= 0) this.tutupSemua(); else kemas(); }, 1000);
    },
    tutupSemua() {
        clearInterval(this.tLihat); this.tLihat = null;
        $$('#pd-grid .kad-ingat').forEach(k => k.classList.remove('buka'));
        const g = $('#pd-grid'); if (g) g.classList.remove('lihat');
        const el = $('#pd-lihat'); if (el) { el.innerHTML = `${ik('play')} <span>Mula! Balikkan dua kad untuk mencari pasangan.</span>`; el.classList.add('mula'); }
        setTimeout(() => { this.kunci = false; }, 450); // tunggu animasi tutup selesai
    },
    balik(el) {
        if (this.kunci || el.classList.contains('buka') || el.classList.contains('padan')) return;
        if (!this.tim) this.tim = setInterval(() => {
            this.saat++; const m = $('#pd-masa'); if (m) m.textContent = `${Math.floor(this.saat / 60)}:${String(this.saat % 60).padStart(2, '0')}`;
        }, 1000);
        const k = this.kad[+el.dataset.i];
        el.classList.add('buka'); bunyi('klik'); if (k.jenis === 'h') sebut(k.sebut);
        this.terbuka.push(el);
        if (this.terbuka.length < 2) return;
        this.gerak++; $('#pd-gerak').textContent = this.gerak;
        const [a, b] = this.terbuka, ka = this.kad[+a.dataset.i], kb = this.kad[+b.dataset.i];
        // Padan jika satu kad huruf dan satu kad makhraj yang sama (mana-mana huruf dari makhraj itu)
        const padan = ka.jenis !== kb.jenis && ka.mk === kb.mk;
        if (ka.jenis !== kb.jenis && typeof Skor !== 'undefined') Skor.jawapan((ka.jenis === 'h' ? ka : kb).mk, padan);
        if (padan) {
            [a, b].forEach(x => { x.classList.remove('buka'); x.classList.add('padan'); });
            this.terbuka = []; this.pasang++; bunyi('betul');
            if (this.pasang === this.N) this.tamat();
        } else {
            this.kunci = true; bunyi('salah');
            setTimeout(() => { a.classList.remove('buka'); b.classList.remove('buka'); this.terbuka = []; this.kunci = false; }, 950);
        }
    },
    tamat() {
        clearInterval(this.tim); this.tim = null;
        const N = this.N, bintang = this.gerak <= N + 2 ? 3 : this.gerak <= N * 2 ? 2 : 1;
        const terbaik = rekod('padanan' + N, this.gerak, true);
        const w = N === 8 ? 1 : N === 6 ? 0.85 : 0.7;
        const nota = typeof Skor !== 'undefined' ? Skor.selesai('padanan', Math.min(100, 100 * N / this.gerak * w)) : '';
        bunyi('menang'); confetti(30);
        bukaModal(`<div class="besar-ikon">${ik('trophy')}</div><h2>Semua padan!</h2>
          <div class="bintang-besar">${bintangSvg(bintang)}</div>
          <p>${this.gerak} gerakan dalam ${Math.floor(this.saat / 60)}:${String(this.saat % 60).padStart(2, '0')}. Terbaik: ${terbaik} gerakan.</p>
          ${nota}
          <div class="modal-butang"><button class="btn-utama" data-act="ulang">Main semula</button><button class="btn-kaca" data-act="hub">Ke Aktiviti</button></div>`,
            { ulang: () => this.mula(N), hub: () => papar('aktiviti') });
    }
};

// ================= SUSUN HURUF =================
const Susun = {
    on: false, y: 0, laju: 70, skor: 0, hati: 3, akhir: 0, tok: 0, item: null, last: 0, raf: 0,
    masuk() { this.henti(); this.render(); },
    henti() { this.on = false; this.tok++; cancelAnimationFrame(this.raf); },
    render() {
        const root = $('#view-susun');
        const best = (Sim.rekod || {}).susun;
        root.innerHTML = tajukAkt('Susun Huruf', 'Huruf jatuh dari atas. Tekan bakul makhraj yang betul sebelum ia sampai ke bawah.') + `
          <div class="akt-bar"><div class="akt-stat"><span>Masa <b id="sn-masa">60</b></span><span>Skor <b id="sn-skor">0</b></span><span>Terbaik <b>${best === undefined ? '-' : best}</b></span></div>
            <div class="hud-hati" id="sn-hati"></div></div>
          <div class="susun-pentas" id="sn-pentas"><div class="susun-ubin arab" id="sn-ubin" hidden></div>
            <div class="susun-mula" id="sn-mula"><button class="btn-utama" id="sn-btn">${ik('play', 'isi')} Mula</button><p class="s-maklum">Tekan bakul atau kekunci 1 hingga 5.</p></div></div>
          <div class="bakul-baris">${urutMk.map((id, i) => { const m = M(id); return `<button class="bakul" data-id="${id}" style="--w:${m.warna}"><b>${i + 1}</b><span class="arab">${m.arab}</span><small>${m.nama}</small></button>`; }).join('')}</div>`;
        this.hati = 3; this.kemasHati();
        root.onclick = e => {
            if (e.target.closest('#sn-btn')) { bunyi('klik'); this.mula(); return; }
            const b = e.target.closest('.bakul'); if (b) this.jawab(b.dataset.id);
        };
    },
    kemasHati() { const h = $('#sn-hati'); if (h) h.innerHTML = ik('heart', 'isi').repeat(this.hati) + ik('heart', 'pudar').repeat(3 - this.hati); },
    mula() {
        this.tok++; this.on = true; this.skor = 0; this.hati = 3; this.laju = 70; this.dek = kocok(POOL); this.item = null;
        this.akhir = performance.now() + 60000; this.last = performance.now();
        $('#sn-mula').hidden = true; $('#sn-skor').textContent = 0; this.kemasHati();
        // Telefon: skrol supaya ruang permainan dan bakul kelihatan sepenuhnya
        if (innerWidth <= 760) {
            const bar = $('#view-susun .akt-bar'), atas = $('.atas');
            if (bar) window.scrollTo({ top: bar.getBoundingClientRect().top + scrollY - (atas ? atas.offsetHeight : 64) - 6, behavior: 'smooth' });
        }
        this.seterusnya();
        const tok = this.tok, loop = t => { if (!this.on || tok !== this.tok) return; this.tick(t); this.raf = requestAnimationFrame(loop); };
        this.raf = requestAnimationFrame(loop);
    },
    seterusnya() {
        if (!this.dek || !this.dek.length) {
            this.dek = kocok(POOL);
            if (this.item && this.dek[0].h === this.item.h) this.dek.push(this.dek.shift());
        }
        this.item = this.dek.shift(); this.y = -10;
        const u = $('#sn-ubin'); u.textContent = this.item.tampil; u.hidden = false;
        u.style.left = (15 + Math.random() * 70) + '%'; this.letak();
    },
    letak() { $('#sn-ubin').style.transform = `translate(-50%, ${this.y}px)`; },
    tick(t) {
        const dt = Math.min(0.05, (t - this.last) / 1000); this.last = t;
        const baki = Math.max(0, Math.ceil((this.akhir - t) / 1000)); $('#sn-masa').textContent = baki;
        if (baki <= 0) { this.tamat(); return; }
        const had = $('#sn-pentas').clientHeight - $('#sn-ubin').offsetHeight - 6;
        this.y += this.laju * dt; this.letak();
        if (this.y >= had) this.salah(null);
    },
    jawab(id) {
        if (!this.on) return;
        const b = $(`.bakul[data-id="${id}"]`);
        if (typeof Skor !== 'undefined') Skor.jawapan(this.item.mk, id === this.item.mk);
        if (id === this.item.mk) {
            this.skor++; this.laju += 7; $('#sn-skor').textContent = this.skor; bunyi('betul');
            this.kelip(b, 'betul'); this.seterusnya();
        } else { this.kelip(b, 'salah'); this.salah(id); }
    },
    salah(id) {
        this.hati--; this.kemasHati(); bunyi('salah');
        if (id === null) { if (typeof Skor !== 'undefined') Skor.jawapan(this.item.mk, false); const bk = $(`.bakul[data-id="${this.item.mk}"]`); this.kelip(bk, 'betul'); }
        if (this.hati <= 0) this.tamat(); else this.seterusnya();
    },
    kelip(el, k) { el.classList.add(k); setTimeout(() => el.classList.remove(k), 350); },
    tamat() {
        if (!this.on) return; this.on = false; this.tok++; cancelAnimationFrame(this.raf);
        const terbaik = rekod('susun', this.skor, false);
        const nota = typeof Skor !== 'undefined' ? Skor.selesai('susun', this.skor * 5) : '';
        bunyi('menang'); confetti(20);
        bukaModal(`<div class="besar-ikon">${ik('basket')}</div><h2>Tamat!</h2>
          <p>Kamu menyusun <b>${this.skor}</b> huruf dengan betul. Terbaik: ${terbaik}.</p>
          ${nota}
          <div class="modal-butang"><button class="btn-utama" data-act="ulang">Main semula</button><button class="btn-kaca" data-act="hub">Ke Aktiviti</button></div>`,
            { ulang: () => this.render(), hub: () => papar('aktiviti') });
    }
};
document.addEventListener('keydown', e => {
    if (!Susun.on) return; const n = +e.key; if (n >= 1 && n <= 5) Susun.jawab(urutMk[n - 1]);
});

// ================= SERET HURUF =================
const Seret = {
    ubin: [], salah: 0, letak: 0, pilih: null, drag: null,
    masuk() { this.mula(); }, // sentiasa permainan baharu (dikocok)
    henti() { },
    mula() {
        this.siap = true; this.ubin = pilihPool(6, 4); this.salah = 0; this.letak = 0; this.pilih = null;
        const root = $('#view-seret');
        root.innerHTML = tajukAkt('Seret Huruf', 'Seret huruf ke kawasan yang betul pada kepala. Boleh juga tekan huruf, kemudian tekan bulatan.') + `
          <div class="akt-dua">
            <div class="akt-kiri">${kepalaHtml()}</div>
            <div class="akt-kanan">${legendaHtml()}
              <p class="akt-mesej" id="sr-mesej">Pilih huruf dan letakkan di tempat keluarnya.</p>
              <div class="dulang" id="sr-dulang">${this.ubin.map((u, i) => `<div class="ubin arab" data-i="${i}" tabindex="0" role="button" aria-label="Huruf ${u.h}">${u.tampil}</div>`).join('')}</div>
              <button class="btn-kaca kecil" id="sr-baharu">${ik('refresh')} Pusingan baharu</button>
            </div></div>`;
        const dulang = $('#sr-dulang');
        dulang.onpointerdown = e => {
            const t = e.target.closest('.ubin'); if (!t || t.classList.contains('letak')) return;
            this.drag = { t, sx: e.clientX, sy: e.clientY, gerak: false };
            t.setPointerCapture(e.pointerId); t.classList.add('seret');
        };
        dulang.onpointermove = e => {
            const d = this.drag; if (!d) return;
            const dx = e.clientX - d.sx, dy = e.clientY - d.sy;
            if (Math.abs(dx) + Math.abs(dy) > 8) d.gerak = true;
            d.t.style.transform = `translate(${dx}px, ${dy}px)`;
            $$('#view-seret .zon').forEach(z => z.classList.remove('hampir'));
            const z = this.zonDi(e.clientX, e.clientY); if (z) z.classList.add('hampir');
        };
        dulang.onpointerup = e => {
            const d = this.drag; if (!d) return; this.drag = null;
            d.t.classList.remove('seret'); d.t.style.transform = '';
            $$('#view-seret .zon').forEach(z => z.classList.remove('hampir'));
            if (d.gerak) { const z = this.zonDi(e.clientX, e.clientY); if (z) this.semak(d.t, z); }
            else { // ketik: pilih huruf
                $$('.ubin', dulang).forEach(x => x.classList.remove('pilih'));
                this.pilih = this.pilih === d.t ? null : d.t; if (this.pilih) d.t.classList.add('pilih');
                const u = this.ubin[+d.t.dataset.i]; sebut(u.h);
            }
        };
        root.onclick = e => {
            const z = e.target.closest('.zon'); if (z && this.pilih) { this.semak(this.pilih, z); return; }
            if (e.target.closest('#sr-baharu')) { bunyi('klik'); this.mula(); }
        };
    },
    zonDi(x, y) {
        let dekat = null, jarak = 1e9;
        $$('#view-seret .zon').forEach(z => {
            const r = z.getBoundingClientRect(), d = Math.hypot(x - (r.left + r.width / 2), y - (r.top + r.height / 2));
            if (d < jarak) { jarak = d; dekat = z; }
        });
        return jarak < 40 ? dekat : null;
    },
    semak(t, z) {
        const u = this.ubin[+t.dataset.i], id = z.dataset.id, mesej = $('#sr-mesej');
        if (typeof Skor !== 'undefined') Skor.jawapan(u.mk, u.mk === id);
        if (u.mk === id) {
            t.classList.add('letak'); t.classList.remove('pilih'); this.pilih = null; this.letak++; bunyi('betul');
            z.classList.add('betul'); setTimeout(() => z.classList.remove('betul'), 600);
            $(`.legenda li[data-id="${id}"] .lg-huruf`).textContent += ' ' + u.tampil;
            mesej.textContent = `Betul! ${NAMA_HURUF[u.h]} keluar dari ${M(id).nama}.`;
            if (this.letak === this.ubin.length) this.tamat();
        } else {
            this.salah++; bunyi('salah');
            [t, z].forEach(x => { x.classList.add('goyang'); setTimeout(() => x.classList.remove('goyang'), 450); });
            mesej.textContent = 'Belum tepat. Cuba kawasan yang lain.';
        }
    },
    tamat() {
        const bintang = this.salah === 0 ? 3 : this.salah <= 2 ? 2 : 1;
        const nota = typeof Skor !== 'undefined' ? Skor.selesai('seret', Math.max(10, 100 - 12 * this.salah)) : '';
        bunyi('menang'); confetti(30);
        bukaModal(`<div class="besar-ikon">${ik('trophy')}</div><h2>Semua tepat!</h2><div class="bintang-besar">${bintangSvg(bintang)}</div>
          <p>${this.salah} kesilapan.</p>${nota}<div class="modal-butang"><button class="btn-utama" data-act="ulang">Pusingan baharu</button><button class="btn-kaca" data-act="hub">Ke Aktiviti</button></div>`,
            { ulang: () => this.mula(), hub: () => papar('aktiviti') });
    }
};

// ================= CARI HURUF TERSEMBUNYI =================
// 6 gambar (data-sembunyi.js). Setiap gambar menyorok 10 huruf yang warnanya menyatu dengan gambar.
// Apabila huruf dijumpai, murid perlu memilih makhraj huruf itu. Huruf dan kedudukan dikocok setiap kali main.
const Sembunyi = {
    BIL: 10, JARAK: 115,
    ATAS: 216, // gambar 1152x864 dipotong kepada 16:9 (1152x648) bermula dari y=216, jadi papan tanda di atas tidak kelihatan
    masuk() { this.pilihGambar(); },
    henti() { clearInterval(this.tim); this.tim = null; this.tok = (this.tok || 0) + 1; this.berputar = false; },
    // ----- bintang setiap gambar, disimpan bagi setiap pemain -----
    // Pemain berdaftar: disimpan dalam Papan Skor (pemain.gambar). Pemain baharu bermula dengan bintang kosong.
    // Mod main sahaja: disimpan sementara sahaja (hilang apabila laman dibuka semula).
    tetamu: {},
    rekodGambar() {
        const p = typeof Skor !== 'undefined' ? Skor.pemain() : null;
        if (!p) return this.tetamu;
        return (p.gambar = p.gambar || {});
    },
    simpanGambar(id, mata) {
        const r = this.rekodGambar(), lama = r[id] || 0;
        if (mata > lama) { r[id] = mata; if (typeof Skor !== 'undefined' && Skor.pemain()) Skor.simpan(); }
        return mata > lama && lama > 0; // true jika rekod baharu
    },
    // ----- skrin pilih gambar -----
    pilihGambar() {
        this.henti();
        this.skrin = 'pilih';
        const r = this.rekodGambar();
        const root = $('#view-sembunyi');
        root.innerHTML = tajukAkt('Cari Huruf Tersembunyi', `Setiap gambar menyorok ${this.BIL} huruf. Cari semuanya, kemudian pilih makhraj setiap huruf.`) + `
          <div class="sb-pilih">${GAMBAR_SEMBUNYI.map(g => {
            const m = r[g.id], b = m ? this.bintang(m) : 0;
            return `<button class="sb-kad" data-g="${g.id}"><img src="${g.gambar}" alt="${g.nama}" loading="lazy">
              <span class="sb-kad-teks"><b>${g.nama}</b><span class="bintang-baris">${bintangSvg(b)}</span></span></button>`;
        }).join('')}</div>
          <div class="baris-tengah"><button class="btn-utama" id="sb-rawak">${ik('play', 'isi')} Gambar rawak</button></div>`;
        root.onclick = e => {
            const k = e.target.closest('.sb-kad'); if (k && !this.berputar) { bunyi('klik'); this.mula(+k.dataset.g); return; }
            if (e.target.closest('#sb-rawak')) this.rawak();
        };
    },
    // Animasi pilih rawak: sorotan bergerak dari gambar ke gambar, semakin perlahan, lalu berhenti pada satu gambar
    rawak() {
        if (this.berputar) return;
        const kad = $$('#view-sembunyi .sb-kad'); if (!kad.length) return;
        this.berputar = true;
        $('#view-sembunyi').classList.add('sb-putar');
        $('#sb-rawak').disabled = true;
        const akhir = Math.floor(Math.random() * kad.length);
        const langkah = kad.length * 3 + akhir;   // 3 pusingan penuh, kemudian berhenti pada gambar pilihan
        const tok = this.tok = (this.tok || 0) + 1;
        let n = 0;
        const gerak = () => {
            if (tok !== this.tok || !document.body.contains(kad[0])) { this.berputar = false; return; }
            kad.forEach((k, j) => k.classList.toggle('sorot', j === n % kad.length));
            bunyi('klik');
            if (n >= langkah) {
                const k = kad[akhir]; k.classList.add('terpilih');
                setTimeout(() => { this.berputar = false; if (tok === this.tok) this.mula(+k.dataset.g); }, 1100);
                return;
            }
            const baki = langkah - n++;
            setTimeout(gerak, baki > 10 ? 70 : 70 + (10 - baki) * 40); // perlahan di hujung
        };
        gerak();
    },
    bintang(m) { return m >= 85 ? 3 : m >= 60 ? 2 : 1; },
    // 10 huruf berbeza: sekurang-kurangnya 3 Al-Halq, 3 Al-Lisan dan 2 Asy-Syafatain, selebihnya rawak
    pilihHuruf() {
        const ambil = (mk, n) => kocok(HURUF_KUIZ.filter(x => x.makhraj === mk)).slice(0, n);
        const asas = [...ambil('halq', 3), ...ambil('lisan', 3), ...ambil('syafatain', 2)];
        const baki = kocok(HURUF_KUIZ.filter(x => !asas.includes(x))).slice(0, this.BIL - asas.length);
        return kocok([...asas, ...baki]);
    },
    // titik rawak yang tidak terlalu rapat antara satu sama lain
    pilihTitik(g) {
        const pilih = [];
        for (const t of kocok(g.titik.filter(t => t[1] >= this.ATAS + 30))) { // hanya titik dalam kawasan 16:9
            if (pilih.every(p => Math.hypot(p[0] - t[0], p[1] - t[1]) >= this.JARAK)) pilih.push(t);
            if (pilih.length === this.BIL) break;
        }
        return pilih;
    },
    // ----- permainan -----
    mula(id) {
        this.henti();
        this.skrin = 'main';
        const g = GAMBAR_SEMBUNYI.find(x => x.id === id);
        const titik = this.pilihTitik(g);
        this.g = g;
        this.huruf = this.pilihHuruf().map((x, i) => ({ h: x.huruf, mk: x.makhraj, jumpa: false, jawab: null, t: titik[i] }));
        Object.assign(this, { jumpa: 0, silap: 0, petunjuk: 0, saat: 0, semasa: null });
        const root = $('#view-sembunyi');
        root.innerHTML = tajukAkt(g.nama, `Cari ${this.BIL} huruf yang disorok dalam gambar. Tekan huruf yang kamu jumpa, kemudian pilih makhrajnya.`) + `
          <div class="akt-bar"><div class="akt-stat"><span>Jumpa <b id="sb-jumpa">0/${this.BIL}</b></span><span>Masa <b id="sb-masa">0:00</b></span><span>Silap <b id="sb-silap">0</b></span></div>
</div>
          <div class="sb-slot" id="sb-slot">${'<i></i>'.repeat(this.BIL)}</div>
          <div class="sb-gambar" id="sb-gambar"><svg viewBox="0 ${this.ATAS} 1152 648" role="img" aria-label="${g.nama}: gambar dengan huruf tersembunyi">
            <image href="${g.gambar}" width="1152" height="864"/>
            <g id="sb-huruf">${this.huruf.map((x, i) => {
            const [tx, ty, warna] = x.t, putar = Math.round(Math.random() * 80 - 40), saiz = 34 + Math.round(Math.random() * 10);
            return `<g class="sb-h" data-i="${i}" transform="translate(${tx} ${ty}) rotate(${putar})">
                  <circle r="30" class="sb-kena"/><text class="arab" font-size="${saiz}" fill="${warna}" text-anchor="middle" dominant-baseline="central">${x.h}</text></g>`;
        }).join('')}</g></svg></div>
          <p class="akt-mesej" id="sb-mesej">Huruf disorok di dinding, pokok, tanah dan barang-barang. Teliti betul-betul!</p>
          <div class="ks-butang"><button class="btn-kaca kecil" id="sb-bantu">${ik('bulb')} Petunjuk</button>
            <button class="btn-kaca kecil" id="sb-tukar">${ik('image')} Tukar gambar</button></div>`;
        root.onclick = e => {
            const h = e.target.closest('.sb-h'); if (h) { this.tekan(+h.dataset.i); return; }
            const p = e.target.closest('.sb-pilihan'); if (p) { this.jawab(p.dataset.mk); return; }
            if (e.target.closest('#sb-bantu')) { this.bantu(); return; }
            if (e.target.closest('#sb-tukar')) { bunyi('klik'); this.pilihGambar(); }
        };
        this.tim = setInterval(() => { this.saat++; const m = $('#sb-masa'); if (m) m.textContent = this.masa(); }, 1000);
    },
    masa() { return `${Math.floor(this.saat / 60)}:${String(this.saat % 60).padStart(2, '0')}`; },
    tekan(i) {
        const x = this.huruf[i];
        if (x.jumpa || this.semasa !== null) return;
        x.jumpa = true; this.jumpa++; this.semasa = i;
        bunyi('betul'); sebut(x.h);
        const g = $(`#sb-huruf .sb-h[data-i="${i}"]`); g.classList.remove('kilat'); g.classList.add('jumpa');
        $('#sb-jumpa').textContent = `${this.jumpa}/${this.BIL}`;
        // Soalan dipaparkan sebagai popup
        const isi = $('#modal-isi');
        isi.innerHTML = `<div class="sb-soal">
            <div class="sb-soal-atas"><button class="sb-soal-h arab" id="sb-dengar" title="Dengar">${x.h}</button>
              <div><small>Kamu jumpa huruf ${NAMA_HURUF[x.h]}! (${this.jumpa}/${this.BIL})</small><b>Huruf ini keluar dari mana?</b></div></div>
            <div class="s-pilihan teks">${['jauf', 'halq', 'lisan', 'syafatain'].map(id => `<button class="pilihan sb-pilihan" data-mk="${id}">${M(id).nama} (${M(id).terjemah})</button>`).join('')}</div>
          </div>`;
        isi.onclick = e => {
            const p = e.target.closest('.sb-pilihan'); if (p) { this.jawab(p.dataset.mk, p); return; }
            if (e.target.closest('#sb-dengar')) { sebut(x.h); return; }
            if (e.target.closest('#sb-teruskan')) { bunyi('klik'); isi.onclick = null; tutupModal(); if (this.jumpa >= this.BIL) this.tamat(); }
        };
        $('#modal').hidden = false;
        $('#sb-mesej').textContent = 'Pilih makhraj untuk huruf ini.'; $('#sb-mesej').className = 'akt-mesej';
    },
    jawab(mk, btn) {
        if (this.semasa === null) return;
        const i = this.semasa, x = this.huruf[i], betul = mk === x.mk, m = M(x.mk);
        this.semasa = null; x.jawab = betul;
        if (typeof Skor !== 'undefined') Skor.jawapan(x.mk, betul);
        const g = $(`#sb-huruf .sb-h[data-i="${i}"]`);
        g.classList.add(betul ? 'betul' : 'salah');
        g.querySelector('text').setAttribute('fill', m.warna);
        const slot = $$('#sb-slot i')[this.jumpa - 1];
        if (slot) { slot.textContent = x.h; slot.style.setProperty('--w', m.warna); slot.classList.add('isi', betul ? 'ok' : 'tidak'); slot.title = m.nama; }
        // Tunjuk jawapan dalam popup yang sama
        $$('#modal-isi .sb-pilihan').forEach(b => { b.disabled = true; if (b.dataset.mk === x.mk) b.classList.add('betul'); });
        if (!betul && btn) btn.classList.add('salah');
        const akhir = this.jumpa >= this.BIL;
        const sb = $('#modal-isi .sb-soal');
        if (sb) sb.insertAdjacentHTML('beforeend', `<p class="s-maklum ${betul ? 'ok' : ''} sb-maklum">${betul ? '<b>Betul!</b>' : '<b>Belum tepat.</b>'}
            <span class="arab">${x.h}</span> (${NAMA_HURUF[x.h]}) keluar dari <b>${m.nama}</b> (${m.terjemah.toLowerCase()}).</p>
          <div class="modal-butang"><button class="btn-utama" id="sb-teruskan">${akhir ? `Lihat keputusan ${ik('trophy')}` : `Teruskan mencari ${ik('arrow-right')}`}</button></div>`);
        const mesej = $('#sb-mesej');
        if (betul) { bunyi('betul'); mesej.innerHTML = `Betul! <b class="arab">${x.h}</b> (${NAMA_HURUF[x.h]}) keluar dari ${m.nama} (${m.terjemah.toLowerCase()}).`; mesej.className = 'akt-mesej betul'; }
        else {
            this.silap++; $('#sb-silap').textContent = this.silap; bunyi('salah');
            mesej.innerHTML = `Belum tepat. <b class="arab">${x.h}</b> (${NAMA_HURUF[x.h]}) keluar dari <b>${m.nama}</b> (${m.terjemah.toLowerCase()}).`; mesej.className = 'akt-mesej salah';
        }
    },
    bantu() {
        if (this.semasa !== null) return;
        const i = this.huruf.findIndex(x => !x.jumpa); if (i < 0) return;
        bunyi('klik'); this.petunjuk++;
        const g = $(`#sb-huruf .sb-h[data-i="${i}"]`);
        g.classList.remove('kilat'); void g.getBoundingClientRect(); g.classList.add('kilat');
        $('#sb-mesej').innerHTML = `${ik('bulb')} Lihat bulatan kuning yang berkelip! (mata dikurangkan 5)`; $('#sb-mesej').className = 'akt-mesej';
    },
    tamat() {
        this.henti();
        const betul = this.huruf.filter(x => x.jawab).length;
        const mata = Math.max(10, 100 - this.silap * 5 - this.petunjuk * 5);
        const bintang = this.bintang(mata);
        const baharu = this.simpanGambar(this.g.id, mata);
        const nota = typeof Skor !== 'undefined' ? Skor.selesai('sembunyi', mata) : '';
        bunyi('menang'); confetti(35);
        const salah = this.huruf.filter(x => !x.jawab);
        bukaModal(`<div class="besar-ikon">${ik('trophy')}</div><h2>Semua huruf dijumpai!</h2>
          <div class="bintang-besar">${bintangSvg(bintang)}</div>
          ${baharu ? `<p class="rumusan-ok">${ik('trophy')} Rekod bintang baharu untuk ${this.g.nama}!</p>` : ''}
          <div class="rumusan-stat"><div><b>${betul}/${this.BIL}</b><small>makhraj betul</small></div><div><b>${this.masa()}</b><small>masa</small></div><div><b>${this.petunjuk}</b><small>petunjuk</small></div></div>
          ${salah.length ? `<details class="rumusan" open><summary>${ik('book')} Perkara untuk diingat (${salah.length})</summary>
            <ul>${salah.map(x => `<li><span><b class="arab">${x.h}</b> (${NAMA_HURUF[x.h]}) keluar dari ${M(x.mk).nama}.</span></li>`).join('')}</ul></details>` : ''}
          ${nota}
          <div class="modal-butang"><button class="btn-utama" data-act="ulang">${ik('refresh')} Main semula</button>
            <button class="btn-kaca" data-act="tukar">${ik('image')} Gambar lain</button><button class="btn-kaca" data-act="hub">Ke Aktiviti</button></div>`,
            { ulang: () => this.mula(this.g.id), tukar: () => this.pilihGambar(), hub: () => papar('aktiviti') });
    }
};

// ================= PENGURUS PAPARAN =================
const Aktiviti = {
    modul: { perbandingan: Perbandingan, padanan: Padanan, susun: Susun, seret: Seret, sembunyi: Sembunyi },
    papar(view) {
        if (typeof Skor !== 'undefined') {
            if (KUMPULAN_AKT.includes(view) && Skor.mod === null) Skor.tanya();
            if (view === 'skor') Skor.render();
            Skor.kemasBar();
        }
        Object.entries(this.modul).forEach(([k, m]) => { if (k !== view) m.henti(); });
        if (this.modul[view]) this.modul[view].masuk();
    }
};

document.addEventListener('DOMContentLoaded', () => { bina_takrif(); bina_keliru(); bina_sifat(); bina_subnav(); });