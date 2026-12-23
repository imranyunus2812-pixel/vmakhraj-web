// ===== DATA TAMBAHAN: takrif, sifat, huruf keliru, ayat, audio, kepala =====
// Teks diolah semula (parafrasa) daripada "Makhraj dan Sifat-sifat Huruf" (Mohd Nazri Ahmad, AnyFlip).
// PERLU disemak oleh ustaz sebelum digunakan secara rasmi.

// Nama fail audio bagi setiap huruf: letak fail dalam assets/audio/ (cth. assets/audio/ba.mp3)
// Jika fail tiada, laman guna suara pelayar sebagai ganti.
const FAIL_AUDIO = {
    'ا': 'alif', 'ء': 'hamzah', 'ب': 'ba', 'ت': 'ta', 'ث': 'tha', 'ج': 'jim',
    'ح': 'ha', 'خ': 'kho', 'د': 'dal', 'ذ': 'zal', 'ر': 'ra', 'ز': 'zai',
    'س': 'sin', 'ش': 'syin', 'ص': 'sad', 'ض': 'dhad', 'ط': 'to', 'ظ': 'zho',
    'ع': 'ain', 'غ': 'ghain', 'ف': 'fa', 'ق': 'qaf', 'ك': 'kaf', 'ل': 'lam',
    'م': 'mim', 'ن': 'nun', 'ه': 'ha2', 'و': 'wau', 'ي': 'ya'
};

// ----- Takrif makhraj -----
const TAKRIF = {
    kad: [
        { t: 'Maksud makhraj', p: 'Makhraj ialah tempat bunyi sesuatu huruf hijaiyah keluar. Setiap huruf mempunyai tempat keluarnya sendiri, dan tempat itulah yang membezakannya daripada huruf yang lain.' },
        { t: 'Makhraj <i>muhaqqaq</i>', p: 'Makhraj yang dapat dikenal pasti tempat keluarnya, seperti suara huruf yang keluar dari rongga mulut, kerongkong, lidah, bibir dan hidung. Semua 28 huruf hijaiyah adalah huruf yang mempunyai tempat keluar yang dapat ditentukan (<i>muhaqqaq</i>).' },
        { t: 'Makhraj <i>muqaddar</i>', p: 'Makhraj <i>muqaddar</i> ialah makhraj yang tidak dapat dipastikan dengan tepat tempat keluarnya, hanya dianggarkan. Contohnya tiga bunyi mad: alif [<bdi class="arab">ا</bdi>] selepas baris fathah, ya\' [<bdi class="arab">ي</bdi>] sukun selepas kasrah dan wau [<bdi class="arab">و</bdi>] sukun selepas dhommah.' }
    ],
    // Teks bahagian "Makhraj am dan makhraj khas" (HTML: setiap <p> ialah satu perenggan)
    amKhas: `<p>Berdasarkan kepada apa yang telah disepakati oleh para Qurra' (ulama tajwid) dan Lughawiyin (ulama Bahasa Arab) yang diterajui oleh Imam Al-Jazari (wafat 833H) dan Al-Khalil bin Ahmad (wafat 170H/791M), sebutan suara huruf-huruf al-Quran itu terbahagi kepada <b>5 anggota Makhraj Am</b> dan <b>17 Makhraj Khas</b>.</p>
      <p>5 anggota am itu ialah: Dua bibir (<bdi class="arab">الشفتان</bdi>), Lidah (<bdi class="arab">اللسان</bdi>), Kerongkong (<bdi class="arab">الحلق</bdi>), Rongga (<bdi class="arab">الجوف</bdi>) dan Pangkal hidung (<bdi class="arab">الخيشوم</bdi>).</p>
      <p>Makhraj-makhraj am ini adalah anggota tempat keluar huruf itu secara am dan ia mempunyai cara penyebutan setiap satu yang memperjelaskan tempat keluar bunyi huruf itu secara terperinci. Ini dinamakan sebagai makhraj khas.</p>
      <p>Pembahagian 5 makhraj am kepada 17 makhraj khas boleh dijelaskan seperti berikut:</p>`,
    jumlah: 'Jumlah keseluruhan ialah 30 bunyi huruf: 28 huruf hijaiyah bersama bunyi mad dan bunyi ghunnah.'
};

