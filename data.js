// ===== DATA MAKHRAJ HURUF =====
const NAMA_HURUF = {
    'ا': 'Alif', 'ء': 'Hamzah', 'ب': 'Ba', 'ت': 'Ta', 'ث': 'Tha', 'ج': 'Jim',
    'ح': 'Ha', 'خ': 'Kho', 'د': 'Dal', 'ذ': 'Zal', 'ر': 'Ra', 'ز': 'Zai',
    'س': 'Sin', 'ش': 'Syin', 'ص': 'Sad', 'ض': 'Dhad', 'ط': 'To', 'ظ': 'Zho',
    'ع': 'Ain', 'غ': 'Ghain', 'ف': 'Fa', 'ق': 'Qaf', 'ك': 'Kaf', 'ل': 'Lam',
    'م': 'Mim', 'ن': 'Nun', 'ه': 'Ha (ه)', 'و': 'Wau', 'ي': 'Ya'
};

// ===== SEBUTAN BERSUKUN (bahagian Belajar) =====
// Cara menguji makhraj: hamzah berbaris fathah di hadapan, kemudian huruf bersukun (contoh: أَبْ).
// Bunyi berhenti tepat di tempat keluar huruf, jadi makhrajnya jelas.
// Pengecualian: huruf mad (Al-Jauf) dibaca panjang dan Al-Khaisyum dibaca berdengung.
const BACAAN_KHAS = {
    jauf: { 'ا': 'آ', 'و': 'أُو', 'ي': 'إِي' },
    khaisyum: { 'ن': 'أَنّْ', 'م': 'أَمّْ' }
};
function bacaSukun(h, mk) {
    const khas = BACAAN_KHAS[mk];
    if (khas && khas[h]) return khas[h];
    if (h === 'ا') return 'آ';
    if (h === 'ء') return 'أَءْ';
    return 'أَ' + h + 'ْ';
}
// Popup "Tahukah anda?" apabila halaman makhraj dibuka (bahagian Belajar)
const TAHUKAH = {
    jauf: 'Huruf di bawah Al-Jauf ialah huruf mad (<bdi class="arab">ا و ي</bdi>). Bunyi panjangnya mengalir dari rongga mulut dan kerongkong, bukan dari satu titik tertentu!',
    khaisyum: 'Huruf <bdi class="arab">م</bdi> dan <bdi class="arab">ن</bdi> di bawah Al-Khaisyum bukan keluar dari hidung. Yang keluar dari rongga hidung ialah bunyi dengungnya (ghunnah)!',
    // {contoh} diganti dengan satu huruf bersukun daripada makhraj yang sedang dibuka (dipilih secara rawak)
    lain: 'Huruf disebut dengan baris mati (sukun), seperti {contoh}, kerana bunyinya akan berhenti tepat di tempat keluarnya huruf itu, jadi lebih mudah untuk kenal pasti makhrajnya!'
};
function teksTahukah(id) {
    if (TAHUKAH[id]) return TAHUKAH[id];
    const m = MAKHRAJ.find(x => x.id === id);
    const huruf = m ? m.tempat.flatMap(t => t.huruf).filter(h => h !== 'و' && h !== 'ي') : ['ب'];
    const h = huruf[Math.floor(Math.random() * huruf.length)];
    return TAHUKAH.lain.replace('{contoh}', `<bdi class="arab">${bacaSukun(h, id)}</bdi>`);
}

// Label kecil di bawah kotak sebutan
const labelSukun = mk => mk === 'jauf' ? 'Bacaan mad' : mk === 'khaisyum' ? 'Berdengung' : 'Bersukun';

