import {
  BadgeDef,
  DilemmaScenario,
  DragDropItem,
  Interactive3DHotspot,
  QuizQuestion,
  ReflectionPrompt,
  SceneStoryboard,
  StemPillarInfo,
} from '../types/mpi';

export const MPI_IDENTITY = {
  title: 'Menjadi Pribadi Berintegritas dengan Sifat Amanah dan Jujur',
  subtitle: 'Misi Membangun Kepercayaan Berbasis STEM: Jujur dalam Data, Amanah dalam Karya',
  tagline: 'Integritas Dimulai dari Diri Sendiri. Amanah dalam Tindakan, Jujur dalam Setiap Perkataan.',
  subject: 'Pendidikan Agama Islam & Budi Pekerti (Terintegrasi STEM)',
  grade: 'Kelas VIII SMP / MTs (Kurikulum Merdeka)',
  targetAge: '13–14 Tahun',
  duration: '2 × 40 Menit (Pembelajaran Interaktif Mandiri / Terbimbing)',
  noteSource:
    'Disusun berdasarkan capaian pembelajaran PAI & Budi Pekerti Kelas VIII SMP yang diintegrasikan dengan pendekatan STEM (Science, Technology, Engineering, Mathematics) beserta rujukan ayat Al-Qur’an dan hadis sahih terverifikasi (dokumen eksternal tidak dilampirkan).',
};

export const LEARNING_OBJECTIVES = [
  'Menjelaskan pengertian integritas, amanah, dan jujur menggunakan bahasa sendiri.',
  'Mengidentifikasi hubungan antara sikap amanah, jujur, tanggung jawab, dan integritas dalam kehidupan sehari-hari.',
  'Menjelaskan dasar ajaran Islam tentang perilaku amanah dan jujur berdasarkan Al-Qur’an dan hadis sahih.',
  'Membedakan contoh perilaku amanah dan jujur dengan perilaku yang bertentangan di rumah, sekolah, dan masyarakat.',
  'Menganalisis dilema kehidupan remaja dan menentukan tindakan yang mencerminkan amanah serta kejujuran.',
  'Menunjukkan pemahaman melalui eksplorasi 3D, laboratorium STEM-Integritas (Sains, Teknologi, Rekayasa, Matematika), simulasi, kuis, dan refleksi.',
  'Menumbuhkan kesadaran diri untuk membiasakan amanah dan jujur sebagai karakter muslim berintegritas di dunia nyata dan digital.',
];