// ----- Sifat huruf -----
// Sumber: Sabariah binti Othman (2011). Masalah Penyebutan Huruf Al-Qur'an di Kalangan Saudara Baru:
// Satu Kajian Kes. Disertasi Sarjana Pengajian Bahasa Moden, Universiti Malaya. Bahagian 2.2 dan Jadual 2.1.
// Teks diringkaskan untuk murid berumur 10 hingga 13 tahun.
const SIFAT_INTRO = {
    maksud: 'Sifat huruf ialah ciri yang menerangkan cara sesuatu huruf disebut: sama ada bunyinya melantun, berdesis, tertahan dan sebagainya. Ia ialah salah satu cabang ilmu tajwid.',
    penting: 'Sifat huruf melengkapkan makhraj. Dengan mengenal sifat, kita dapat membezakan huruf yang sama makhrajnya, mengenal huruf yang kuat atau lemah, dan tahu huruf yang dibaca tebal atau nipis.',
    hampir: 'Sifat huruf membantu kita menyebut dengan tepat huruf yang hampir sama bunyinya:',
    pasangHampir: ['ت · ط', 'ض · د', 'ص · س', 'ز · ظ', 'ح · ه', 'ء · ع', 'ك · ق'],
    jumlah: 'Ada 19 sifat utama: 10 sifat yang berlawanan (5 pasangan) dan 9 sifat yang tidak berlawanan.'
};

// Sifat berlawanan (berpasangan). huruf: senarai huruf yang mempunyai sifat itu.
const SIFAT_PASANGAN = [
    {
        id: 'majhur', tajuk: 'Majhur dan Mahmus', ringkas: 'Adakah pita suara di kerongkong bergetar ketika huruf disebut?',
        item: [
            { nama: 'Majhur', arab: 'مَجْهُور', makna: 'Bergetar, nyaring', teks: 'Pita suara di kerongkong bergetar semasa huruf disebut. Udara yang digunakan kuat dan nafas tersekat.', warna: '#0E9BB5', huruf: 'بجدذرزضطظعغقلمنوي' },
            { nama: 'Mahmus', arab: 'مَهْمُوس', makna: 'Tidak bergetar, senyap', teks: 'Pita suara tidak bergetar semasa huruf disebut. Tekanan udara lemah dan nafas tidak tersekat.', warna: '#DB2777', huruf: 'سكتفحثهشخص' }
        ],
        ingat: 'سَكَتَ فَحَثَّهُ شَخْصٌ', nota: 'Kata ini mengumpulkan 10 huruf mahmus. Hamzah (ء) mempunyai sifat neutral, lihat sifat tidak berlawanan.'
    },
    {
        id: 'letupan', tajuk: 'Letupan dan Geseran', ringkas: 'Adakah udara dilepaskan sekali gus, atau bergesel keluar perlahan-lahan?',
        item: [
            { nama: 'Letupan', arab: 'شَدِيد', makna: 'Syadid, tertahan', teks: 'Dua bahagian mulut bertemu rapat, kemudian udara dilepaskan dengan kuat seperti dentuman. Suara tersekat semasa sebutan.', warna: '#E11D48', huruf: 'ءجدقطبكت' },
            { nama: 'Geseran', arab: 'رِخْو', makna: 'Rikhw, mengalir', teks: 'Dua bahagian mulut bertemu tidak rapat. Udara melalui celah di antaranya dan bergesel sehingga terhasil bunyi desiran.', warna: '#10A672', huruf: 'هحغخشضزسصظذثف' }
        ],
        ingat: 'أَجِدُ قَطٍ بَكَتْ', nota: 'Kata ini mengumpulkan 8 huruf letupan. 7 huruf lagi (ع و ي ر ن ل م) mempunyai sifat geluncur.'
    },
    {
        id: 'menaik', tajuk: 'Menaik dan Menurun', ringkas: 'Adakah belakang lidah terangkat (bunyi tebal) atau mendatar (bunyi nipis)?',
        item: [
            { nama: 'Menaik', arab: 'اِسْتِعْلَاء', makna: "Isti'la', tebal", teks: 'Bahagian belakang lidah terangkat ke arah lelangit, manakala bahagian hadapannya mendatar.', warna: '#7C5CE0', huruf: 'خصضغطقظ' },
            { nama: 'Menurun', arab: 'اِسْتِفَال', makna: 'Istifal, nipis', teks: 'Bahagian tengah dan pangkal lidah duduk mendatar di dasar mulut semasa huruf disebut.', warna: '#0E9BB5', huruf: null }
        ],
        ingat: 'خُصَّ ضَغْطٍ قِظْ', nota: 'Kata ini mengumpulkan 7 huruf menaik. Huruf selain itu bersifat menurun.'
    },
    {
        id: 'itbaq', tajuk: 'Itbaq dan Infitah', ringkas: 'Adakah lidah melengkung ke lelangit, atau terbuka?',
        item: [
            { nama: 'Itbaq', arab: 'إِطْبَاق', makna: 'Melengkung, menghimpit', teks: 'Belakang lidah terangkat ke lelangit, tengah lidah menurun dan hadapan lidah naik ke arah gusi. Khusus untuk 4 huruf sahaja.', warna: '#DB2777', huruf: 'صضطظ' },
            { nama: 'Infitah', arab: 'اِنْفِتَاح', makna: 'Terbuka', teks: 'Lidah tidak melengkung seperti ketika menyebut huruf itbaq. Semua huruf selain huruf itbaq.', warna: '#D98E04', huruf: null }
        ],
        ingat: null, nota: 'Hanya 4 huruf itbaq. Semua huruf lain bersifat infitah.'
    },
    {
        id: 'dhalaqah', tajuk: 'Dhalaqah dan Ismat', ringkas: 'Adakah huruf itu ringan atau berat untuk disebut?',
        item: [
            { nama: 'Dhalaqah', arab: 'ذَلَاقَة', makna: 'Ringan, lancar', teks: 'Huruf yang paling ringan dan mudah disebut.', warna: '#10A672', huruf: 'فبمرنل' },
            { nama: 'Ismat', arab: 'إِصْمَات', makna: 'Berat', teks: 'Huruf yang berat disebut. Perkataan Arab tidak dibina dengan huruf ismat sahaja; ia diselangi huruf dhalaqah yang ringan.', warna: '#7C5CE0', huruf: null }
        ],
        ingat: 'مُرْ بِنَفْلٍ', nota: 'Kata ini mengumpulkan 6 huruf dhalaqah. Huruf selain itu bersifat ismat.'
    }
];