const MAKHRAJ = [
    {
        id: 'jauf', nama: 'Al-Jauf', terjemah: 'Rongga mulut', arab: 'الجوف', warna: '#7C5CE0',
        ringkas: 'Bunyi keluar dari ruang kosong di dalam rongga mulut. Ini untuk huruf mad (panjang).',
        tempat: [
            { huruf: ['ا', 'و', 'ي'], info: 'Ruang kosong rongga mulut. Bunyi dipanjangkan 2 harakat, tanpa menyentuh bahagian mulut yang lain.' }
        ],
        tip: 'Buka mulut dan alirkan nafas dengan lembut, seperti menyebut "aaaa..." panjang.'
    },
    {
        id: 'halq', nama: 'Al-Halq', terjemah: 'Kerongkong', arab: 'الحلق', warna: '#10A672',
        ringkas: 'Bunyi keluar dari kerongkong. Ada 3 tempat: pangkal, tengah dan hujung kerongkong.',
        tempat: [
            { huruf: ['ء', 'ه'], info: 'Pangkal kerongkong (paling dalam).' },
            { huruf: ['ع', 'ح'], info: 'Tengah kerongkong.' },
            { huruf: ['غ', 'خ'], info: 'Hujung kerongkong (paling dekat dengan mulut).' }
        ],
        tip: 'Letakkan jari di leher dan rasa getaran semasa menyebut huruf-huruf ini.'
    },
    {
        id: 'lisan', nama: 'Al-Lisan', terjemah: 'Lidah', arab: 'اللسان', warna: '#DB2777',
        ringkas: 'Bunyi keluar dari lidah. Ini bahagian paling banyak, iaitu 10 tempat!',
        tempat: [
            { huruf: ['ق'], info: 'Pangkal lidah (paling belakang) bertemu lelangit atas.' },
            { huruf: ['ك'], info: 'Pangkal lidah, sedikit ke depan daripada Qaf, bertemu lelangit atas.' },
            { huruf: ['ج', 'ش', 'ي'], info: 'Tengah lidah bertemu lelangit atas.' },
            { huruf: ['ض'], info: 'Tepi lidah bertemu gigi geraham atas.' },
            { huruf: ['ل'], info: 'Tepi hujung lidah bertemu gusi gigi atas.' },
            { huruf: ['ن'], info: 'Hujung lidah bertemu gusi gigi atas (sedikit di bawah Lam).' },
            { huruf: ['ر'], info: 'Hujung lidah, sedikit ke belakang daripada Nun.' },
            { huruf: ['ط', 'د', 'ت'], info: 'Hujung lidah bertemu pangkal gigi kacip atas.' },
            { huruf: ['ص', 'س', 'ز'], info: 'Hujung lidah hampir dengan hujung gigi kacip bawah.' },
            { huruf: ['ظ', 'ذ', 'ث'], info: 'Hujung lidah bertemu hujung gigi kacip atas.' }
        ],
        tip: 'Pandang cermin dan perhatikan di mana hujung lidah kamu berada.'
    },
    {
        id: 'syafatain', nama: 'Asy-Syafatain', terjemah: 'Dua bibir', arab: 'الشفتان', warna: '#D98E04',
        ringkas: 'Bunyi keluar dari dua bibir. Ada 2 tempat.',
        tempat: [
            { huruf: ['ف'], info: 'Hujung gigi kacip atas bertemu bahagian dalam bibir bawah.' },
            { huruf: ['و', 'ب', 'م'], info: 'Dua bibir bertemu. Wau dengan bibir dibulatkan, Ba dan Mim dengan bibir dirapatkan.' }
        ],
        tip: 'Rapatkan bibir untuk Ba dan Mim, bulatkan bibir untuk Wau.'
    },
    {
        id: 'khaisyum', nama: 'Al-Khaisyum', terjemah: 'Pangkal hidung', arab: 'الخيشوم', warna: '#0E9BB5',
        ringkas: 'Bunyi dengung (ghunnah) keluar dari hidung. Untuk Nun dan Mim bertasydid, dan hukum tajwid yang berkaitan.',
        tempat: [
            { huruf: ['ن', 'م'], info: 'Pangkal hidung. Dengung ditahan selama 2 harakat bila bertasydid.' }
        ],
        tip: 'Pegang hidung perlahan-lahan semasa menyebut "nn..." atau "mm..." dan rasa getarannya.'
    }
];