export const SCENE_STORYBOARD: SceneStoryboard[] = [
  {
    sceneNumber: 1,
    id: 'opening',
    title: 'Gerbang Sekolah — Pembuka Petualangan',
    shortLabel: 'Pembuka',
    environment: 'school_gate',
    learningObjective: 'Membangun kesiapan emosional dan motivasi siswa memasuki petualangan karakter 3D.',
    environmentDesc: 'Gerbang SMP Harapan 3D dengan halaman paving, pepohonan rimbun, tiang bendera, dan bangku taman.',
    characters: ['Raka (Siswa Kelas VIII)'],
    interactiveObjects: ['Gerbang Sekolah 3D', 'Karakter Raka (animasi melambai)'],
    narration:
      'Selamat datang di SMP Harapan! Hari ini kamu akan menjalani misi spesial bersama Raka untuk menemukan makna kepercayaan diri dan kejujuran.',
    studentInteraction: 'Mengisi nama panggilan (opsional) dan menekan tombol Mulai Petualangan.',
    systemResponse: 'Menyambut siswa secara personal, memutar suara sambutan lembut, dan mengarahkan kamera ke papan misi.',
    transitionNote: 'Kamera melakukan dolly halus menuju Papan Informasi Sekolah.',
    cameraPreset: { position: [0.5, 2.6, 8.2], target: [0, 1.3, 0] },
  },
  {
    sceneNumber: 2,
    id: 'objectives',
    title: 'Papan Misi — Identitas & Tujuan Pembelajaran',
    shortLabel: 'Tujuan Misi',
    environment: 'school_gate',
    learningObjective: 'Siswa memahami ruang lingkup materi PAI Kelas VIII dan target kompetensi yang ingin dicapai.',
    environmentDesc: 'Sudut Papan Pengumuman Sekolah 3D di dekat taman dengan pencahayaan pagi hangat.',
    characters: ['Raka', 'Pak Arif (Guru PAI)'],
    interactiveObjects: ['Papan Misi 3D', 'Daftar 7 Tujuan Pembelajaran'],
    narration:
      'Pak Arif memperkenalkan peta misi hari ini: bukan sekadar mengejar angka skor, melainkan melatih keberanian moral dalam situasi nyata.',
    studentInteraction: 'Membaca identitas MPI dan mencentang kesiapan tujuan pembelajaran.',
    systemResponse: 'Memberi poin awal +10 atas kesiapan belajar dan membuka gerbang menuju kasus apersepsi.',
    transitionNote: 'Kamera bergeser (pan) ke bangku taman di sudut halaman sekolah.',
    cameraPreset: { position: [-3.4, 2.3, 6.2], target: [-1.5, 1.2, 0.2] },
  },
  {
    sceneNumber: 3,
    id: 'apersepsi',
    title: 'Apersepsi — Misteri Dompet di Bangku Taman',
    shortLabel: 'Apersepsi',
    environment: 'school_gate',
    learningObjective: 'Mengaitkan materi dengan pengalaman nyata remaja saat menghadapi godaan ketika tidak ada pengawas.',
    environmentDesc: 'Bangku taman sekolah yang sepi dengan dompet kulit terjatuh memancarkan cahaya penanda interaktif.',
    characters: ['Raka (ekspresi berpikir)'],
    interactiveObjects: ['Dompet Terjatuh 3D (dapat diklik langsung di canvas)'],
    narration:
      'Jam istirahat hampir berakhir dan halaman sekolah mulai sepi. Tiba-tiba kamu melihat sebuah dompet tergeletak di bangku taman.',
    studentInteraction: 'Mengeklik objek Dompet 3D di taman, lalu memilih respons awal terhadap situasi tersebut.',
    systemResponse: 'Menampilkan isi dompet (uang Rp100.000 & kartu pelajar) dan memberi umpan balik pemantik menuju Ruang Kelas 3D.',
    transitionNote: 'Transisi ke lingkungan Ruang Kelas VIII 3D.',
    cameraPreset: { position: [3.2, 2.0, 5.2], target: [2.2, 0.7, 0.6] },
  },
  {
    sceneNumber: 4,
    id: 'konsep_integritas',
    title: 'Ruang Kelas 3D — Eksplorasi Konsep Integritas',
    shortLabel: 'Integritas',
    environment: 'classroom',
    learningObjective: 'Siswa mampu menjelaskan pengertian integritas serta meluruskan miskonsepsi umum.',
    environmentDesc: 'Ruang Kelas VIII 3D lengkap dengan meja kayu, papan tulis hijau, lemari, dan 3 artefak konsep bercahaya.',
    characters: ['Raka', 'Pak Arif'],
    interactiveObjects: ['Timbangan Integritas 3D', 'Cermin Konsistensi 3D', 'Kompas Moral 3D'],
    narration:
      'Klik ketiga benda bercahaya di Ruang Kelas 3D untuk mengungkap makna integritas dan meluruskan anggapan keliru tentangnya.',
    studentInteraction: 'Mengeklik Timbangan, Cermin, dan Kompas di dalam viewport 3D (minimal 3 objek dieksplorasi).',
    systemResponse: 'Setiap klik memicu animasi objek, penjelasan ringkas, dan penambahan progres eksplorasi (+15 poin per artefak).',
    transitionNote: 'Kamera melakukan zoom halus ke Pojok Amanah di sisi kelas.',
    cameraPreset: { position: [0, 3.0, 7.6], target: [0, 1.3, 0] },
  },
  {
    sceneNumber: 5,
    id: 'materi_amanah',
    title: 'Pojok Amanah — Makna Amanah & Dalilnya',
    shortLabel: 'Sifat Amanah',
    environment: 'classroom',
    learningObjective: 'Siswa memahami hakikat sifat amanah, pembagiannya, serta dalil QS. An-Nisa’ [4]: 58 dan QS. Al-Anfal [8]: 27.',
    environmentDesc: 'Sudut meja guru dan loker kelas dengan Mushaf Al-Qur’an, Daftar Piket, dan Kotak Titipan.',
    characters: ['Pak Arif (menjelaskan)', 'Raka'],
    interactiveObjects: ['Kotak Titipan 3D', 'Papan Jadwal Piket 3D', 'Mushaf Dalil 3D'],
    narration:
      'Amanah adalah kepercayaan yang dititipkan kepada kita—baik berupa barang, rahasia teman, maupun tugas sekolah seperti piket dan belajar.',
    studentInteraction: 'Mengeklik objek di Pojok Amanah dan menjawab pertanyaan cek pemahaman singkat.',
    systemResponse: 'Menampilkan teks Arab & arti akurat QS. An-Nisa’ [4]: 58 & Hadis Tanda Munafik, serta memberi feedback edukatif.',
    transitionNote: 'Transisi kamera menuju Kantin Kejujuran 3D.',
    cameraPreset: { position: [-3.2, 2.5, 5.4], target: [-1.4, 1.2, -0.8] },
  },
  {
    sceneNumber: 6,
    id: 'materi_jujur',
    title: 'Kantin Kejujuran 3D — Makna Jujur (Shiddiq) & Dalilnya',
    shortLabel: 'Sifat Jujur',
    environment: 'canteen_park',
    learningObjective: 'Siswa memahami sifat jujur (niat, lisan, perbuatan) beserta dalil QS. At-Taubah [9]: 119 dan hadis sahih.',
    environmentDesc: 'Kantin Kejujuran Sekolah 3D dengan etalase makanan, kotak uang transparan, dan gazebo taman belajar.',
    characters: ['Raka', 'Dito (teman sekelas)'],
    interactiveObjects: ['Kotak Kejujuran 3D', 'Prasasti Dalil QS. At-Taubah 119'],
    narration:
      'Di Kantin Kejujuran tidak ada penjaga kasir. Siswa membayar sendiri sesuai harga. Di sinilah kejujuran hati, ucapan, dan tindakan diuji.',
    studentInteraction: 'Mengeklik Kotak Kejujuran & Prasasti Dalil di 3D, lalu menyelesaikan mini-cek pemahaman.',
    systemResponse: 'Menampilkan dalil akurat QS. At-Taubah [9]: 119 dan HR. Bukhari-Muslim tentang keutamaan kejujuran.',
    transitionNote: 'Kamera naik perlahan memperlihatkan Jembatan Empat Pilar Nilai.',
    cameraPreset: { position: [0.6, 2.7, 7.2], target: [0, 1.2, 0] },
  },
  {
    sceneNumber: 7,
    id: 'hubungan_nilai',
    title: 'Pilar Karakter 3D — Hubungan Amanah, Jujur & Integritas',
    shortLabel: 'Hubungan Nilai',
    environment: 'challenge_arena',
    learningObjective: 'Siswa mampu menghubungkan keterkaitan antara jujur, amanah, tanggung jawab, dan integritas.',
    environmentDesc: 'Panggung Empat Pilar Cahaya 3D yang memancarkan sinar ke kristal puncak Integritas.',
    characters: ['Raka', 'Pak Arif'],
    interactiveObjects: ['Pilar Jujur', 'Pilar Amanah', 'Pilar Tanggung Jawab', 'Kristal Integritas'],
    narration:
      'Jujur menjaga kesesuaian kata dan kenyataan. Amanah menjaga kepercayaan yang diemban. Tanggung jawab menuntaskan kewajiban. Ketiganya melahirkan integritas.',
    studentInteraction: 'Menyalakan keempat pilar di 3D dan mencocokkan skenario hubungan antar-nilai.',
    systemResponse: 'Setiap pilar menyala terang saat diklik; setelah tepat mencocokkan, kristal pusat bersinar emas (+20 poin).',
    transitionNote: 'Beralih ke Arena Simulasi Pengambilan Keputusan.',
    cameraPreset: { position: [0, 3.2, 8.0], target: [0, 1.4, 0] },
  },
  {
    sceneNumber: 8,
    id: 'simulasi_dilema',
    title: 'Simulasi Situasi — Pengambilan Keputusan Nyata',
    shortLabel: 'Simulasi',
    environment: 'canteen_park',
    learningObjective: 'Siswa mampu menganalisis dilema remaja sehari-hari dan memilih tindakan berintegritas.',
    environmentDesc: 'Latar dinamis berganti antara Kelas, Taman Pertemanan, dan Rumah sesuai konteks dilema.',
    characters: ['Raka', 'Dito'],
    interactiveObjects: ['Kartu Kasus Interaktif & Reaksi Ekspresi Karakter 3D'],
    narration:
      'Hadapi 4 situasi nyata remaja SMP: ujian, titipan & rahasia teman, mengakui kesalahan, dan kejujuran di media sosial.',
    studentInteraction: 'Memilih tindakan pada 4 skenario dilema dan mengamati konsekuensi moralnya.',
    systemResponse: 'Karakter bereaksi sesuai pilihan (senang/bangga atau berpikir ulang), disertai penjelasan moral mendalam.',
    transitionNote: 'Kamera berpindah ke Ruang Keluarga 3D untuk Misi Klasifikasi.',
    cameraPreset: { position: [-1.2, 2.5, 6.8], target: [0, 1.1, 0] },
  },
  {
    sceneNumber: 9,
    id: 'misi_drag_drop',
    title: 'Ruang Keluarga & Sekolah — Misi Klasifikasi Perilaku',
    shortLabel: 'Misi Pilah',
    environment: 'home_family',
    learningObjective: 'Siswa dapat mengategorikan perilaku amanah, jujur, tidak amanah, dan tidak jujur secara akurat.',
    environmentDesc: 'Ruang Keluarga hangat dengan meja belajar, rak buku, sajadah, dan papan komitmen rumah.',
    characters: ['Raka'],
    interactiveObjects: ['8 Kartu Perilaku Drag & Drop / Ketuk-Tempatkan ke 4 Zona Kategori'],
    narration:
      'Kelompokkan 8 kebiasaan nyata di rumah, sekolah, dan pergaulan ke dalam kategori Amanah, Jujur, Tidak Amanah, atau Tidak Jujur.',
    studentInteraction: 'Drag and drop (atau klik kartu lalu klik zona) untuk mengklasifikasikan seluruh perilaku.',
    systemResponse: 'Memberikan koreksi langsung dengan alasan edukatif dan kesempatan memperbaiki sebelum mengunci nilai.',
    transitionNote: 'Menuju Arena Tantangan untuk Evaluasi Akhir.',
    cameraPreset: { position: [0.4, 2.6, 7.0], target: [0, 1.1, 0] },
  },
  {
    sceneNumber: 10,
    id: 'evaluasi',
    title: 'Arena Tantangan — Evaluasi Pemahaman HOTS',
    shortLabel: 'Evaluasi',
    environment: 'challenge_arena',
    learningObjective: 'Mengukur pemahaman konsep, dalil, analisis situasi, dan penerapan amanah-jujur dalam kehidupan.',
    environmentDesc: 'Arena Pilar Kristal 3D yang menyala bertahap mengikuti progres jawaban benar siswa.',
    characters: ['Pak Arif', 'Raka'],
    interactiveObjects: ['8 Soal Evaluasi Studi Kasus & Konsep'],
    narration:
      'Selesaikan 8 tantangan analisis situasi dan konsep untuk menyalakan seluruh kristal integritas di arena!',
    studentInteraction: 'Menjawab 8 soal pilihan ganda berbasis studi kasus dan dalil.',
    systemResponse: 'Menghitung skor akurat, memberi penjelasan tiap nomor, dan membuka Lencana Pencapaian.',
    transitionNote: 'Kamera meluncur tenang ke Taman Refleksi Senja.',
    cameraPreset: { position: [0, 3.0, 8.2], target: [0, 1.4, 0] },
  },
  {
    sceneNumber: 11,
    id: 'refleksi',
    title: 'Taman Refleksi — Perenungan Diri Bermakna',
    shortLabel: 'Refleksi',
    environment: 'reflection_garden',
    learningObjective: 'Menumbuhkan kesadaran internal dan niat tulus siswa untuk membiasakan sikap amanah dan jujur.',
    environmentDesc: 'Taman senja 3D yang tenang dengan lentera hangat, kolam refleksi, dan bangku perenungan.',
    characters: ['Raka (mode tenang & reflektif)'],
    interactiveObjects: ['Jurnal Refleksi Diri (3 Pertanyaan Kunci)'],
    narration:
      'Berhenti sejenak dari hiruk-pikuk. Jawab tiga pertanyaan reflektif ini dengan jujur kepada dirimu sendiri.',
    studentInteraction: 'Menuliskan jawaban refleksi pribadi (atau memilih pemantik lalu menyempurnakannya).',
    systemResponse: 'Menyimpan catatan refleksi siswa dan menyalakan lentera taman satu per satu.',
    transitionNote: 'Kamera zoom lembut ke Monumen Komitmen Integritas.',
    cameraPreset: { position: [0, 2.5, 7.2], target: [0, 1.2, 0] },
  },
  {
    sceneNumber: 12,
    id: 'penutup',
    title: 'Monumen Komitmen — Rekap Hasil & Ikrar Diri',
    shortLabel: 'Komitmen',
    environment: 'reflection_garden',
    learningObjective: 'Siswa melihat rekap capaian, memahami kekuatan dirinya, dan mengikrarkan komitmen nyata.',
    environmentDesc: 'Monumen Bintang Integritas 3D dengan partikel cahaya keemasan dan animasi selebrasi karakter.',
    characters: ['Raka (selebrasi bangga)', 'Pak Arif'],
    interactiveObjects: ['Piagam Komitmen Integritas', 'Tombol Ikrar & Cetak/Ulangi'],
    narration:
      'Selamat! Kamu telah menuntaskan Misi Membangun Kepercayaan. Jadikan amanah dan jujur sebagai kompas hidupmu setiap hari.',
    studentInteraction: 'Menandatangani Ikrar Komitmen Pribadi, melihat lencana, mencetak ringkasan, atau mengulang misi.',
    systemResponse: 'Memunculkan hujan partikel emas 3D, rekap skor akhir, daftar lencana, dan pesan personal.',
    transitionNote: 'Akhir petualangan (dapat menavigasi ulang scene mana pun atau mereset progres).',
    cameraPreset: { position: [0, 2.8, 7.8], target: [0, 1.4, 0] },
  },
];