// Sifat tidak berlawanan
const SIFAT_TUNGGAL = [
    { nama: 'Neutral', arab: 'مُحَايِد', makna: 'Muhayid', teks: 'Khusus untuk hamzah. Dua pita suara bertemu rapat dan menyekat udara, kemudian melepaskannya dengan kuat seperti letupan.', huruf: 'ء' },
    { nama: 'Geluncur', arab: 'مُتَوَسِّط', makna: 'Mutawassit', teks: 'Udara dilepaskan perlahan tanpa bunyi desiran, atau keluar semula beberapa kali (ر), atau keluar di kawasan lain (ل م ن).', huruf: 'عويرنلم' },
    { nama: 'Lantunan', arab: 'قَلْقَلَة', makna: 'Qalqalah', teks: 'Apabila huruf ini bersukun (baris mati), bunyinya melantun seperti ada baris yang ringan selepasnya.', huruf: 'قطبجد', ingat: 'قُطْبُ جَدٍّ' },
    { nama: 'Desis', arab: 'صَفِير', makna: 'Safir', teks: 'Udara keluar dengan laju melalui laluan yang sempit, sehingga berbunyi seperti siulan burung.', huruf: 'شزسص' },
    { nama: 'Sengauan', arab: 'غُنَّة', makna: 'Ghunnah', teks: 'Udara keluar melalui rongga hidung semasa huruf disebut, iaitu bunyi dengung.', huruf: 'نم' },
    { nama: 'Afrikat', arab: 'تَعْطِيش', makna: "Ta'tisy", teks: 'Cantuman letupan dan geseran: sebutan bermula dengan letupan dan berakhir dengan geseran.', huruf: 'ج' },
    { nama: 'Berhamburan', arab: 'تَفَشِّي', makna: 'Tafasysyi', teks: 'Lidah melebar dan terangkat ke arah lelangit, lalu udara terpancar luas dan berbunyi desis.', huruf: 'ش' },
    { nama: 'Berulang', arab: 'تِكْرَار', makna: 'Takrir', teks: 'Hujung lidah bergetar dan memukul gusi berulang kali semasa huruf disebut.', huruf: 'ر' },
    { nama: 'Melencung', arab: 'اِنْحِرَاف', makna: 'Inhiraf', teks: 'Udara terhalang di permukaan lidah, lalu keluar melencung melalui tepi lidah.', huruf: 'ل' }
];