// Istilah tajwid. Kunci = huruf dalam satu tempat disambung.
const ISTILAH = {
    'اوي': 'Al-Jauf (الجوف): huruf mad. Alif, Wau sukun selepas dammah, dan Ya sukun selepas kasrah.',
    'ءه': 'Aqsa al-Halq (أقصى الحلق): pangkal kerongkong. Huruf halqiyyah.',
    'عح': 'Wasat al-Halq (وسط الحلق): tengah kerongkong. Huruf halqiyyah.',
    'غخ': 'Adna al-Halq (أدنى الحلق): hujung kerongkong. Huruf halqiyyah.',
    'ق': 'Aqsa al-Lisan (أقصى اللسان) bersama lelangit lembut. Huruf lahawiyyah.',
    'ك': 'Aqsa al-Lisan, sedikit ke hadapan daripada Qaf. Huruf lahawiyyah.',
    'جشي': 'Wasat al-Lisan (وسط اللسان) bersama lelangit keras. Huruf syajariyyah.',
    'ض': 'Hafah al-Lisan (حافة اللسان): tepi lidah dengan geraham atas.',
    'ل': 'Hafah al-Lisan: tepi hujung lidah dengan gusi gigi atas. Huruf zalqiyyah.',
    'ن': 'Tharaf al-Lisan (طرف اللسان): hujung lidah dengan gusi gigi atas. Huruf zalqiyyah.',
    'ر': 'Tharaf al-Lisan, sedikit ke belakang daripada Nun. Huruf zalqiyyah.',
    'طدت': 'Huruf nit\'iyyah (نطعية): hujung lidah dengan pangkal gigi kacip atas.',
    'صسز': 'Huruf asaliyyah (أسلية): hujung lidah dengan hujung gigi kacip bawah.',
    'ظذث': 'Huruf litsawiyyah (لثوية): hujung lidah dengan hujung gigi kacip atas.',
    'ف': 'Huruf syafawiyyah (شفوية): bahagian dalam bibir bawah dengan hujung gigi kacip atas.',
    'وبم': 'Huruf syafawiyyah: dua bibir. Wau dibulatkan, Ba dan Mim dirapatkan.',
    'نم': 'Al-Khaisyum (الخيشوم): ghunnah, dengung 2 harakat pada Nun dan Mim bertasydid.'
};

// Nama pendek setiap tempat (untuk soalan game)
const TEMPAT_PENDEK = {
    'ءه': 'Pangkal kerongkong',
    'عح': 'Tengah kerongkong',
    'غخ': 'Hujung kerongkong',
    'ق': 'Pangkal lidah (paling belakang)',
    'ك': 'Pangkal lidah (agak ke depan)',
    'جشي': 'Tengah lidah',
    'ض': 'Tepi lidah + geraham atas',
    'ل': 'Tepi hujung lidah + gusi atas',
    'ن': 'Hujung lidah + gusi atas (Nun)',
    'ر': 'Hujung lidah, lebih ke belakang (Ra)',
    'طدت': 'Hujung lidah + pangkal gigi kacip atas',
    'صسز': 'Hujung lidah + gigi kacip bawah',
    'ظذث': 'Hujung lidah + hujung gigi kacip atas',
    'ف': 'Gigi atas + bibir bawah',
    'وبم': 'Dua bibir'
};

// Huruf untuk soalan. Huruf yang ada di lebih dari satu makhraj (ي dan و) dikecualikan.
const HURUF_KUIZ = (() => {
    const senarai = [];
    MAKHRAJ.forEach(m => {
        if (m.id === 'khaisyum') return;
        m.tempat.forEach(t => t.huruf.forEach(h => {
            if (h === 'ي' || h === 'و') return;
            senarai.push({ huruf: h, makhraj: m.id });
        }));
    });
    return senarai;
})();

// ===== KUIZ MAKHRAJ (soalan mudah) =====
// Soalan tetap. Soalan lain dijana sendiri daripada MAKHRAJ dan HURUF_KUIZ (lihat app.js, bahagian KUIZ).
// Tambah atau ubah soalan di sini: tanya, betul, salah (3 pilihan), terang (penerangan selepas jawab).
const SOALAN_MUDAH = [
    {
        tanya: 'Apakah maksud makhraj?',
        betul: 'Tempat keluar bunyi huruf',
        salah: ['Nama huruf', 'Baris huruf', 'Bentuk huruf'],
        terang: 'Makhraj ialah tempat keluar bunyi sesuatu huruf.'
    },
    {
        tanya: 'Berapakah bilangan makhraj am?',
        betul: '5',
        salah: ['3', '4', '6'],
        terang: 'Ada 5 makhraj am: Al-Jauf, Al-Halq, Al-Lisan, Asy-Syafatain dan Al-Khaisyum.'
    },
    {
        tanya: 'Bunyi dengung (ghunnah) keluar dari mana?',
        mk: 'khaisyum',
        betul: 'Al-Khaisyum (Pangkal hidung)',
        salah: ['Al-Halq (Kerongkong)', 'Al-Lisan (Lidah)', 'Asy-Syafatain (Dua bibir)'],
        terang: 'Bunyi dengung keluar dari Al-Khaisyum, iaitu pangkal hidung.'
    },
    {
        tanya: 'Makhraj manakah yang paling banyak huruf?',
        mk: 'lisan',
        betul: 'Al-Lisan (Lidah)',
        salah: ['Al-Halq (Kerongkong)', 'Asy-Syafatain (Dua bibir)', 'Al-Jauf (Rongga mulut)'],
        terang: 'Al-Lisan (lidah) mempunyai paling banyak huruf, iaitu 18 huruf.'
    }
];