export const HOTSPOTS_3D: Interactive3DHotspot[] = [
  {
    id: 'dompet_taman',
    sceneNumbers: [3],
    environment: 'school_gate',
    title: 'Dompet di Bangku Taman',
    subtitle: 'Objek Apersepsi · Halaman Sekolah',
    summary:
      'Di dalam dompet terdapat uang Rp100.000, kartu pelajar atas nama "Ahmad Fauzi — VIII B", dan fotokopi kartu keluarga. Saat itu halaman sekolah sepi dan tidak ada CCTV mengarah ke bangku ini.',
    detailPoints: [
      'Situasi nyata: Tidak ada teman atau guru yang melihatmu.',
      'Ujian integritas: Apakah sikap kita tetap sama ketika diawasi dan ketika sendirian?',
    ],
  },
  {
    id: 'timbangan_integritas',
    sceneNumbers: [4],
    environment: 'classroom',
    title: 'Timbangan Integritas',
    subtitle: 'Artefak 1 · Pengertian Integritas',
    summary:
      'Integritas berarti keselarasan antara apa yang ada di dalam hati, yang diucapkan oleh lisan, dan yang dilakukan oleh perbuatan secara konsisten—baik saat dilihat orang maupun saat sendirian.',
    detailPoints: [
      'Bukan sekadar citra baik di depan guru atau orang tua.',
      'Miskonsepsi umum: "Orang berintegritas tidak pernah salah." Faktanya, orang berintegritas bisa saja keliru, tetapi ia berani mengakui, bertanggung jawab, dan memperbaikinya.',
    ],
  },
  {
    id: 'cermin_konsistensi',
    sceneNumbers: [4],
    environment: 'classroom',
    title: 'Cermin Konsistensi Diri',
    subtitle: 'Artefak 2 · Kesadaran Muraqabah',
    summary:
      'Dalam Islam, integritas berakar pada keyakinan bahwa Allah Swt. Maha Melihat (Al-Bashir) dan Maha Mengetahui (Al-‘Alim). Kesadaran ini membuat seorang muslim tetap jujur meski tidak ada pengawas manusia.',
    detailPoints: [
      'Satu wajah di depan dan di belakang layar media sosial.',
      'Menghindari sikap bermuka dua demi pujian sesaat.',
    ],
  },
  {
    id: 'kompas_moral',
    sceneNumbers: [4],
    environment: 'classroom',
    title: 'Kompas Keberanian Moral',
    subtitle: 'Artefak 3 · Berani Benar',
    summary:
      'Integritas membutuhkan keberanian untuk berkata dan bertindak benar walaupun terasa sulit, berisiko ditegur, atau tidak menguntungkan diri sendiri.',
    detailPoints: [
      'Menolak ajakan curang meski dilakukan teman akrab.',
      'Berkata benar dengan cara yang santun dan bijaksana.',
    ],
  },
  {
    id: 'kotak_titipan',
    sceneNumbers: [5],
    environment: 'classroom',
    title: 'Kotak Titipan & Rahasia',
    subtitle: 'Pojok Amanah · Menjaga Kepercayaan',
    summary:
      'Amanah berasal dari kata Arab yang berarti "dipercaya". Secara istilah, amanah adalah sikap menjaga dan menunaikan segala sesuatu yang dipercayakan kepada seseorang—baik berupa harta, tugas, jabatan, maupun rahasia.',
    detailPoints: [
      'Menggunakan barang titipan hanya sesuai izin pemiliknya.',
      'Menjaga rahasia teman dan tidak menyebarkan aibnya di grup chat.',
    ],
  },
  {
    id: 'jadwal_piket',
    sceneNumbers: [5],
    environment: 'classroom',
    title: 'Papan Tugas Piket & Tanggung Jawab',
    subtitle: 'Pojok Amanah · Amanah sebagai Pelajar',
    summary:
      'Bagi pelajar SMP, amanah tidak hanya soal uang. Datang tepat waktu, mengerjakan tugas dengan usaha sendiri, dan melaksanakan jadwal piket kelas tanpa menunggu disuruh guru adalah wujud amanah.',
    detailPoints: [
      'Menepati janji yang telah dibuat bersama kelompok belajar.',
      'Merawat fasilitas sekolah agar tetap bersih dan utuh.',
    ],
  },
  {
    id: 'mushaf_amanah',
    sceneNumbers: [5],
    environment: 'classroom',
    title: 'Prasasti Dalil Amanah',
    subtitle: 'Dasar Ajaran Islam · Al-Qur’an & Hadis',
    summary:
      'Allah Swt. memerintahkan orang beriman menunaikan amanah kepada yang berhak menerimanya dan melarang keras pengkhianatan terhadap amanah.',
    detailPoints: [
      'QS. Al-Anfal [8]: 27 melarang mengkhianati Allah, Rasul, dan amanat sesama.',
      'HR. Bukhari & Muslim menegaskan: salah satu tanda munafik adalah berkhianat apabila dipercaya.',
    ],
    dalil: {
      source: 'QS. An-Nisa’ [4]: 58',
      arabic: 'إِنَّ اللَّهَ يَأْمُرُكُمْ أَنْ تُؤَدُّوا الْأَمَانَاتِ إِلَىٰ أَهْلِهَا وَإِذَا حَكَمْتُمْ بَيْنَ النَّاسِ أَنْ تَحْكُمُوا بِالْعَدْلِ',
      translation:
        '“Sesungguhnya Allah menyuruh kamu menyampaikan amanat kepada yang berhak menerimanya, dan (menyuruh kamu) apabila menetapkan hukum di antara manusia supaya kamu menetapkan dengan adil.”',
    },
  },
  {
    id: 'kotak_kejujuran',
    sceneNumbers: [6],
    environment: 'canteen_park',
    title: 'Kotak Kantin Kejujuran',
    subtitle: 'Pojok Jujur · Shiddiq dalam Tindakan',
    summary:
      'Jujur (ash-shidqu) berarti kesesuaian antara ucapan, niat, dan kenyataan. Di Kantin Kejujuran, siswa membayar pas sesuai barang yang diambil meski tidak ada penjaga.',
    detailPoints: [
      'Jujur dalam niat: melakukan kebaikan ikhlas karena Allah.',
      'Jujur dalam ucapan: menyampaikan informasi apa adanya tanpa melebih-lebihkan.',
      'Jujur dalam perbuatan: tidak menyontek dan tidak memanipulasi laporan.',
    ],
  },
  {
    id: 'prasasti_jujur',
    sceneNumbers: [6],
    environment: 'canteen_park',
    title: 'Prasasti Dalil Kejujuran',
    subtitle: 'Dasar Ajaran Islam · QS. At-Taubah [9]: 119 & Hadis',
    summary:
      'Islam menempatkan kejujuran sebagai jalan menuju kebaikan (al-birr) dan ketenangan batin, sedangkan dusta membawa kegelisahan dan keburukan.',
    detailPoints: [
      'HR. Bukhari No. 6094 & Muslim No. 2607: “Hendaklah kalian selalu berlaku jujur, karena kejujuran mengantarkan kepada kebaikan, dan kebaikan mengantarkan ke surga.”',
    ],
    dalil: {
      source: 'QS. At-Taubah [9]: 119',
      arabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا اتَّقُوا اللَّهَ وَكُونُوا مَعَ الصَّادِقِينَ',
      translation:
        '“Wahai orang-orang yang beriman! Bertakwalah kepada Allah, dan hendaklah kamu bersama orang-orang yang benar (jujur).”',
    },
  },
];