// ----- Huruf keliru -----
// video    : fail sendiri (cth. 'assets/video/keliru-1.mp4') ATAU pautan YouTube (cth. 'https://youtu.be/XXXXXXXXXXX').
//            Kosongkan ('') jika belum ada video.
// autoplay : true = video dimainkan sendiri apabila halaman Perbandingan dibuka (tanpa bunyi, ikut peraturan pelayar;
//            pengguna boleh hidupkan bunyi pada pemain). false = pengguna tekan butang main.
// loop     : true = video diulang tanpa henti (pilihan).
// poster   : gambar sebelum video dimainkan (pilihan), cth. 'assets/video/keliru-1.jpg'.
const KELIRU = [
    {
        tajuk: 'ث · س · ص', video: 'assets/video/keliru-1.mp4',
        beza: 'ث dan س sama-sama nipis, tetapi hujung lidah untuk ث menyentuh gigi atas, manakala س dan ص hujung lidahnya berada di belakang gigi bawah. ص berbeza daripada س kerana pangkal lidah terangkat sehingga bunyinya tebal.',
        item: [
            { h: 'ث', mk: 'lisan', tempat: 'Hujung lidah dikeluarkan sedikit lalu bertemu hujung gigi kacip atas.', sifat: ['Hams', 'Rakhawah', 'Istifal', 'Infitah', 'Ismat'] },
            { h: 'س', mk: 'lisan', tempat: 'Lidah didatarkan dan hujung lidah diletakkan di belakang gigi kacip bawah.', sifat: ['Hams', 'Rakhawah', 'Istifal', 'Infitah', 'Ismat', 'Sofir'] },
            { h: 'ص', mk: 'lisan', tempat: 'Sama seperti س, tetapi pangkal lidah turut ditekan ke lelangit untuk menghasilkan bunyi tebal.', sifat: ['Hams', 'Rakhawah', "Isti'la'", 'Itbaq', 'Ismat', 'Sofir'] }
        ]
    },
    {
        tajuk: 'ح · ه', video: 'assets/video/keliru-2.mp4',
        beza: 'Kedua-duanya keluar dari kerongkong dengan nafas yang terlepas. ح keluar dari tengah kerongkong dan suaranya ditekan di situ, manakala ه keluar dari pangkal kerongkong yang lebih dalam.',
        item: [
            { h: 'ح', mk: 'halq', tempat: 'Suara ditekan ke tengah kerongkong, iaitu dinding kerongkong yang menyempitkan laluan suara.', sifat: ['Hams', 'Rakhawah', 'Istifal', 'Infitah', 'Ismat'] },
            { h: 'ه', mk: 'halq', tempat: 'Suara ditekan ke pangkal kerongkong, di kawasan pita suara.', sifat: ['Hams', 'Rakhawah', 'Istifal', 'Infitah', 'Ismat', "Khafa'"] }
        ]
    },
    {
        tajuk: 'ع · ء', video: 'assets/video/keliru-3.mp4',
        beza: 'Kedua-duanya keluar dari kerongkong. ع keluar dari tengah kerongkong dan suaranya sederhana (tawassut), manakala ء keluar dari pangkal kerongkong dan suaranya tertahan seketika (syiddah).',
        item: [
            { h: 'ع', mk: 'halq', tempat: 'Suara ditekan ke tengah kerongkong, tempat dinding kerongkong menyempitkan laluan suara.', sifat: ['Jahr', 'Tawassut', 'Istifal', 'Infitah', 'Ismat'] },
            { h: 'ء', mk: 'halq', tempat: 'Suara ditekan ke pangkal kerongkong, di kawasan pita suara.', sifat: ['Jahr', 'Syiddah', 'Istifal', 'Infitah', 'Ismat'] }
        ]
    },
    {
        tajuk: 'ذ · ظ · ز', video: 'assets/video/keliru-4.mp4',
        beza: 'ذ dan ظ keluar apabila hujung lidah bertemu hujung gigi kacip atas, dan ظ tebal kerana pangkal lidah terangkat. ز keluar dari hujung lidah di belakang gigi bawah dan mempunyai bunyi desiran (sofir).',
        item: [
            { h: 'ذ', mk: 'lisan', tempat: 'Hujung lidah dikeluarkan sedikit lalu bertemu hujung gigi kacip atas.', sifat: ['Jahr', 'Rakhawah', 'Istifal', 'Infitah', 'Ismat'] },
            { h: 'ظ', mk: 'lisan', tempat: 'Sama seperti ذ, tetapi pangkal lidah turut ditekan ke lelangit untuk bunyi tebal.', sifat: ['Jahr', 'Rakhawah', "Isti'la'", 'Itbaq', 'Ismat'] },
            { h: 'ز', mk: 'lisan', tempat: 'Lidah didatarkan dan hujung lidah diletakkan di belakang gigi kacip bawah.', sifat: ['Jahr', 'Rakhawah', 'Istifal', 'Infitah', 'Ismat', 'Sofir'] }
        ]
    },
    {
        tajuk: 'ت · ط', video: 'assets/video/keliru-5.mp4',
        beza: 'Kedua-duanya keluar apabila hujung lidah ditekan ke pangkal gigi kacip atas. ت nipis, manakala ط tebal kerana lidah turut ditekan ke lelangit. ط juga mempunyai sifat jahr dan qalqalah.',
        item: [
            { h: 'ت', mk: 'lisan', tempat: 'Hujung lidah ditekan ke pangkal gigi kacip atas.', sifat: ['Syiddah', 'Hams', 'Istifal', 'Infitah', 'Ismat'] },
            { h: 'ط', mk: 'lisan', tempat: 'Sama seperti ت, tetapi lidah turut ditekan ke lelangit untuk bunyi tebal.', sifat: ['Jahr', 'Syiddah', "Isti'la'", 'Itbaq', 'Ismat', 'Qalqalah'] }
        ]
    },
    {
        tajuk: 'ق · ك', video: 'assets/video/keliru-6.mp4',
        beza: 'Kedua-duanya keluar dari pangkal lidah yang menekan lelangit lembut. ق keluar lebih dalam, hampir dengan anak tekak, dan bunyinya tebal. ك sedikit lebih ke hadapan dan bunyinya nipis.',
        item: [
            { h: 'ق', mk: 'lisan', tempat: 'Pangkal lidah diangkat dan ditekan ke lelangit lembut, hampir dengan anak tekak.', sifat: ['Jahr', 'Syiddah', "Isti'la'", 'Infitah', 'Ismat', 'Qalqalah'] },
            { h: 'ك', mk: 'lisan', tempat: 'Pangkal lidah ditekan ke lelangit lembut, sedikit lebih ke hadapan daripada ق.', sifat: ['Syiddah', 'Hams', 'Istifal', 'Infitah', 'Ismat'] }
        ]
    },
    {
        tajuk: 'ض · ظ', video: 'assets/video/keliru-7.mp4', autoplay: true, loop: false,
        beza: 'ض keluar dari tepi lidah yang ditekan ke gigi geraham atas, manakala ظ keluar dari hujung lidah yang bertemu gigi kacip atas. Kedua-duanya tebal.',
        item: [
            { h: 'ض', mk: 'lisan', tempat: 'Tepi lidah, di sebelah kiri atau kanan, ditekan ke gigi geraham atas.', sifat: ['Jahr', "Isti'la'", 'Itbaq', 'Rakhawah', 'Ismat', 'Istitolah'] },
            { h: 'ظ', mk: 'lisan', tempat: 'Hujung lidah bertemu hujung gigi kacip atas, dengan pangkal lidah terangkat.', sifat: ['Jahr', 'Rakhawah', "Isti'la'", 'Itbaq', 'Ismat'] }
        ]
    }
];

