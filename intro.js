// ===== ANIMASI PEMBUKA LOGO V-Makhraj =====
// Dimainkan sekali setiap kali web dibuka (sekali bagi setiap tab; muat semula halaman tidak mengulanginya).
// Untuk sentiasa main setiap kali muat semula, tukar SEKALI_SETIAP_TAB kepada false.
// Untuk mematikan terus, padam <div id="intro"> dalam index.html.
(() => {
    const SEKALI_SETIAP_TAB = true;
    const TEMPOH = 3600; // ms sebelum halaman Utama dipaparkan
    const html = document.documentElement, intro = document.getElementById('intro');
    if (!intro) { html.classList.remove('intro-aktif'); return; }
    if (!html.classList.contains('intro-aktif')) { intro.remove(); return; }

    const kurang = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let siap = false, pemasa;
    function tamat() {
        if (siap) return; siap = true; clearTimeout(pemasa);
        try { if (SEKALI_SETIAP_TAB) sessionStorage.setItem('makhraj_intro', '1'); } catch (e) { }
        intro.classList.add('keluar');
        setTimeout(() => {
            html.classList.remove('intro-aktif');       // header dan kandungan mula beranimasi masuk
            if (typeof Animasi !== 'undefined' && Animasi.mula) Animasi.mula();
        }, 350);
        setTimeout(() => intro.remove(), 900);
        document.removeEventListener('keydown', kekunci);
    }
    const kekunci = e => { if (['Escape', 'Enter', ' '].includes(e.key)) { e.preventDefault(); tamat(); } };
    document.addEventListener('keydown', kekunci);
    document.getElementById('intro-langkau').addEventListener('click', tamat);

    // Mula kiraan selepas logo dimuatkan (atau maksimum 1.5 saat jika lambat)
    const logo = intro.querySelector('.intro-logo');
    let mula = false;
    const mulakan = () => {
        if (mula) return; mula = true;
        intro.classList.add('main');
        pemasa = setTimeout(tamat, kurang ? 1200 : TEMPOH);
    };
    if (logo.complete) mulakan(); else { logo.addEventListener('load', mulakan); logo.addEventListener('error', mulakan); setTimeout(mulakan, 1500); }
})();