export const VALUE_PILLARS = [
  {
    id: 'jujur',
    title: 'Jujur (Ash-Shidqu)',
    role: 'Fondasi Kebenaran',
    desc: 'Berkata, bersikap, dan melapor sesuai fakta yang sebenarnya tanpa rekayasa.',
    example: 'Tidak menyontek saat ujian dan tidak memalsukan data tugas kelompok.',
  },
  {
    id: 'amanah',
    title: 'Amanah',
    role: 'Fondasi Kepercayaan',
    desc: 'Menjaga titipan, rahasia, dan tanggung jawab yang dipercayakan orang lain.',
    example: 'Mengembalikan barang temuan dan menjaga uang kas kelas dengan tertib.',
  },
  {
    id: 'tanggung_jawab',
    title: 'Tanggung Jawab',
    role: 'Eksekusi Nyata',
    desc: 'Siap menanggung risiko dari perbuatan sendiri serta menuntaskan kewajiban.',
    example: 'Mengakui kesalahan saat merusak alat sekolah dan ikut memperbaikinya.',
  },
  {
    id: 'integritas',
    title: 'Integritas',
    role: 'Puncak Karakter',
    desc: 'Keutuhan pribadi yang menyatukan iman, pikiran, ucapan, dan tindakan di mana pun berada.',
    example: 'Tetap disiplin dan amanah baik saat diawasi guru maupun saat sendirian.',
  },
];