// ----- Huruf dalam ayat (untuk Kuiz). Huruf berwarna = "mid". Harakat mesti sekali dengan huruf. -----
const AYAT = [
    { rujuk: 'Al-Fatihah, ayat 1', sebelum: '', mid: 'بِ', selepas: 'سْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ', mk: 'syafatain', huruf: 'ب' },
    { rujuk: 'Al-Fatihah, ayat 2', sebelum: 'ٱلْ', mid: 'حَ', selepas: 'مْدُ لِلَّهِ رَبِّ ٱلْعَٰلَمِينَ', mk: 'halq', huruf: 'ح' },
    { rujuk: 'Al-Fatihah, ayat 3', sebelum: 'ٱلرَّ', mid: 'حْ', selepas: 'مَٰنِ ٱلرَّحِيمِ', mk: 'halq', huruf: 'ح' },
    { rujuk: 'Al-Fatihah, ayat 4', sebelum: 'مَٰلِ', mid: 'كِ', selepas: ' يَوْمِ ٱلدِّينِ', mk: 'lisan', huruf: 'ك' },
    { rujuk: 'Al-Fatihah, ayat 5', sebelum: 'إِيَّاكَ نَ', mid: 'عْ', selepas: 'بُدُ وَإِيَّاكَ نَسْتَعِينُ', mk: 'halq', huruf: 'ع' },
    { rujuk: 'Al-Fatihah, ayat 6', sebelum: 'ٱ', mid: 'هْ', selepas: 'دِنَا ٱلصِّرَٰطَ ٱلْمُسْتَقِيمَ', mk: 'halq', huruf: 'ه' },
    { rujuk: 'Al-Fatihah, ayat 7', sebelum: 'صِرَٰطَ ٱلَّذِينَ أَنْعَ', mid: 'مْ', selepas: 'تَ عَلَيْهِمْ', mk: 'syafatain', huruf: 'م' },
    { rujuk: 'Al-Fatihah, ayat 7', sebelum: '', mid: 'غَ', selepas: 'يْرِ ٱلْمَغْضُوبِ عَلَيْهِمْ', mk: 'halq', huruf: 'غ' }
];

