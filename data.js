export const INITIAL_STATE = {
  saldo: 18500000,
  day: 12,
  hour: 16,
  minute: 30,
  speed: 1,
  activeFloor: 'all',
  activeCam: 'front',
  cutaway: true,
  satpamName: 'Pak Bambang',
  kamar: [
    { id: '101', floor: 1, harga: 850000, kmDalam: false, fasilitas: 'Kasur, Meja Belajar, Kipas', penghuniId: 'npc_1' },
    { id: '102', floor: 1, harga: 850000, kmDalam: false, fasilitas: 'Kasur, Meja Belajar, Kipas', penghuniId: 'npc_2' },
    { id: '103', floor: 1, harga: 900000, kmDalam: false, fasilitas: 'Kasur, Meja, Lemari', penghuniId: 'npc_3' },
    { id: '104', floor: 1, harga: 900000, kmDalam: false, fasilitas: 'Kasur, Meja, Lemari', penghuniId: null },
    { id: '201', floor: 2, harga: 1100000, kmDalam: true, fasilitas: 'KM Dalam, Kasur, Meja', penghuniId: 'npc_4' },
    { id: '202', floor: 2, harga: 1100000, kmDalam: true, fasilitas: 'KM Dalam, Kasur, Meja', penghuniId: 'npc_5' },
    { id: '203', floor: 2, harga: 950000, kmDalam: false, fasilitas: 'Kasur, Meja, Balkon', penghuniId: 'npc_6' },
    { id: '204', floor: 2, harga: 950000, kmDalam: false, fasilitas: 'Kasur, Meja, Balkon', penghuniId: null },
    { id: '301', floor: 3, harga: 1350000, kmDalam: true, fasilitas: 'KM Dalam, AC, Balkon', penghuniId: 'npc_andrew' },
    { id: '302', floor: 3, harga: 1350000, kmDalam: true, fasilitas: 'KM Dalam, AC, Balkon', penghuniId: 'npc_7' },
    { id: '303', floor: 3, harga: 1350000, kmDalam: true, fasilitas: 'KM Dalam, AC, Balkon', penghuniId: 'npc_andi' },
    { id: '304', floor: 3, harga: 1350000, kmDalam: true, fasilitas: 'KM Dalam, AC, Balkon', penghuniId: 'npc_8' },
    { id: '401', floor: 4, harga: 1550000, kmDalam: true, fasilitas: 'KM Dalam, AC, Water Heater', penghuniId: 'npc_9' },
    { id: '402', floor: 4, harga: 1550000, kmDalam: true, fasilitas: 'KM Dalam, AC, Water Heater', penghuniId: 'npc_10' },
    { id: '403', floor: 4, harga: 1500000, kmDalam: true, fasilitas: 'KM Dalam, AC, Meja Kerja', penghuniId: 'npc_11' },
    { id: '404', floor: 4, harga: 1500000, kmDalam: true, fasilitas: 'KM Dalam, AC, Meja Kerja', penghuniId: null }
  ],
  npcs: [
    {
      id: 'npc_andrew',
      nama: 'Andrew Pratama',
      kamar: '301',
      profesi: 'Staff Akuntan (Karyawan Swasta)',
      model: 'Accountant.glb',
      betah: 74,
      hubunganPemilik: 80,
      lastChatDay: -5,
      konflikAktif: true,
      aktivitas: 'Ngelamun di Balkon Lt 3 sambil ngopi',
      spot: 'balkon_3',
      anim: 'Idle',
      story: 'Lagi kejar tutup buku akhir bulan dan sensitif sama suara berisik dari kamar sebelah.'
    },
    {
      id: 'npc_andi',
      nama: 'Andi Saputra',
      kamar: '303',
      profesi: 'Mahasiswa Tingkat Akhir (Skripsi)',
      model: 'Student.glb',
      betah: 85,
      hubunganPemilik: 78,
      lastChatDay: 2,
      konflikAktif: true,
      aktivitas: 'Mabar ML & Ludo bareng teman kampus di depan kamar',
      spot: 'lorong_3',
      anim: 'Special',
      story: 'Baru kelar revisi Bab 4 sama dosen pembimbing, lagi rayain mabar bareng teman sekampus.'
    },
    {
      id: 'npc_1',
      nama: 'Rizky Maulana',
      kamar: '101',
      profesi: 'Driver Ojol (Maxim/Gojek)',
      model: 'DeliveryRider.glb',
      betah: 88,
      hubunganPemilik: 90,
      lastChatDay: -20,
      konflikAktif: false,
      aktivitas: 'Ngerokok santai di balkon bawah nunggu orderan',
      spot: 'balkon_1',
      anim: 'Idle',
      story: 'Nabung buat kirim uang ke ibu di kampung halaman, sering pulang malam.'
    },
    {
      id: 'npc_2',
      nama: 'Dimas Prakoso',
      kamar: '102',
      profesi: 'Kurir Paket Ekspedisi',
      model: 'FoodCourier.glb',
      betah: 86,
      hubunganPemilik: 85,
      lastChatDay: -18,
      konflikAktif: false,
      aktivitas: 'Main catur di teras lantai 1 bareng lawan tanding',
      spot: 'halaman_catur',
      anim: 'Idle',
      story: 'Baru saja dapat bonus performa pengantaran tanpa komplain bulan ini.'
    },
    {
      id: 'npc_3',
      nama: 'Nadia Putri',
      kamar: '103',
      profesi: 'Mahasiswi Semester 5',
      model: 'Schoolgirl.glb',
      betah: 91,
      hubunganPemilik: 88,
      lastChatDay: -25,
      konflikAktif: false,
      aktivitas: 'Belajar kelompok persiapan UTS di ruang tamu bawah',
      spot: 'lorong_1',
      anim: 'Idle',
      story: 'Lagi deg-degan minggu depan masuk pekan Ujian Tengah Semester.'
    },
    {
      id: 'npc_4',
      nama: 'Bagas WIC',
      kamar: '201',
      profesi: 'Staf PNS Pemda',
      model: 'OfficeWorker.glb',
      betah: 89,
      hubunganPemilik: 92,
      lastChatDay: -30,
      konflikAktif: false,
      aktivitas: 'Duduk santai di balkon lantai 2 baca berita',
      spot: 'balkon_2',
      anim: 'Idle',
      story: 'Baru saja naik golongan jabatan! Berencana traktir martabak anak kos.'
    },
    {
      id: 'npc_5',
      nama: 'Siska Amelia',
      kamar: '202',
      profesi: 'Admin Resepsionis Klinik',
      model: 'Receptionist.glb',
      betah: 82,
      hubunganPemilik: 84,
      lastChatDay: -16,
      konflikAktif: false,
      aktivitas: 'Video call kangen keluarga di kamar',
      spot: 'kamar_202',
      anim: 'Idle',
      story: 'Lagi homesick kangen masakan rumah di Solo, belum sempat cuti pulang.'
    },
    {
      id: 'npc_6',
      nama: 'Fajar Nugroho',
      kamar: '203',
      profesi: 'Guru Honorer SMP',
      model: 'ClassTeacher.glb',
      betah: 87,
      hubunganPemilik: 89,
      lastChatDay: -19,
      konflikAktif: false,
      aktivitas: 'Koreksi tugas siswa di meja belajar kamar',
      spot: 'kamar_203',
      anim: 'Idle',
      story: 'Persiapan ikut seleksi PPPK tahun ini.'
    },
    {
      id: 'npc_7',
      nama: 'Tari Kusuma',
      kamar: '302',
      profesi: 'Desainer Grafis / Guru Seni',
      model: 'ArtTeacher.glb',
      betah: 84,
      hubunganPemilik: 86,
      lastChatDay: -21,
      konflikAktif: false,
      aktivitas: 'Ngelamun cari inspirasi di balkon lantai 3',
      spot: 'balkon_3_b',
      anim: 'Idle',
      story: 'Deadline ilustrasi klien luar negeri, kadang ikut terganggu kalau lorong ramai.'
    },
    {
      id: 'npc_8',
      nama: 'Rendy Wijaya',
      kamar: '304',
      profesi: 'Drummer Band & Barista',
      model: 'BandDrummer.glb',
      betah: 80,
      hubunganPemilik: 79,
      lastChatDay: -17,
      konflikAktif: false,
      aktivitas: 'Latihan ketukan jari di kursi lorong lantai 3',
      spot: 'lorong_3_b',
      anim: 'Special',
      story: 'Sering pulang jam 11 malam habis manggung di kafe.'
    },
    {
      id: 'npc_9',
      nama: 'Kevin Sanjaya',
      kamar: '401',
      profesi: 'IT Software Engineer',
      model: 'ItEngineer.glb',
      betah: 90,
      hubunganPemilik: 91,
      lastChatDay: -22,
      konflikAktif: false,
      aktivitas: 'WFH coding di depan layar komputer kamar',
      spot: 'kamar_401',
      anim: 'Idle',
      story: 'Baru saja naik jabatan jadi Senior Backend Engineer!'
    },
    {
      id: 'npc_10',
      nama: 'Clara Wijaya',
      kamar: '402',
      profesi: 'Marketing & Sales Executive',
      model: 'OfficeLady.glb',
      betah: 85,
      hubunganPemilik: 87,
      lastChatDay: -20,
      konflikAktif: false,
      aktivitas: 'Ngerokok/vape sebentar di balkon lantai 4 habis meeting',
      spot: 'balkon_4',
      anim: 'Idle',
      story: 'Target penjualan tercapai, lagi cari vendor katering buat makan-makan kos.'
    },
    {
      id: 'npc_11',
      nama: 'Hendra Gunawan',
      kamar: '403',
      profesi: 'Supervisor Operasional',
      model: 'OfficeManager.glb',
      betah: 88,
      hubunganPemilik: 90,
      lastChatDay: -28,
      konflikAktif: false,
      aktivitas: 'Jalan santai turun tangga menuju parkiran',
      spot: 'tangga_2',
      anim: 'Walk',
      story: 'Penghuni paling senior dan dituakan di kos.'
    }
  ],
  calonPenghuni: [
    {
      id: 'calon_1',
      nama: 'Gilang Ramadhan',
      profesi: 'Mahasiswa Baru Teknik',
      model: 'Schoolboy.glb',
      kamarMinat: '104',
      budget: 900000,
      catatan: 'Sopan, bawa motor matic, hobi main catur.'
    },
    {
      id: 'calon_2',
      nama: 'Ayu Lestari',
      profesi: 'Karyawati Bank (Magang)',
      model: 'OfficeIntern.glb',
      kamarMinat: '404',
      budget: 1500000,
      catatan: 'Rapi, jarang pulang malam, bayar sewa tepat waktu.'
    }
  ],
  izinList: [
    {
      id: 'izin_1',
      npcId: 'npc_andi',
      judul: 'Izin Bawa 2 Teman Kampus Mabar & Ngerjain Skripsi',
      detail: 'Andi (Kamar 303) minta izin bawa 2 teman kuliah sampai jam 21.30 WIB. Catatan: Andrew (Kamar 301) lagi sensitif sama suara berisik.',
      status: 'pending',
      opsi: [
        {
          label: 'Izinkan sampai jam 21.00 + pesan ke Satpam Pak Bambang pantau ketertiban',
          efek: { andiBetah: 6, andrewBetah: -2, log: 'Izin mabar Andi disetujui bersyarat (batas jam 21.00) & diteruskan ke Pos Satpam.' }
        },
        {
          label: 'Tolak izin (suruh pindah ke warkop depan gang)',
          efek: { andiBetah: -8, andrewBetah: 5, log: 'Izin teman Andi ditolak demi ketenangan Lantai 3.' }
        }
      ]
    },
    {
      id: 'izin_2',
      npcId: 'npc_1',
      judul: 'Izin Pulang Malam (Shift Ojol s/d 01.30 WIB)',
      detail: 'Rizky (Kamar 101) ada orderan jarak jauh dan minta gerbang tidak digembok mati. Jika diizinkan, sistem otomatis lapor ke Pos Satpam Pak Bambang.',
      status: 'pending',
      opsi: [
        {
          label: 'Izinkan & Teruskan Laporan ke Satpam Pak Bambang',
          efek: { npcId: 'npc_1', betah: 8, log: 'Izin pulang malam Rizky disetujui. Pos Satpam Pak Bambang mencatat jadwal buka gerbang.' }
        },
        {
          label: 'Tolak (Wajib balik sebelum jam 23.00)',
          efek: { npcId: 'npc_1', betah: -7, log: 'Izin pulang malam Rizky ditolak.' }
        }
      ]
    },
    {
      id: 'izin_3',
      npcId: 'npc_10',
      judul: 'Izin Bawa Pacar Bertamu di Ruang Tamu Bawah (Sore)',
      detail: 'Clara (Kamar 402) izin pacarnya mampir antar makanan di area teras bawah selama 1 jam.',
      status: 'pending',
      opsi: [
        {
          label: 'Izinkan khusus di teras/ruang tamu bawah (Lapor Satpam)',
          efek: { npcId: 'npc_10', betah: 6, log: 'Tamu Clara dicatat di buku tamu Pos Satpam Pak Bambang.' }
        },
        {
          label: 'Tolak tamu luar hari ini',
          efek: { npcId: 'npc_10', betah: -6, log: 'Permohonan tamu Clara ditolak.' }
        }
      ]
    }
  ],
  waGroupMessages: [
    { sender: 'Bagas (Kmr 201)', text: 'Alhamdulillah SK kenaikan golongan turun nih! Malam Minggu besok rencana mau traktir martabak & gorengan di teras bawah ya guys 🙌', time: '15:10' },
    { sender: 'Clara (Kmr 402)', text: 'Wih mantap Mas Bagas! Sekalian patungan es teh jumbo deh biar makin rame makan-makannya 🔥', time: '15:18' },
    { sender: 'Andrew (Kmr 301)', text: 'Selamat Mas Bagas! Btw @Andi kamar 303 tolong suaranya dikecilin dikit ya, mabarnya kedengeran banget sampai kamar sebelah, lagi fokus kerja 🙏', time: '16:12' },
    { sender: 'Andi (Kmr 303)', text: 'Waduh sorry banget Bang Andrew, kelepasan tadi pas lagi war 😅 ini dikecilin volumenya bang.', time: '16:15' }
  ],
  waPrivateChats: {
    npc_andrew: [
      { sender: 'Andrew (Kmr 301)', text: 'Permisi Pak/Bu Kos, saya mau lapor kamar 303 (Andi) tadi berisik banget pas saya lagi rekap laporan. Mohon dibantu tegur ya.', time: '16:14' }
    ],
    npc_andi: [
      { sender: 'Andi (Kmr 303)', text: 'Siang Pak/Bu Kos, maaf tadi sempat agak rame di lantai 3, abis kelar revisi skripsi soalnya.', time: '16:16' }
    ]
  },
  keuangan: {
    pemasukanSewa: 15800000,
    listrikAir: 2350000,
    gajiSatpam: 2200000,
    perawatan: 650000
  }
};