export const DILEMMA_SCENARIOS: DilemmaScenario[] = [
  {
    id: 'dilema_ujian',
    contextLabel: 'Situasi 1 · Ruang Ujian Sekolah',
    environment: 'classroom',
    situation:
      'Saat ulangan PAI berlangsung, pengawas keluar sebentar ke ruang guru. Sahabat akrabmu, Dito, berbisik meminta melihat lembar jawabanmu karena ia semalam lupa belajar.',
    characterSpeech: '“Rak, nomor 7 sama 8 susah banget. Sekali ini aja bantuin aku lihat jawabanmu, ya? Kita kan sahabat!”',
    options: [
      {
        id: 'a',
        label: 'Memberi contekan diam-diam agar persahabatan tetap aman.',
        isRecommended: false,
        points: 5,
        feedbackTitle: 'Coba Pikirkan Kembali',
        feedbackBody:
          'Membantu teman menyontek bukanlah bentuk kesetiakawanan yang benar. Justru hal itu membiasakan ketidakjujuran dan mengkhianati amanah ujian.',
        moralReason: 'Kejujuran melatih kemampuan diri sendiri. Menolong teman lebih tepat dilakukan dengan belajar bersama sebelum ujian.',
        moodReaction: 'thinking',
      },
      {
        id: 'b',
        label: 'Menolak dengan halus sambil tetap fokus mengerjakan ujian sendiri.',
        isRecommended: true,
        points: 25,
        feedbackTitle: 'Pilihan Tepat dan Berintegritas!',
        feedbackBody:
          'Hebat! Kamu menolak kecurangan dengan sikap santun tanpa menyakiti hati temanmu. Setelah ujian, kamu bisa mengajaknya belajar bersama.',
        moralReason: 'Siswa berintegritas menjaga kejujuran akademik meski tidak ada pengawas yang melihat.',
        moodReaction: 'proud',
      },
      {
        id: 'c',
        label: 'Memarahinya dengan suara keras di tengah kelas agar semua tahu.',
        isRecommended: false,
        points: 10,
        feedbackTitle: 'Niatnya Benar, Caranya Perlu Lebih Bijak',
        feedbackBody:
          'Menolak menyontek itu benar, namun mempermalukan teman secara terbuka bisa merusak suasana ujian dan menyinggung perasaannya.',
        moralReason: 'Dalam Islam, ketegasan prinsip kejujuran perlu dipadukan dengan akhlak mulia dan adab menasihati.',
        moodReaction: 'thinking',
      },
    ],
  },
  {
    id: 'dilema_titipan',
    contextLabel: 'Situasi 2 · Pertemanan & Uang Kas Kelas',
    environment: 'canteen_park',
    situation:
      'Kamu dipercaya menjadi bendahara kelas dan memegang uang kas Rp150.000. Di kantin, uang sakumu kurang Rp15.000 untuk membeli minuman, dan kamu berniat menggantinya besok.',
    characterSpeech: '“Cuma Rp15.000 kok, besok juga diganti... tidak ada yang bakal tahu kalau dipakai sebentar.”',
    options: [
      {
        id: 'a',
        label: 'Memakai uang kas Rp15.000 dulu karena yakin besok bisa menggantinya.',
        isRecommended: false,
        points: 5,
        feedbackTitle: 'Hati-hati, Itu Melanggar Amanah!',
        feedbackBody:
          'Menggunakan uang titipan untuk kepentingan pribadi tanpa izin pemilik atau kesepakatan kelas termasuk tidak amanah, meski berniat menggantinya.',
        moralReason: 'Kepercayaan adalah hal yang rapuh. Jika terjadi hal tak terduga besok, kamu akan menanggung beban moral dan merusak amanah.',
        moodReaction: 'thinking',
      },
      {
        id: 'b',
        label: 'Menahan diri, meminum air yang dibawa, dan memisahkan uang kas dari dompet pribadi.',
        isRecommended: true,
        points: 25,
        feedbackTitle: 'Luar Biasa! Penjaga Amanah Sejati',
        feedbackBody:
          'Pilihanmu menunjukkan kehati-hatian dan tanggung jawab tinggi. Memisahkan uang titipan dari uang pribadi adalah kebiasaan cerdas agar tidak tercampur.',
        moralReason: 'Amanah berarti menjaga hak orang lain secara utuh sesuai peruntukannya (QS. An-Nisa’ [4]: 58).',
        moodReaction: 'happy',
      },
    ],
  },
  {
    id: 'dilema_kesalahan',
    contextLabel: 'Situasi 3 · Mengakui Kesalahan Saat Piket',
    environment: 'classroom',
    situation:
      'Saat bertugas piket sore bersama kelompokmu, kamu tidak sengaja menyenggol gelas ukur di meja guru hingga pecah. Saat itu teman piketmu yang lain sudah pulang duluan.',
    characterSpeech: '“Aduh, pecah! Kalau aku diam saja dan langsung pulang, mungkin guru tidak tahu siapa yang memecahkannya...”',
    options: [
      {
        id: 'a',
        label: 'Membersihkan pecahan kaca dengan aman, lalu melapor jujur kepada guru dan siap bertanggung jawab.',
        isRecommended: true,
        points: 25,
        feedbackTitle: 'Keberanian Moral yang Mengagumkan!',
        feedbackBody:
          'Mengakui kesalahan meskipun ada rasa takut ditegur merupakan ciri nyata pribadi berintegritas. Sikap ini membuat guru dan teman semakin menghormatimu.',
        moralReason: 'Integritas bukan berarti sempurna tanpa salah, melainkan berani jujur dan bertanggung jawab atas konsekuensinya.',
        moodReaction: 'proud',
      },
      {
        id: 'b',
        label: 'Membuang pecahannya ke tempat sampah dan diam saja agar tidak kena teguran.',
        isRecommended: false,
        points: 5,
        feedbackTitle: 'Coba Renungkan Dampaknya',
        feedbackBody:
          'Menyembunyikan kesalahan bisa membuat teman satu kelompok piket lain yang ikut dicurigai atau disalahkan padahal tidak melakukannya.',
        moralReason: 'Kejujuran melindungi diri dari rasa bersalah berkepanjangan dan menjaga keadilan bagi orang lain.',
        moodReaction: 'thinking',
      },
    ],
  },
  {
    id: 'dilema_medsos',
    contextLabel: 'Situasi 4 · Kejujuran Tugas & Media Sosial',
    environment: 'home_family',
    situation:
      'Dalam tugas kelompok wawancara tokoh lingkungan, seorang teman mengusulkan agar data wawancara dikarang saja dan mengirim tangkapan layar palsu ke grup WhatsApp agar cepat selesai.',
    characterSpeech: '“Udah, bikin aja kutipan wawancara karangan. Yang penting tampilannya rapi, guru nggak bakal ngecek ke lapangan.”',
    options: [
      {
        id: 'a',
        label: 'Menolak manipulasi laporan dan mengajak kelompok melakukan wawancara singkat secara nyata.',
        isRecommended: true,
        points: 25,
        feedbackTitle: 'Hebat! Anti-Manipulasi dan Jujur Berkarya',
        feedbackBody:
          'Kamu menjaga kejujuran ilmiah dan integritas digital. Hasil karya yang jujur jauh lebih bermakna daripada nilai tinggi hasil rekayasa.',
        moralReason: 'Jujur dalam berkomunikasi di media sosial maupun laporan tugas adalah wujud takwa dan menjauhi sifat dusta.',
        moodReaction: 'proud',
      },
      {
        id: 'b',
        label: 'Ikut setuju karena malas berdebat dan ingin tugas cepat dikumpulkan.',
        isRecommended: false,
        points: 5,
        feedbackTitle: 'Mari Pikirkan Kembali',
        feedbackBody:
          'Membiarkan manipulasi data sama dengan menyetujui kebohongan. Sikap jujur menuntut kita berani menolak ketidakbenaran meski dalam kelompok sendiri.',
        moralReason: 'QS. At-Taubah [9]: 119 mengingatkan kita agar senantiasa bersama orang-orang yang jujur (ash-shadiqin).',
        moodReaction: 'thinking',
      },
    ],
  },
];