// ----- Kedudukan kawasan pada kepala (peratus daripada lebar/tinggi gambar) -----
// Kepala dilukis menghadap ke kiri (lihat KEPALA_SVG). Jika kamu letak gambar sebenar di assets/kepala.png,
// laraskan nombor ini supaya bulatan berada di tempat yang betul.
const ZON_KEPALA = {
    khaisyum: { x: 36, y: 36, no: 1 },   // rongga hidung
    syafatain: { x: 21, y: 54, no: 2 },   // bibir
    lisan: { x: 41, y: 59, no: 3 },   // lidah
    jauf: { x: 56, y: 50, no: 4 },   // rongga mulut
    halq: { x: 69, y: 75, no: 5 }    // kerongkong
};
// Lakaran keratan sisi kepala (viewBox 0 0 200 240). Setiap bahagian ada data-mk supaya boleh diserlahkan.
const KEPALA_SVG = `
  <path class="kp-kulit" d="M122 14C164 12 190 46 190 92C190 124 178 146 166 160L168 238H100L98 204C84 202 70 196 62 186C56 180 54 172 58 166L52 160C46 154 48 148 54 144L46 138C40 132 42 126 48 122L46 114C42 110 44 104 50 102L34 94C28 90 32 84 38 82L48 74C48 40 80 16 122 14Z"/>
  <path class="kp-bahagian" data-mk="khaisyum" d="M50 84C66 76 104 76 132 84C134 90 132 96 128 98C104 96 72 96 54 96C48 94 46 88 50 84Z"/>
  <path class="kp-lelangit" d="M52 108C76 102 112 102 134 108C142 112 146 120 146 128"/>
  <path class="kp-bahagian" data-mk="jauf" d="M60 112C84 106 116 106 136 114C144 120 146 130 144 140C130 126 104 120 76 124C68 120 62 118 60 112Z"/>
  <path class="kp-bahagian" data-mk="lisan" d="M60 140C70 128 98 122 122 128C134 132 140 142 138 156C130 166 108 170 90 166C74 162 62 152 60 140Z"/>
  <path class="kp-bahagian" data-mk="halq" d="M142 120C152 126 156 140 152 160L148 238H124L130 168C134 156 136 140 134 130C136 124 138 120 142 120Z"/>
  <path class="kp-bahagian" data-mk="syafatain" d="M46 116C52 114 58 116 58 122C58 128 54 132 48 132C42 130 42 120 46 116ZM50 140C56 138 62 140 62 146C62 152 56 156 50 154C44 152 44 142 50 140Z"/>
  <path class="kp-gigi" d="M54 110v8M60 110v8M56 142v-6M62 142v-6"/>
  <circle class="kp-mata" cx="76" cy="62" r="3.5"/>
  <path class="kp-telinga" d="M150 86C160 84 166 94 164 106C162 116 154 120 148 116"/>`;

