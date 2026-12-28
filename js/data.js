/* ============================================================
   ARKIB 00:04 — DATA
   Kandungan: misi, permainan, bahan bacaan Arkib dan Panduan.
   ============================================================ */
window.ARKIB = (function () {

  // Tajuk rasmi misi (ikut Master Prompt)
  const MISI = [
    { n:1, tajuk:'Helaian Pertama',     ringkas:'Sebuah helaian lama ditemui di dalam arkib, tetapi maklumatnya belum lengkap. Baca dengan teliti dan cari bahagian yang hilang.', tema:'Perpustakaan klasik, tingkap besar & cahaya keemasan' },
    { n:2, tajuk:'Surat Tanpa Nama',    ringkas:'Sepucuk surat bercop mohor merah tiba tanpa nama pengirim. Siapa penulisnya, dan apa yang cuba disampaikan?', tema:'Bilik surat rahsia, sampul & cop mohor' },
    { n:3, tajuk:'Jejak di Balik Rak',  ringkas:'Kesan tapak kaki berdebu menuju ke rak paling belakang. Ikut jejak itu dan baca petunjuk yang ditinggalkan.', tema:'Lorong rak tinggi & jam antik' },
    { n:4, tajuk:'Arkib Terlarang',     ringkas:'Pintu besi bilik terlarang terbuka sedikit. Di dalamnya tersimpan rekod yang tidak pernah dibaca sesiapa.', tema:'Pintu besi, simbol misteri & cahaya merah' },
    { n:5, tajuk:'Kod Rahsia',          ringkas:'Di bawah cahaya bulan, huruf-huruf pada manuskrip membentuk satu kod. Fahami ayatnya untuk memecahkan kod.', tema:'Perpustakaan malam & cahaya bulan' },
    { n:6, tajuk:'Kod Misteri',         ringkas:'Peti besi di ruang bawah tanah dikunci dengan kod misteri. Setiap dokumen menyimpan satu digit jawapannya.', tema:'Ruang arkib bawah tanah, peti besi & peta' },
    { n:7, tajuk:'Misteri Terakhir',    ringkas:'Semua petunjuk membawa ke dewan arkib utama. Inilah masanya menyingkap kebenaran di sebalik Arkib 00:04.', tema:'Dewan arkib utama — kemuncak pengembaraan' }
  ];

  // Permainan (laluan relatif dalam folder projek)
  const GAMES = {
    rentas:     { nama:'Rentas Pustaka',   label:'Game 1', fail:'games/rentas-pustaka.html', ada:true,
                  arahan:['Berlari di perpustakaan dan tukar lorong dengan anak panah kiri/kanan, lompat dengan anak panah atas dan menunduk dengan anak panah bawah (atau leret pada skrin sentuh).','Berhenti di papan jawapan, baca soalan dan pilihan A–D, kemudian pilih lorong dan tekan JAWAB.','Jawab 10 soalan dan jaga nyawa anda hingga ke garisan penamat.'] },
    eksplorasi: { nama:'Eksplorasi Arkib', label:'Game 2', fail:'games/eksplorasi-arkib.html', ada:true,
                  arahan:['Terokai arkib 3D dengan papan kekunci (W A S D / anak panah) atau kawalan sentuh.','Cari nota arkib, baca dan jawab soalannya untuk mendapat kunci tembaga.','Kumpul 5 kunci sebelum minyak tanglung habis, kemudian tangkap Pencuri Misteri Arkib.'] }
  };

  // Bilangan koleksi bagi setiap kategori (seperti reka bentuk asal)
  const BILANGAN = { dokumen:128, gambar:64, artifak:37, surat:89, peta:42, akhbar:56, rekod:73 };

  // ---------- KANDUNGAN ARKIB (bahan bacaan + soalan kefahaman) ----------
  const ARKIB_KAT = {
    dokumen:{ nama:'Dokumen', ikon:'📜', desc:'Helaian rasmi dan catatan lama perpustakaan.', items:[
      { t:'Catatan Penjaga Arkib, 1932', m:'Rujukan: DOK/01 · Tulisan tangan Pak Darus',
        p:'Malam itu jam besar berhenti tepat pada pukul 00:04. Saya menyalakan pelita dan menyemak rak manuskrip diraja satu demi satu. Rak ketiga kosong. Debu di lantai masih baharu, menandakan seseorang baru sahaja melalui lorong itu. Saya tidak menjerit. Saya mencatat semuanya, kerana kebenaran hanya dapat ditemui oleh orang yang sabar membaca.',
        q:'Mengapakah Pak Darus yakin seseorang baru melalui lorong itu?', o:['Jam besar berhenti','Debu di lantai masih baharu','Pelita dinyalakan'], a:1 },
      { t:'Senarai Manuskrip Hilang', m:'Rujukan: DOK/07 · Salinan pejabat',
        p:'Tiga manuskrip dilaporkan hilang: Hikayat Pelita Senja, Syair Rak Ketiga dan Kitab Kunci Tembaga. Ketiga-tiganya disimpan dalam peti yang sama. Anehnya, peti itu tidak dipecahkan. Kuncinya dibuka dengan cermat, seolah-olah pencuri tahu tempat kunci disimpan.',
        q:'Apakah yang menunjukkan pencuri mengenali arkib itu?', o:['Peti dibuka tanpa dipecahkan','Tiga manuskrip hilang','Peti disimpan di rak ketiga'], a:0 } ]},
    gambar:{ nama:'Gambar', ikon:'🖼️', desc:'Foto lama bangunan dan peristiwa di arkib.', items:[
      { t:'Foto Bangunan Arkib Diraja', m:'Rujukan: GMB/12 · Sekitar 1930-an',
        p:'Foto hitam putih ini menunjukkan bangunan arkib dengan tiga kubah dan tingkap tinggi. Di belakang foto tertulis dengan pensel: “Tingkap ketiga dari kiri tidak pernah ditutup.” Petugas baharu sering menyangka tulisan itu gurauan, tetapi tingkap itulah satu-satunya jalan masuk dari taman belakang.',
        q:'Apakah maksud tulisan di belakang foto?', o:['Bangunan mempunyai tiga kubah','Tingkap itu boleh menjadi jalan masuk','Foto diambil pada waktu malam'], a:1 },
      { t:'Potret Kakitangan', m:'Rujukan: GMB/31',
        p:'Seramai tujuh kakitangan bergambar di hadapan pintu utama. Seorang daripada mereka memalingkan wajah dari kamera. Nama di bawah foto telah dikoyak, hanya tinggal huruf “A” pada hujungnya.',
        q:'Apakah petunjuk yang tinggal tentang kakitangan misteri itu?', o:['Wajahnya jelas','Namanya berakhir dengan huruf A','Dia berdiri di tengah'], a:1 } ]},
    artifak:{ nama:'Artifak', ikon:'⏱️', desc:'Objek bersejarah yang ditemui di dalam arkib.', items:[
      { t:'Jam Poket Tembaga', m:'Rujukan: ART/04',
        p:'Jam poket ini ditemui di bawah rak ketiga. Jarumnya terhenti pada 00:04, sama seperti jam besar di dewan. Di dalam penutupnya terukir kata-kata: “Masa berhenti bagi yang tidak membaca.” Jam ini dipercayai milik penjaga arkib yang pertama.',
        q:'Apakah persamaan jam poket dengan jam besar di dewan?', o:['Dibuat daripada tembaga','Kedua-duanya berhenti pada 00:04','Kedua-duanya milik penjaga'], a:1 },
      { t:'Kunci Tembaga Bernombor', m:'Rujukan: ART/09',
        p:'Lima kunci tembaga kecil disimpan dalam kotak baldu. Setiap kunci mempunyai nombor 1 hingga 5. Hanya apabila kelima-lima kunci dikumpul, pintu bilik bacaan larangan dapat dibuka.',
        q:'Berapakah bilangan kunci yang diperlukan untuk membuka pintu itu?', o:['Tiga','Empat','Lima'], a:2 } ]},
    surat:{ nama:'Surat', ikon:'✉️', desc:'Surat peribadi dan surat tanpa nama.', items:[
      { t:'Surat Bercop Mohor Merah', m:'Rujukan: SRT/02 · Tanpa nama pengirim',
        p:'“Kepada sesiapa yang membaca surat ini, jangan percaya pada apa yang kamu lihat, percayalah pada apa yang kamu baca. Setiap jawapan tersimpan di dalam ayat, bukan di sebalik pintu.” Cop mohor merah pada surat ini sama dengan cop pada peti manuskrip yang hilang.',
        q:'Apakah pesanan utama penulis surat?', o:['Membuka semua pintu','Mempercayai apa yang dibaca','Mencari cop mohor'], a:1 },
      { t:'Surat Balasan Pak Darus', m:'Rujukan: SRT/05',
        p:'Pak Darus membalas surat itu dan meletakkannya di atas meja bacaan. Dia menulis bahawa dia akan menunggu di dewan utama tepat tengah malam. Keesokan harinya, surat balasan itu hilang, tetapi kerusi di dewan utama telah dialihkan.',
        q:'Apakah yang berlaku kepada surat balasan Pak Darus?', o:['Dibakar','Hilang dari meja bacaan','Dihantar melalui pos'], a:1 } ]},
    peta:{ nama:'Peta', ikon:'🗺️', desc:'Pelan lantai dan peta lama kawasan arkib.', items:[
      { t:'Pelan Lantai Bawah Tanah', m:'Rujukan: PTA/01',
        p:'Pelan ini menunjukkan tiga lorong di bawah tanah. Lorong tengah ditanda dengan pangkah merah dan perkataan “BANJIR 1926”. Namun, catatan kecil di tepi peta menyatakan bahawa lorong itu telah dikeringkan dan digunakan semula sebagai stor rahsia.',
        q:'Apakah fungsi sebenar lorong tengah sekarang?', o:['Masih dibanjiri air','Stor rahsia','Laluan keluar kecemasan'], a:1 },
      { t:'Peta Taman Belakang', m:'Rujukan: PTA/06',
        p:'Laluan batu dari pintu pagar belakang terus menuju ke tingkap ketiga bangunan arkib. Laluan itu tidak dilukis pada peta rasmi, hanya pada salinan tangan ini.',
        q:'Ke manakah laluan batu itu menuju?', o:['Pintu utama','Tingkap ketiga','Menara jam'], a:1 } ]},
    akhbar:{ nama:'Akhbar', ikon:'📰', desc:'Keratan akhbar tentang peristiwa di arkib.', items:[
      { t:'Berita Semasa: Manuskrip Diraja Lesap', m:'Rujukan: AKB/14',
        p:'Pihak arkib mengesahkan kehilangan tiga manuskrip bernilai. Penjaga arkib, Pak Darus, berkata tiada tanda pecah masuk ditemui. Orang ramai yang mempunyai maklumat diminta tampil membantu. Arkib akan ditutup sementara selama tujuh hari.',
        q:'Berapa lamakah arkib ditutup sementara?', o:['Tiga hari','Lima hari','Tujuh hari'], a:2 },
      { t:'Ruangan Pembaca', m:'Rujukan: AKB/22',
        p:'Seorang pembaca menulis bahawa dia ternampak cahaya tanglung bergerak di dalam arkib pada waktu tengah malam, walaupun bangunan itu sepatutnya kosong. Dia menyangka itu hanya bayangan bulan.',
        q:'Apakah yang dilihat oleh pembaca itu?', o:['Cahaya tanglung bergerak','Pintu terbuka','Seseorang berlari'], a:0 } ]},
    rekod:{ nama:'Rekod', ikon:'📖', desc:'Buku rekod pinjaman dan kehadiran.', items:[
      { t:'Buku Rekod Pinjaman', m:'Rujukan: RKD/03',
        p:'Pada halaman terakhir buku rekod, nama peminjam terakhir ditulis dengan dakwat merah: “A. Rahman — Kitab Kunci Tembaga — dipulangkan: belum.” Tarikh pinjaman sama dengan malam jam besar berhenti.',
        q:'Apakah status Kitab Kunci Tembaga dalam rekod?', o:['Sudah dipulangkan','Belum dipulangkan','Hilang semasa banjir'], a:1 },
      { t:'Rekod Kehadiran Malam', m:'Rujukan: RKD/09',
        p:'Rekod kehadiran menunjukkan hanya dua orang berada di arkib malam itu: Pak Darus dan seorang pembantu baharu. Pembantu itu mendaftar masuk pada 11.50 malam tetapi tidak mendaftar keluar.',
        q:'Siapakah yang tidak mendaftar keluar?', o:['Pak Darus','Pembantu baharu','Pengawal pintu'], a:1 } ]}
  };

  const PANDUAN = [
    { ikon:'book',  t:'Pengenalan ARKIB 00:04', s:'Misteri yang hanya diselesaikan dengan membaca.',
      p:['ARKIB 00:04 ialah pengembaraan pendidikan di sebuah perpustakaan lama. Jam besar berhenti pada pukul 00:04 dan manuskrip diraja hilang.','Tugas anda: membaca dokumen, surat dan manuskrip dengan teliti untuk menyingkap kebenaran. Setiap bacaan melatih kemahiran membaca Bahasa Melayu.'] },
    { ikon:'target', t:'Cara Memilih Misi', s:'Tujuh misi, satu pengembaraan.',
      p:['Tekan menu <b>Misi</b> di bahagian atas.','Geser kotak misi ke kiri atau kanan menggunakan anak panah, tetikus, roda tetikus atau trackpad.','Tekan mana-mana kotak misi untuk membaca penerangan, kemudian tekan <b>Buka Misi</b>. Semua misi boleh dipilih.'] },
    { ikon:'play', t:'Cara Membuka Game 1 & Game 2', s:'Rentas Pustaka dan Eksplorasi Arkib.',
      p:['Dalam halaman misi, terdapat dua kotak permainan.','Tekan <b>Main Sekarang</b> di bawah kotak yang dipilih. Arahan permainan akan dipaparkan dahulu, kemudian tekan <b>Mula</b>.','Untuk keluar, tekan butang <b>Keluar</b> di penjuru atas. Anda akan diminta mengesahkan sebelum keluar.'] },
    { ikon:'key', t:'Cara Mengumpul Petunjuk', s:'Setiap helaian menyimpan cebisan misteri.',
      p:['Buka menu <b>Arkib</b> dan pilih salah satu daripada tujuh kategori.','Baca dokumen yang dipaparkan, kemudian jawab soalan kefahaman di bawahnya.','Jawapan yang tepat akan menambah satu <b>petunjuk</b> ke dalam rekod anda.'] },
    { ikon:'quill', t:'Cara Menyelesaikan Cabaran Membaca', s:'Baca, fikir, dan temui kebenaran.',
      p:['Baca keseluruhan petikan sebelum menjawab.','Cari kata kunci dalam soalan, kemudian cari ayat yang berkaitan dalam petikan.','Dalam Eksplorasi Arkib, setiap nota yang dijawab dengan betul memberi sebatang kunci tembaga.'] },
    { ikon:'trophy', t:'Cara Melihat Kemajuan', s:'Rekod disimpan secara automatik.',
      p:['Bar <b>Kemajuan Misi</b> di halaman Misi menunjukkan jumlah misi yang telah selesai.','Halaman <b>Papan Kedudukan</b> memaparkan nama pemain, misi selesai, markah, masa dan kedudukan berdasarkan rekod permainan sebenar.','Rekod disimpan dalam pelayar (browser) komputer ini.'] }
  ];

  return { MISI, GAMES, ARKIB_KAT, PANDUAN, BILANGAN };
})();