export const DRAG_DROP_ITEMS: DragDropItem[] = [
  {
    id: 'dd1',
    text: 'Mengembalikan uang kembalian belanja yang berlebih kepada ibu di rumah',
    context: 'Keluarga',
    category: 'jujur',
    explanation: 'Mengakui dan mengembalikan kelebihan uang apa adanya mencerminkan sifat jujur dalam tindakan.',
  },
  {
    id: 'dd2',
    text: 'Menyelesaikan jadwal piket kelas dengan bersih tanpa menunggu diawasi guru',
    context: 'Sekolah',
    category: 'amanah',
    explanation: 'Melaksanakan tugas yang dipercayakan dengan tanggung jawab adalah wujud perilaku amanah.',
  },
  {
    id: 'dd3',
    text: 'Membocorkan rahasia pribadi sahabat ke grup chat media sosial',
    context: 'Pergaulan Digital',
    category: 'tidak_amanah',
    explanation: 'Menyebarkan rahasia yang dipercayakan teman termasuk perbuatan mengkhianati amanah.',
  },
  {
    id: 'dd4',
    text: 'Mengubah angka hasil pengamatan praktikum IPA agar sesuai harapan kelompok',
    context: 'Sekolah',
    category: 'tidak_jujur',
    explanation: 'Memanipulasi data laporan agar terlihat bagus merupakan perilaku dusta / tidak jujur.',
  },
  {
    id: 'dd5',
    text: 'Merawat sepeda pinjaman milik tetangga dan mengembalikannya tepat waktu',
    context: 'Masyarakat',
    category: 'amanah',
    explanation: 'Menjaga barang titipan/pinjaman dan menepati janji pengembalian mencerminkan sifat amanah.',
  },
  {
    id: 'dd6',
    text: 'Mengakui bahwa dirinyalah yang lupa mematikan keran air hingga lantai basah',
    context: 'Rumah',
    category: 'jujur',
    explanation: 'Berani berkata benar dan mengakui kesalahan meski berisiko ditegur adalah wujud kejujuran.',
  },
  {
    id: 'dd7',
    text: 'Menggunakan uang pembayaran iuran ekstrakurikuler untuk membeli skin game',
    context: 'Sekolah',
    category: 'tidak_amanah',
    explanation: 'Menyelewengkan dana titipan bukan haknya adalah pengkhianatan terhadap amanah.',
  },
  {
    id: 'dd8',
    text: 'Menyebarkan kabar bohong di media sosial demi mendapatkan banyak perhatian',
    context: 'Media Sosial',
    category: 'tidak_jujur',
    explanation: 'Membuat atau menyebarkan informasi palsu bertentangan dengan kejujuran dalam berkomunikasi.',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    aspect: 'Pemahaman Konsep',
    question: 'Manakah pernyataan yang paling tepat menggambarkan makna pribadi berintegritas?',
    options: [
      'Selalu bersikap baik hanya saat berada di hadapan guru dan orang tua.',
      'Menyatukan keyakinan hati, ucapan lisan, dan tindakan nyata secara konsisten di mana pun berada.',
      'Tidak pernah melakukan kesalahan sama sekali dalam kehidupan sehari-hari.',
      'Pandai menyembunyikan kekurangan agar nama baik di sekolah tetap terjaga.',
    ],
    correctIndex: 1,
    explanation:
      'Integritas adalah keutuhan dan konsistensi antara hati, perkataan, dan perbuatan—baik saat ada pengawas maupun saat sendirian.',
  },
  {
    id: 'q2',
    aspect: 'Dalil Naqli',
    question:
      'Ayat Al-Qur’an yang secara tegas memerintahkan orang beriman untuk bertakwa dan selalu bersama orang-orang yang jujur (ash-shadiqin) adalah...',
    options: ['QS. An-Nisa’ [4]: 58', 'QS. Al-Anfal [8]: 27', 'QS. At-Taubah [9]: 119', 'QS. Al-Baqarah [2]: 43'],
    correctIndex: 2,
    explanation:
      'QS. At-Taubah [9]: 119 berbunyi: “Wahai orang-orang yang beriman! Bertakwalah kepada Allah, dan hendaklah kamu bersama orang-orang yang benar (jujur).”',
  },
  {
    id: 'q3',
    aspect: 'Dalil Naqli',
    question:
      'Berdasarkan hadis riwayat Bukhari dan Muslim dari Abu Hurairah r.a., salah satu tanda orang munafik yang berkaitan langsung dengan sifat amanah adalah...',
    options: [
      'Apabila marah ia berkata kasar',
      'Apabila dipercaya ia berkhianat',
      'Apabila kaya ia bersikap kikir',
      'Apabila gagal ia mudah menyerah',
    ],
    correctIndex: 1,
    explanation:
      'Tiga tanda munafik dalam hadis tersebut ialah: apabila berkata ia dusta, apabila berjanji ia mengingkari, dan apabila dipercaya (diberi amanah) ia berkhianat.',
  },
  {
    id: 'q4',
    aspect: 'Analisis Situasi',
    question:
      'Nadia menemukan flashdisk milik kakak kelas tertinggal di komputer laboratorium. Tidak ada seorang pun di ruangan itu. Tindakan yang paling mencerminkan amanah dan jujur adalah...',
    options: [
      'Menyimpannya di tas terlebih dahulu dan memakainya sampai ada yang mencari.',
      'Menyerahkannya kepada petugas lab atau guru pembimbing agar dikembalikan ke pemiliknya.',
      'Menghapus seluruh datanya lalu menggunakannya untuk keperluan tugas sendiri.',
      'Membiarkannya tergeletak begitu saja karena merasa bukan urusannya.',
    ],
    correctIndex: 1,
    explanation:
      'Menyerahkan barang temuan kepada pihak berwenang di sekolah agar kembali kepada pemiliknya mencerminkan sikap amanah, jujur, dan peduli.',
  },
  {
    id: 'q5',
    aspect: 'Identifikasi Perilaku',
    question:
      'Rafi meminjam kamera sekolah untuk dokumentasi OSIS. Karena ia menggunakannya hati-hati, tidak menggunakannya untuk acara pribadi tanpa izin, dan mengembalikannya sesuai jadwal, Rafi telah menerapkan sifat...',
    options: ['Amanah dan tanggung jawab', 'Qana’ah dan sabar', 'Tawadhu dan pemaaf', 'Dermawan dan empati'],
    correctIndex: 0,
    explanation:
      'Menjaga barang titipan/pinjaman sesuai izin dan menepati waktu pengembalian adalah inti dari amanah dan tanggung jawab.',
  },
  {
    id: 'q6',
    aspect: 'Analisis Situasi',
    question:
      'Mengapa seseorang yang berani mengakui kesalahannya saat melakukan kekeliruan justru disebut memiliki integritas tinggi?',
    options: [
      'Karena dengan mengaku ia pasti langsung dibebaskan dari segala konsekuensi.',
      'Karena ia menempatkan kejujuran dan tanggung jawab moral di atas rasa takut atau ego pribadi.',
      'Karena semua temannya pasti langsung melupakan kesalahannya.',
      'Karena mengaku kesalahan lebih mudah daripada memperbaiki keadaan.',
    ],
    correctIndex: 1,
    explanation:
      'Integritas teruji saat berkata benar terasa tidak menguntungkan. Berani mengakui salah menunjukkan kejujuran hati dan kesiapan bertanggung jawab.',
  },
  {
    id: 'q7',
    aspect: 'Pemahaman Konsep',
    question: 'Bagaimana hubungan antara kejujuran, amanah, dan kepercayaan dalam pergaulan remaja?',
    options: [
      'Kepercayaan akan tumbuh kuat apabila seseorang konsisten berkata jujur dan menjaga amanah.',
      'Kepercayaan hanya bergantung pada popularitas seseorang di media sosial.',
      'Amanah cukup dijaga oleh pengurus OSIS saja, sedangkan siswa lain cukup jujur.',
      'Kejujuran tidak berpengaruh pada kepercayaan jika dilakukan diam-diam.',
    ],
    correctIndex: 0,
    explanation:
      'Kepercayaan sosial dan persahabatan yang sehat berdiri di atas konsistensi kejujuran (ucapan & fakta) serta amanah (menjaga titipan & janji).',
  },
  {
    id: 'q8',
    aspect: 'Penerapan Nyata',
    question:
      'Dalam komunikasi sehari-hari di grup chat sekolah dan media sosial, wujud perilaku jujur dan amanah yang tepat bagi siswa kelas VIII adalah...',
    options: [
      'Langsung meneruskan informasi viral agar teman-teman cepat tahu meski belum jelas kebenarannya.',
      'Memeriksa kebenaran informasi sebelum membagikan serta tidak menyebarluaskan tangkapan layar percakapan pribadi orang lain.',
      'Menggunakan akun anonim untuk mengkritik teman dengan kata-kata bebas.',
      'Menambah-nambahi cerita agar diskusi di grup terasa lebih seru.',
    ],
    correctIndex: 1,
    explanation:
      'Tabayyun (memastikan kebenaran info) adalah wujud kejujuran digital, sedangkan menjaga privasi/percakapan orang lain adalah bagian dari amanah.',
  },
];