// ===== TENTANG KAMI =====
// Ubah teks di sini. Untuk gambar ahli, letak fail dalam folder assets/pasukan/ (contoh: afwan.jpg).
// Jika gambar tiada, huruf awal nama akan dipaparkan.
const TENTANG = {
    ringkas: 'V-Makhraj ialah website pembelajaran makhraj huruf secara interaktif untuk semua peringkat umur. Ia dibangunkan sebagai Projek Tahun Akhir (FYP) oleh pelajar Universiti Sains Islam Malaysia (USIM).',
    kad: [
        { ikon: 'flag', tajuk: 'Matlamat', teks: 'Membantu semua peringkat umur menyebut huruf hijaiyah dengan betul dengan memahami tempat keluarnya setiap huruf.' },
        { ikon: 'cube', tajuk: 'Pendekatan', teks: 'Menggabungkan model 3D, audio sebutan, video perbandingan dan aktiviti permainan dalam satu website.' },
        { ikon: 'heart', tajuk: 'Harapan', teks: 'Menjadi bahan bantu belajar di rumah, di sekolah, di kelas Al-Quran dan di pusat tuisyen.' }
    ],
    penutup: 'Terima kasih kerana belajar bersama V-Makhraj. Semoga bermanfaat!'
};
// kumpulan: 'pembangun' atau 'penyelia'. tugas: boleh dikosongkan ('').
const PASUKAN = [
    { kumpulan: 'pembangun', nama: 'Muhammad Imran Bin Mohamad Yunus', peranan: 'Pembangun', tugas: '', gambar: 'assets/pasukan/imran.jpg', warna: '#10A672' },
    { kumpulan: 'pembangun', nama: 'Muhammad Arif Iskandar Bin Rosli', peranan: 'Pembangun', tugas: '', gambar: 'assets/pasukan/arif.jpg', warna: '#0E9BB5' },
    { kumpulan: 'pembangun', nama: 'Ahmad Afwan Bin Wan Muhayudin', peranan: 'Pembangun', tugas: '', gambar: 'assets/pasukan/afwan.jpg', warna: '#7C5CE0' },
    { kumpulan: 'penyelia', nama: 'Nurul Fathihin Binti Mohd Noor Shah', peranan: 'Penyelia', tugas: '', gambar: 'assets/pasukan/nurul-fathihin.jpg', warna: '#DB2777' },
    { kumpulan: 'penyelia', nama: 'Zamrie Ibrahim@Musa', peranan: 'Penyelia', tugas: '', gambar: 'assets/pasukan/zamrie.jpg', warna: '#D98E04' }
];

// ===== MAKLUM BALAS (halaman Tentang Kami) =====
// Tampal "Web app URL" daripada skrip MaklumBalasVMakhraj.gs (Google Apps Script) di sini.
// Jika kosong, borang dipaparkan tetapi komen tidak boleh dihantar.
const MAKLUM_BALAS_URL = 'https://script.google.com/macros/s/AKfycbxTZT_QMt7aZOj5r-D5S42nFXuOt3d_ANWM4qanPlEjzgbwRdJQHZlHbFJG9anXGA5m/exec';