export const REFLECTION_PROMPTS: ReflectionPrompt[] = [
  {
    id: 'ref_titipan',
    question: 'Apa yang akan kamu lakukan ketika dipercaya memegang sesuatu milik orang lain?',
    placeholder: 'Tuliskan komitmenmu menjaga barang, uang, atau rahasia titipan...',
    suggestions: [
      'Saya akan menyimpannya di tempat aman, tidak memakainya tanpa izin, dan mengembalikannya utuh tepat waktu.',
      'Saya akan memisahkan barang/uang titipan dari milik pribadi agar tidak tertukar.',
    ],
  },
  {
    id: 'ref_kesalahan',
    question: 'Bagaimana kamu akan bersikap ketika melakukan kesalahan?',
    placeholder: 'Tuliskan sikapmu jika suatu saat berbuat keliru di rumah atau sekolah...',
    suggestions: [
      'Saya akan berani mengaku jujur tanpa menyalahkan orang lain dan siap memperbaiki akibatnya.',
      'Saya akan segera meminta maaf dengan tulus dan menjadikannya pelajaran agar tidak terulang.',
    ],
  },
  {
    id: 'ref_kebiasaan',
    question: 'Kebiasaan jujur apa yang akan kamu mulai hari ini?',
    placeholder: 'Tuliskan satu langkah nyata yang dapat langsung kamu praktikkan mulai hari ini...',
    suggestions: [
      'Mengerjakan seluruh tugas dan ulangan murni dengan kemampuan sendiri tanpa menyontek.',
      'Selalu berkata apa adanya kepada orang tua tentang kegiatan dan penggunaan uang saku.',
    ],
  },
];

export const BADGES: BadgeDef[] = [
  {
    id: 'penjelajah_konsep',
    title: 'Penjelajah Makna',
    description: 'Mengeksplorasi seluruh artefak 3D Integritas, Amanah, dan Jujur.',
    criteria: 'Kunjungi & klik objek 3D di Scene 3–6',
  },
  {
    id: 'pengambil_keputusan',
    title: 'Kompas Bijak',
    description: 'Menuntaskan seluruh simulasi dilema remaja dengan kesadaran moral.',
    criteria: 'Selesaikan 4 Simulasi Dilema (Scene 8)',
  },
  {
    id: 'penjaga_amanah',
    title: 'Penjaga Amanah',
    description: 'Berhasil memilah perilaku amanah dan jujur dengan cermat.',
    criteria: 'Selesaikan Misi Klasifikasi Perilaku (Scene 9)',
  },
  {
    id: 'pribadi_berintegritas',
    title: 'Pribadi Berintegritas',
    description: 'Menyelesaikan evaluasi, refleksi diri, dan menandatangani ikrar komitmen.',
    criteria: 'Tuntaskan Scene 10–12',
  },
];

export const STEM_PILLARS: StemPillarInfo[] = [
  {
    code: 'S',
    name: 'Science — Kejujuran Data Ilmiah',
    paiLink: 'Sifat Shiddiq (Jujur) dalam Observasi & Fakta',
    summary:
      'Ilmu pengetahuan hanya dapat dipercaya apabila peneliti mencatat hasil pengamatan apa adanya tanpa merekayasa angka eksperimen.',
    realCase: 'Melaporkan hasil uji pH air atau titik didih praktikum IPA sesuai pengukuran asli.',
  },
  {
    code: 'T',
    name: 'Technology — Tabayyun & Amanah Digital',
    paiLink: 'Jujur Bermedia Sosial & Menjaga Amanah Privasi',
    summary:
      'Di era digital, muslim berintegritas memeriksa keaslian sumber informasi sebelum menyebarkannya dan menjaga amanah data pribadi orang lain.',
    realCase: 'Memverifikasi tautan berita dan tidak menyebarkan tangkapan layar percakapan pribadi teman.',
  },
  {
    code: 'E',
    name: 'Engineering — Ketahanan Struktur Kepercayaan',
    paiLink: 'Integritas & Amanah dalam Mutu Karya',
    summary:
      'Dalam rekayasa sipil, istilah "structural integrity" berarti bangunan kokoh karena bahan jujur dan pengerjaan amanah sesuai standar.',
    realCase: 'Menguji beban Jembatan 3D saat kejujuran bahan dan amanah pengerjaan dinaikkan atau dikurangi.',
  },
  {
    code: 'M',
    name: 'Mathematics — Akuntabilitas Audit & Indeks Kepercayaan',
    paiLink: 'Amanah Pengelolaan Kas & Konsistensi Nilai',
    summary:
      'Matematika memastikan perhitungan hak orang lain tepat tanpa selisih (zero discrepancy) serta memodelkan bagaimana satu dusta menurunkan kepercayaan.',
    realCase: 'Menghitung saldo Kantin Kejujuran secara akurat dan mengamati kurva pemulihan kepercayaan.',
  },
];

export const STEM_SCIENCE_EXPERIMENT = {
  prompt:
    'Dalam praktikum IPA pengukuran massa jenis larutan, hasil pengukuran berulang kelompokmu menunjukkan rata-rata 1,04 g/cm³, namun nilai teori buku adalah 1,00 g/cm³. Apa tindakan ilmuwan muslim yang berintegritas?',
  options: [
    {
      id: 'manipulasi',
      label: 'Mengubah angka tabel menjadi 1,00 g/cm³ agar mendapat nilai praktikum sempurna.',
      isCorrect: false,
      feedback:
        'Memanipulasi data eksperimen merusak validitas sains dan bertentangan dengan sifat jujur (ash-shidqu).',
    },
    {
      id: 'jujur_analisis',
      label: 'Mencatat 1,04 g/cm³ apa adanya lalu menjelaskan kemungkinan faktor kalibrasi alat di laporan.',
      isCorrect: true,
      feedback:
        'Tepat! Kejujuran ilmiah justru membantu menemukan galat alat dan menghasilkan kesimpulan yang dapat dipertanggungjawabkan.',
    },
  ],
};

export const STEM_TECH_AUDIT = {
  prompt:
    'Sebuah pesan berantai masuk ke grup OSIS: “Besok sekolah diliburkan mendadak karena pemeliharaan server, klik tautan bit.ly/libur-smp untuk isi absen!” Bagaimana langkah verifikasi teknologi berintegritas?',
  options: [
    {
      id: 'sebar',
      label: 'Langsung meneruskan ke grup kelas agar teman-teman tidak terlanjur datang.',
      isCorrect: false,
      feedback:
        'Menyebarkan informasi yang belum diverifikasi berisiko menyebarkan hoaks dan tautan phishing yang merugikan banyak orang.',
    },
    {
      id: 'tabayyun',
      label: 'Cek domain resmi sekolah & konfirmasi langsung ke wali kelas sebelum membagikan apa pun.',
      isCorrect: true,
      feedback:
        'Hebat! Prinsip tabayyun + keamanan siber melindungi komunitas sekolah dari hoaks dan pencurian data.',
    },
  ],
};

export const STEM_MATH_LEDGER = {
  initialCash: 150000,
  incomeSales: 85000,
  expenseRestock: 60000,
  correctBalance: 175000,
  prompt:
    'Audit Kas Kantin Kejujuran: Saldo awal Rp150.000, pemasukan penjualan jujur hari ini Rp85.000, dan belanja isi ulang stok Rp60.000. Berapakah saldo akhir yang wajib tercatat secara amanah?',
};

