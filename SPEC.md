# POINT — KOS LIFE
Checkpoint proyek · 2 Desember 2026

Dokumen ini menyimpan keputusan dan progres terakhir proyek KOS LIFE agar pengerjaan bisa dilanjutkan nanti.

## 1. Identitas proyek
- Nama kerja: **KOS LIFE**
- Genre: Life Simulation + Management Simulator
- Platform target: browser Android dan PC
- Mode: single-player; multiplayer tidak direncanakan
- Visual: colorful low-poly 3D, lingkungan Indonesia
- Engine rencana: Three.js
- Bahasa: JavaScript
- Hosting target: Cloudflare Pages
- Database/cloud save tahap lanjutan: Supabase

## 2. Gameplay yang dipilih
- Gameplay **hybrid**: pemain mengelola kos sekaligus mengamati kehidupan penghuni.
- Kontrol **kamera dan menu**, bukan mengendalikan karakter secara langsung.
- NPC bergerak dan beraktivitas otomatis.
- Kamera **fixed** dengan tombol preset, bukan rotasi bebas 360 derajat.
- Interior menggunakan **cutaway**: dinding yang menghalangi pandangan disembunyikan agar isi kamar terlihat.

## 3. Denah bangunan yang dikonfirmasi
- Bangunan memiliki **4 lantai**.
- Setiap lantai memiliki **4 kamar**, total awal **16 kamar**.
- Lorong dan tangga berada di **sisi kiri**.
- Empat kamar berjajar di sisi kanan lorong.
- Pintu kamar menghadap lorong.
- Kamar mandi **mixed**: sebagian kamar mandi dalam dan sebagian kamar mandi luar/bersama.
- Lingkungan Indonesia.
- Area luar: halaman depan, pos satpam, parkiran, akses masuk, pagar, dan lingkungan sekitar.
- Model bangunan mixed, dengan kombinasi area kamar/lorong dan balkon sesuai pengembangan desain.

Catatan: denah masih interpretasi sketsa dan belum memiliki ukuran teknis final. Jangan mengubah posisi lorong/tangga kiri dan susunan empat kamar tanpa konfirmasi pengguna.

## 4. Arah visual yang disukai
Pengguna menyukai referensi visual terakhir: game management kos 3D low-poly colorful dengan tampilan bangunan dari depan.

Elemen yang perlu dipertahankan:
- Kamera utama dari depan, sedikit lebih tinggi agar bangunan dan halaman terlihat.
- Bangunan empat lantai, balkon/railing, pintu dan jendela kamar.
- Tangga di sisi kiri.
- Penghuni/NPC terlihat di balkon, lorong, kamar, dan halaman.
- Pos satpam dan parkiran kendaraan di depan.
- Lingkungan Indonesia: rumah sekitar, pepohonan, jalan, pagar, dan lampu.
- UI simulasi mobile: saldo, jumlah penghuni/kamar, menu pengelolaan, kontrol kamera dan lantai.
- Warna cerah dan ramah; bukan visual realistis gelap atau bentuk kotak polos.

## 5. Sistem kamera
Preset:
1. **Depan** — tampilan utama bangunan dan halaman.
2. **Kiri atas** — memperlihatkan susunan bangunan/kamar.
3. **Samping** — memperlihatkan sisi bangunan dan tangga.
4. **Interior** — melihat kamar dan aktivitas penghuni dengan cutaway.

Kontrol lantai:
- Pilih lantai 1, 2, 3, atau 4.
- Opsi menampilkan semua lantai.
- Tombol reset ke kamera depan.

Cutaway yang diinginkan:
- Hanya dinding yang menghalangi pandangan yang disembunyikan.
- Jangan menghilangkan semua dinding sekaligus.
- Furnitur dan NPC tetap terlihat.
- Idealnya cutaway bekerja per lantai/ruang yang dipilih.

## 6. Fitur gameplay rencana

### Penghuni dan NPC
- NPC memiliki status dan jadwal aktivitas.
- Aktivitas contoh: keluar kamar, duduk di lorong/balkon, pergi ke parkiran, pulang, ngobrol, makan, dan tidur.
- NPC tidak dikendalikan langsung oleh pemain.

### Manajemen kos
- Daftar penghuni.
- Status kamar kosong/terisi.
- Menerima/menolak calon penghuni.
- Mengatur harga sewa.
- Upgrade fasilitas dan perawatan bangunan.

### Ekonomi
- Saldo pemilik kos.
- Pemasukan sewa.
- Pengeluaran listrik, air, dan perawatan.
- Upgrade fasilitas.
- Ringkasan keuntungan.

### UI
Menu: Overview, Penghuni, Kamar, Keuangan, Bangunan, Kamera, Pengaturan.

## 7. Progres prototype
Prototype awal pernah dibuat sebagai project HTML + Three.js prosedural.

Arsip: `KOS-LIFE-3D-Prototype-v0.1.zip`

Fitur yang dimasukkan pada v0.1:
- Bangunan blokout 4 lantai dan 16 kamar.
- Representasi lorong/tangga di sisi kiri.
- Kamar mandi campuran placeholder.
- Pos satpam dan parkiran motor.
- NPC placeholder.
- Preset kamera depan, kiri atas, samping, interior.
- Pemilihan lantai 1–4.
- Toggle cutaway dan tampilkan semua lantai.

Catatan: v0.1 masih prototype geometri sederhana, belum setara referensi visual yang disukai. Detail tangga, susunan pintu, interior, dan logika cutaway masih perlu diperbaiki. Jangan menganggap fitur placeholder sudah sempurna.

## 8. Prioritas development
1. **Bangunan dan denah:** pastikan lorong/tangga kiri, empat kamar berjajar di kanan tiap lantai, pintu menghadap lorong, tangga menghubungkan lantai 1–4, balkon/railing dan fasad depan.
2. **Visual:** tingkatkan blockout menjadi low-poly colorful; tambahkan material, lampu, tanaman, pagar, jalan, lingkungan, pos satpam, dan parkiran.
3. **Kamera/cutaway:** perbaiki preset kamera dan buat cutaway selektif, bukan menyembunyikan seluruh dinding.
4. **Kehidupan kos:** model NPC, animasi, aktivitas harian, UI overview dan manajemen.
5. **Penyimpanan/rilis:** simpan lokal dahulu, Supabase untuk akun/cloud save jika diperlukan, optimasi Android/PC, lalu deploy.

## 9. Aturan menjaga arah proyek
- Jangan mengubah konsep visual yang sudah disukai.
- Jangan mengubah denah empat kamar per lantai, lorong/tangga kiri, dan kamar mandi mixed tanpa persetujuan.
- Jangan menambahkan multiplayer.
- Utamakan prototype bangunan dan kamera sebelum ekonomi/fitur besar.
- Konfirmasikan perubahan desain besar.
- Jika sesi mendekati batas atau akan dihentikan, buat checkpoint `point.md` terbaru agar pengguna bisa menyimpan progres.

## 10. Pesan untuk melanjutkan di chat baru
Lanjutkan proyek KOS LIFE berdasarkan file point.md ini. Pertahankan semua keputusan desain dan visual yang tercatat. Fokus berikutnya adalah memperbaiki prototype 3D agar bangunan empat lantai, empat kamar per lantai, lorong dan tangga kiri, kamar mandi mixed, kamera depan, serta cutaway sesuai sketsa dan referensi visual saya.

MASTER PROMPT KOS LIFE

3D LOW-POLY INDONESIAN LIFE SIMULATION & MANAGEMENT GAME

Bertindaklah sebagai Senior Game Developer, Three.js Engineer, AI Simulation Designer, UI/UX Designer, dan Game Systems Architect.

Buat dan kembangkan game bernama KOS LIFE, sebuah game 3D Life Simulation + Management Simulator yang menggambarkan kehidupan penghuni kos di Indonesia.

Game harus memiliki dunia 3D yang hidup, banyak NPC dengan kepribadian dan kehidupan masing-masing, aktivitas otomatis, pekerjaan, kuliah, hubungan sosial, konflik, percakapan, ekonomi, serta sistem manajemen kos.

Game bukan sekadar dashboard, website biasa, mockup, atau visualisasi bangunan 3D. Game harus benar-benar berfungsi dan memiliki gameplay yang bisa dimainkan.

---

1. IDENTITAS DAN KONSEP GAME

Nama: KOS LIFE

Genre:

- Life Simulation.
- Management Simulator.
- Social Simulation.
- NPC Autonomous Simulation.

Platform:

- Browser Android.
- Browser PC dan laptop.

Mode:

- Single-player.
- Tidak menggunakan multiplayer.

Bahasa:

- Bahasa Indonesia.

Teknologi utama:

- Three.js.
- JavaScript.
- HTML.
- CSS.
- Cloudflare Pages.
- LocalStorage atau IndexedDB untuk penyimpanan lokal.
- Supabase untuk akun dan cloud save pada tahap pengembangan lanjutan.

Pemain berperan sebagai pemilik kos yang mengelola bangunan sekaligus mengamati kehidupan penghuni.

Pemain tidak mengendalikan NPC secara langsung. NPC bergerak, bekerja, berkuliah, bersosialisasi, mengalami masalah, dan membuat keputusan secara otomatis.

Gameplay menggabungkan pengelolaan kos dan simulasi kehidupan penghuni.

2. VISUAL STYLE — COLORFUL LOW-POLY 3D

WAJIB menggunakan tema Colorful Stylized Low-Poly 3D.

Seluruh objek dalam game harus mempunyai gaya visual yang konsisten.

Jangan menggunakan fotorealisme atau karakter manusia realistis.

Karakter NPC

- Model karakter low-poly stylized.
- Proporsi tubuh menarik.
- Wajah memiliki ekspresi sederhana tetapi jelas.
- Rambut dengan banyak variasi.
- Pakaian kasual khas Indonesia.
- Aksesori seperti tas, helm, kacamata, headphone, dan lainnya.
- Perbedaan tinggi badan dan bentuk tubuh.
- Animasi berjalan, duduk, berdiri, tidur, makan, berbicara, dan bekerja.

Jangan menggunakan satu model NPC yang hanya diganti namanya.

Lingkungan

- Bangunan kos low-poly.
- Balkon dengan railing.
- Pintu dan jendela detail.
- Interior kamar lengkap.
- Tangga dan lorong.
- Pos satpam.
- Parkiran motor.
- Jalan lingkungan Indonesia.
- Rumah tetangga.
- Pepohonan dan tanaman.
- Warung atau tempat makan sekitar.
- Kendaraan low-poly.

Lighting

- Day lighting.
- Sunset lighting.
- Warm lighting malam hari.
- Lampu kamar.
- Lampu balkon.
- Lampu jalan.
- Ambient lighting.
- Soft shadows.

Tambahkan pergantian siang, sore, malam, dan cuaca.

Larangan visual

- Jangan membuat bangunan hanya berbentuk kubus.
- Jangan membuat karakter berupa kapsul atau boneka polos.
- Jangan mencampur model realistis dengan low-poly.
- Jangan menggunakan desain generik.
- Jangan membuat seluruh dunia kosong.
- Jangan mengorbankan detail visual hanya demi membuat prototype.

Target visual adalah game simulasi kehidupan 3D low-poly yang colorful, cozy, detail, dan hidup.

3. DESAIN BANGUNAN DAN DENAH KOS

Bangunan utama memiliki:

- 4 lantai.
- 4 kamar per lantai.
- Total 16 kamar.
- Lorong di sisi kiri.
- Tangga di sisi kiri.
- Empat kamar berjajar di sisi kanan lorong.
- Pintu kamar menghadap lorong.
- Kombinasi kamar mandi dalam dan kamar mandi bersama.
- Balkon dan railing.
- Jendela.
- Pencahayaan setiap kamar.

Denah ini merupakan keputusan desain tetap. Jangan mengubah posisi tangga, lorong, dan susunan kamar tanpa persetujuan.

Area luar

- Halaman depan.
- Gerbang masuk.
- Pagar.
- Pos satpam.
- Parkiran motor.
- Tempat duduk.
- Tanaman.
- Tempat sampah.
- Jalan.
- Rumah tetangga.
- Lingkungan sekitar kos.

Area dalam

- Kamar penghuni.
- Lorong.
- Tangga.
- Balkon.
- Kamar mandi.
- Area berkumpul.
- Area laundry.
- Area makan bersama.

Buat bangunan mempunyai detail arsitektur, furnitur, dekorasi, dan pencahayaan yang menarik.

4. KAMERA DAN SISTEM CUTAWAY

Gunakan kamera fixed dengan beberapa preset.

Preset:

1. Depan.
2. Kiri atas.
3. Samping.
4. Interior.

Tambahkan:

- Zoom in.
- Zoom out.
- Reset kamera.
- Pilih lantai 1–4.
- Tampilkan semua lantai.
- Fokus pada NPC tertentu.
- Fokus pada aktivitas tertentu.

Sistem cutaway

Ketika pemain memilih interior:

- Dinding yang menghalangi pandangan disembunyikan secara selektif.
- Jangan menghilangkan seluruh dinding.
- Furnitur harus tetap terlihat.
- NPC tetap terlihat.
- Cutaway bekerja berdasarkan lantai dan ruangan yang dipilih.

5. SISTEM NPC — LIVING WORLD

Ini adalah salah satu fitur paling penting.

Buat NPC sebanyak mungkin sesuai kemampuan performa perangkat.

Jangan membatasi kehidupan game hanya pada 16 karakter statis.

Setiap NPC harus memiliki identitas, kepribadian, aktivitas, jadwal, hubungan, dan cerita sendiri.

Identitas NPC

Setiap NPC memiliki:

- Nama depan.
- Nama belakang.
- Umur.
- Jenis kelamin.
- Avatar.
- Penampilan.
- Nomor kamar.
- Pekerjaan.
- Pendidikan.
- Penghasilan.
- Saldo pribadi.
- Kepribadian.
- Mood.
- Tingkat stres.
- Kebutuhan istirahat.
- Kebutuhan sosial.
- Hubungan keluarga.
- Teman.
- Pasangan.
- Riwayat kejadian.

Database nama

Gunakan nama Indonesia yang bervariasi.

Contoh:
Andrew, Andi, Rizky, Dimas, Salsa, Nadia, Fajar, Reza, Putri, Nabila, Bima, Kevin, Raka, Sinta, Farhan, Alya, Bagas, Citra, Yoga, Dewi, Rian, Maya, Ardi, dan lainnya.

Buat generator nama agar NPC baru tidak terus menggunakan nama yang sama.

Variasi karakter

NPC mempunyai variasi:

- Wajah.
- Rambut.
- Pakaian.
- Warna pakaian.
- Aksesori.
- Tinggi badan.
- Gaya berjalan.
- Animasi.

6. AI NPC DAN AKTIVITAS OTOMATIS

NPC harus memiliki AI berbasis:

- Jadwal harian.
- Kepribadian.
- Kebutuhan.
- Mood.
- Hubungan sosial.
- Pekerjaan.
- Pendidikan.
- Kondisi lingkungan.
- Kejadian acak.

NPC harus mengambil keputusan secara otomatis.

A. Aktivitas balkon

Tambahkan berbagai aktivitas:

- Duduk melamun.
- Bersandar di railing.
- Merokok.
- Menelepon keluarga.
- Mendengarkan musik.
- Membaca buku.
- Melihat jalan.
- Mengobrol.
- Menikmati hujan.
- Duduk sendirian karena sedih.
- Menggunakan laptop.

NPC tidak boleh melakukan satu aktivitas yang sama terus-menerus.

B. Aktivitas nongkrong

NPC bisa:

- Duduk di kursi.
- Duduk di lantai.
- Nongkrong bersama teman.
- Bermain catur.
- Bermain kartu.
- Bermain Ludo.
- Makan bersama.
- Mengobrol.
- Bercanda.
- Berdebat.
- Bertengkar.
- Berdamai.

C. Aktivitas gaming

Buat aktivitas:

- Mabar Ludo.
- Mabar game kartu.
- Game offline bersama.
- Simulasi mabar Mobile Legends.
- Menonton teman bermain.
- Turnamen kecil antarpenghuni.

Tidak harus mengintegrasikan game eksternal. Buat gameplay atau animasi simulasi yang meyakinkan.

D. Aktivitas kamar

- Tidur.
- Bangun.
- Membersihkan kamar.
- Belajar.
- Mengerjakan tugas.
- Menggunakan laptop.
- Bermain game.
- Menonton TV.
- Makan.
- Menelepon.
- Bersiap bekerja.
- Bersiap kuliah.

E. Aktivitas lingkungan

- Pergi membeli makanan.
- Pergi bekerja.
- Pergi kuliah.
- Pulang bekerja.
- Mengendarai motor.
- Menjemput teman.
- Mengobrol dengan satpam.
- Membuang sampah.
- Menerima paket.
- Menyiram tanaman.

Setiap aktivitas harus memiliki animasi dan interaksi yang sesuai.

7. SISTEM PEKERJAAN NPC

NPC mempunyai pekerjaan yang berbeda-beda.

Contoh:

- Driver ojol.
- Kurir.
- PNS.
- Pegawai kantor.
- Guru.
- Barista.
- Karyawan toko.
- Pedagang.
- Freelancer.
- Content creator.
- Teknisi.
- Pengusaha.
- Pekerja paruh waktu.

Setiap NPC mempunyai:

- Jam kerja.
- Hari libur.
- Penghasilan.
- Pengeluaran.
- Jadwal keberangkatan.
- Jadwal kepulangan.
- Kondisi pekerjaan.
- Perkembangan karier.

Story pekerjaan

Contoh kejadian:

- Mendapat promosi jabatan.
- Mendapat bonus.
- Kehilangan pekerjaan.
- Mendapat pekerjaan baru.
- Konflik dengan atasan.
- Terlambat bekerja.
- Mendapat tawaran pekerjaan.
- Mengalami masalah keuangan.

Cerita pekerjaan harus dapat memengaruhi mood, saldo, dan kehidupan NPC.

8. SISTEM PENDIDIKAN DAN KULIAH

NPC dapat menjadi:

- Siswa SMA/SMK.
- Mahasiswa semester awal.
- Mahasiswa semester akhir.
- Mahasiswa yang mengerjakan skripsi.
- Mahasiswa yang sedang ujian.

Aktivitas:

- Berangkat kuliah.
- Belajar.
- Mengerjakan tugas.
- Diskusi kelompok.
- Mengerjakan skripsi.
- Mengikuti ujian.
- Konsultasi dosen.
- Wisuda.

Story:

- Ujian akhir.
- Tugas menumpuk.
- Skripsi ditolak.
- Skripsi disetujui.
- Mendapat beasiswa.
- Kesulitan membayar kuliah.
- Nilai buruk.
- Lulus kuliah.
- Wisuda.

NPC dapat mengalami stres dan perubahan mood berdasarkan hasil pendidikan.

9. HUBUNGAN SOSIAL DAN KELUARGA

Setiap NPC bisa memiliki:

- Teman dekat.
- Teman kerja.
- Teman kuliah.
- Pacar.
- Mantan pacar.
- Keluarga.
- Orang tua.
- Saudara.

Buat hubungan yang berkembang berdasarkan interaksi.

Kejadian sosial

- NPC membawa pacar.
- NPC membawa teman kuliah.
- NPC mengajak teman kerja.
- NPC bertemu teman lama.
- NPC menelepon orang tua.
- NPC kangen keluarga.
- NPC mengalami putus cinta.
- NPC bertengkar dengan pasangan.
- NPC merayakan ulang tahun.
- NPC mengadakan acara kecil.

Tambahkan story emosional:

- Homesick.
- Kesepian.
- Bahagia.
- Cemburu.
- Rindu pasangan.
- Konflik pertemanan.
- Masalah keluarga.
- Kabar baik dari keluarga.

NPC harus mempunyai perkembangan hubungan yang bisa dilihat pemain.

10. SISTEM IZIN PENGHUNI

NPC harus mengikuti aturan kos.

A. Izin membawa tamu

Ketika NPC ingin membawa teman atau pacar:

1. NPC mengajukan permintaan izin.
2. Pemilik kos menerima notifikasi.
3. Pemilik kos dapat menyetujui atau menolak.
4. Jika disetujui, NPC dapat membawa tamu.
5. Satpam menerima informasi pengunjung.
6. Catat nama tamu, penghuni yang dikunjungi, dan waktu kunjungan.

Jika tamu membuat keributan atau mengganggu penghuni lain, sistem dapat menghasilkan komplain.

B. Izin pulang malam

Ketika NPC akan pulang larut malam:

1. NPC mengirim permintaan izin.
2. Pemilik kos menerima notifikasi.
3. Pemilik kos menyetujui atau menolak.
4. Satpam mendapatkan laporan.
5. Ketika NPC pulang, satpam mencatat kepulangannya.

Jika NPC tidak meminta izin:

- Satpam dapat membuat laporan.
- Pemilik kos menerima notifikasi.
- Kepercayaan dan reputasi NPC dapat terpengaruh.

C. Sistem satpam

Satpam memiliki aktivitas:

- Menjaga gerbang.
- Berkeliling.
- Memeriksa tamu.
- Mencatat penghuni yang pulang malam.
- Menerima laporan.
- Mengawasi parkiran.
- Menegur tamu yang mengganggu.

Satpam harus menjadi NPC yang memiliki jadwal dan aktivitas sendiri.

11. SISTEM WHATSAPP

Buat fitur WhatsApp internal dengan desain aplikasi chat modern yang familiar.

WhatsApp menjadi salah satu sistem utama interaksi pemain dengan penghuni.

Percakapan harus berhubungan dengan kejadian di dunia game, bukan pesan acak tanpa konteks.

A. Grup WhatsApp kos

Buat beberapa grup:

- Kos Bahagia.
- Penghuni Lantai 1.
- Penghuni Lantai 2.
- Penghuni Lantai 3.
- Penghuni Lantai 4.

NPC dapat mengirim pesan otomatis.

Contoh:

Andrew (301):
"Kamar 303 berisik banget, tolong kecilin volumenya."

Dimas (201):
"Besok ada yang mau makan bareng nggak?"

Salsa (304):
"Guys, paket aku ada yang lihat?"

Andi (303):
"Maaf, tadi lagi mabar sama temen."

Rizky (302):
"Malam ini ada yang mau main Ludo?"

Nadia (304):
"Ada yang punya catatan kuliah semester 3?"

Andrew (301):
"Besok jangan lupa bersihin area depan ya."

B. Percakapan grup dinamis

NPC dapat:

- Memulai percakapan.
- Membalas pesan.
- Mengirim komplain.
- Mengajak makan bersama.
- Mengajak mabar.
- Membahas kegiatan kos.
- Mengirim pengumuman.
- Membicarakan kejadian tertentu.
- Berdebat.
- Meminta bantuan.

NPC yang membalas harus sesuai kepribadian dan hubungan sosialnya.

C. Chat pribadi

Pemain dapat membuka chat pribadi dengan setiap NPC.

Fitur:

- Daftar kontak penghuni.
- Foto profil.
- Nama dan nomor kamar.
- Status online atau terakhir aktif.
- Riwayat chat.
- Pesan otomatis.
- Pilihan respons pemain.
- Notifikasi pesan baru.

Chat pribadi harus memiliki konteks dan konsekuensi.

12. SISTEM LIMIT CHAT DAN INTERAKSI

Tambahkan sistem frekuensi komunikasi agar tidak semua NPC bisa terus-menerus diajak bicara tanpa batas.

Contoh:

- Interaksi normal memiliki cooldown hingga 15 hari dalam waktu game.
- Beberapa NPC memiliki cooldown berbeda berdasarkan hubungan.
- NPC tertentu dapat dihubungi lebih sering jika mempunyai hubungan dekat.

Namun, sistem limit tidak boleh menghalangi penyelesaian konflik atau masalah penting.

Contohnya:

Andrew kamar 301 mengeluh karena Andi kamar 303 berisik.

Walaupun chat normal dengan Andi sedang cooldown 10 hari, pemain tetap bisa menangani komplain tersebut melalui fitur penanganan konflik.

Sediakan tindakan khusus:

- Mengirim teguran.
- Meminta Andi mengurangi kebisingan.
- Meminta Andrew lebih memaklumi.
- Memediasi keduanya.
- Memberikan peringatan resmi.
- Membuat kesepakatan jam tenang.

Setiap tindakan memiliki konsekuensi.

13. SISTEM KONFLIK DAN MEDIASI

Buat sistem konflik yang dinamis.

Jenis konflik:

- Kamar berisik.
- Tamu mengganggu.
- Parkir sembarangan.
- Barang hilang.
- Sampah tidak dibuang.
- Perselisihan antar penghuni.
- Masalah pembayaran.
- Penggunaan fasilitas bersama.
- Kesalahpahaman.
- Konflik hubungan pribadi.

Contoh skenario Andrew dan Andi

Andrew kamar 301 mengeluhkan Andi kamar 303 yang sering bermain game dengan suara keras.

Andrew mengirim komplain melalui grup WhatsApp.

Pemain mendapatkan notifikasi dan dapat membuka menu konflik.

Contoh pilihan:

Pilihan 1 — Tegur Andi

- Andi merasa ditegur.
- Kebisingan berkurang.
- Andrew merasa didengarkan.
- Hubungan dengan Andi bisa menurun.

Pilihan 2 — Minta Andrew memaklumi

- Andrew mungkin merasa kurang diperhatikan.
- Hubungan dengan Andrew bisa menurun.
- Andi merasa lebih nyaman.
- Jika kebisingan terus terjadi, konflik dapat muncul kembali.

Pilihan 3 — Mediasi keduanya

- Pemilik kos berbicara kepada Andrew dan Andi.
- Keduanya diberi kesempatan menjelaskan.
- Pemain membuat kesepakatan bersama.
- Hubungan keduanya berpotensi membaik.
- Kebisingan dapat dikurangi.
- Tingkat kepercayaan kepada pemilik kos meningkat.

Mediasi kedua penghuni merupakan contoh pilihan dan konsekuensi yang dipilih dalam rancangan game, bukan tindakan yang sudah dilakukan di game aktif.

Sistem konflik harus mempunyai:

- Tingkat keparahan.
- Pihak yang terlibat.
- Penyebab.
- Riwayat.
- Pilihan penyelesaian.
- Konsekuensi.
- Status penyelesaian.

14. SISTEM STORY DAN EVENT DINAMIS

Setiap NPC mempunyai cerita kehidupan.

Jangan hanya membuat event yang sama berulang kali.

Buat event berdasarkan kondisi NPC dan hubungannya.

Contoh story:

Story keluarga

- NPC kangen keluarga.
- Orang tua menelepon.
- Keluarga datang berkunjung.
- NPC mendapat kabar keluarga sakit.
- NPC pulang kampung.

Story pekerjaan

- Mendapat promosi.
- Kehilangan pekerjaan.
- Mendapat bonus.
- Konflik kantor.
- Pindah pekerjaan.

Story pendidikan

- Ujian.
- Skripsi.
- Sidang.
- Wisuda.
- Beasiswa.
- Tugas kelompok.

Story hubungan

- Jatuh cinta.
- Membawa pacar.
- Putus cinta.
- Cemburu.
- Bertengkar.
- Berdamai.

Story kehidupan kos

- Komplain tetangga kamar.
- Kehabisan uang.
- Terlambat membayar sewa.
- Membawa teman.
- Mengadakan acara.
- Membantu penghuni lain.
- Pindah kamar.

Buat sistem event generator yang memperhatikan:

- Kepribadian.
- Riwayat.
- Hubungan.
- Kondisi ekonomi.
- Jadwal.
- Mood.

Hindari event yang tidak masuk akal atau bertentangan dengan keadaan NPC.

15. SISTEM NOTIFIKASI

Dashboard harus memiliki panel notifikasi terbaru.

Jenis notifikasi:

- Permintaan izin tamu.
- Permintaan pulang malam.
- Komplain penghuni.
- Pesan WhatsApp.
- Pembayaran sewa.
- Masalah fasilitas.
- Aktivitas satpam.
- Konflik.
- Story NPC.
- Event harian.

Notifikasi harus bisa dibuka untuk melihat detail dan mengambil tindakan.

16. SISTEM MANAJEMEN KOS

Pemain adalah pemilik kos.

Menu pengelolaan:

- Overview.
- Penghuni.
- Kamar.
- WhatsApp.
- Kegiatan.
- Keuangan.
- Toko kos.
- Laporan.
- Bangunan.
- Pengaturan.

Pengelolaan penghuni

- Daftar penghuni.
- Profil NPC.
- Riwayat aktivitas.
- Status kamar.
- Menerima calon penghuni.
- Menolak calon penghuni.
- Mengeluarkan penghuni sesuai aturan game.
- Memindahkan kamar.
- Melihat hubungan sosial.

Pengelolaan kamar

- Status kosong atau terisi.
- Harga sewa.
- Kondisi kamar.
- Kebersihan.
- Fasilitas.
- Perawatan.

Upgrade

- Wi-Fi.
- Mesin cuci.
- Area nongkrong.
- Kursi balkon.
- CCTV.
- Penerangan.
- Parkiran.
- Fasilitas kamar.
- Area makan bersama.

Upgrade harus mempunyai biaya dan pengaruh terhadap kepuasan penghuni.

17. SISTEM EKONOMI

Buat sistem ekonomi yang berjalan sesuai waktu game.

Pemasukan:

- Uang sewa.
- Biaya fasilitas.
- Pendapatan tambahan.

Pengeluaran:

- Listrik.
- Air.
- Internet.
- Perawatan.
- Kebersihan.
- Gaji satpam.
- Upgrade bangunan.

Tampilkan:

- Saldo pemilik kos.
- Pemasukan.
- Pengeluaran.
- Keuntungan.
- Riwayat transaksi.
- Tagihan penghuni.
- Status pembayaran.

NPC juga memiliki ekonomi pribadi:

- Gaji.
- Uang saku.
- Biaya kuliah.
- Biaya makan.
- Biaya transportasi.
- Pembayaran sewa.

Kondisi keuangan NPC memengaruhi kehidupan dan cerita mereka.

18. SISTEM KEPUASAN DAN REPUTASI

Setiap penghuni mempunyai tingkat kepuasan.

Faktor:

- Kebersihan.
- Keamanan.
- Fasilitas.
- Harga sewa.
- Hubungan antar penghuni.
- Kualitas lingkungan.
- Respons pemilik kos terhadap komplain.

Pemilik kos mempunyai reputasi yang berkembang berdasarkan keputusan.

Reputasi tinggi membantu menarik penghuni baru.

Reputasi rendah dapat membuat penghuni pindah.

19. WAKTU DAN SIMULASI KEHIDUPAN

Buat sistem waktu game:

- Pagi.
- Siang.
- Sore.
- Malam.
- Tengah malam.

Tambahkan:

- Kalender.
- Hari.
- Tanggal.
- Bulan.
- Tahun.
- Pergantian cuaca.
- Siklus siang dan malam.

Pemain dapat mengatur kecepatan waktu:

- Pause.
- Normal.
- 2x.
- 4x.

Aktivitas NPC harus mengikuti waktu game.

Contoh:

- Pagi: berangkat kuliah dan bekerja.
- Siang: bekerja, kuliah, dan aktivitas luar.
- Sore: pulang dan bersantai.
- Malam: nongkrong, belajar, makan, dan mengobrol.
- Tengah malam: sebagian NPC tidur, sebagian masih beraktivitas.

Jangan membuat seluruh NPC mempunyai jadwal yang identik.

20. SISTEM UI DAN DASHBOARD

Gunakan screenshot yang diberikan sebagai referensi komposisi UI.

Header

- Logo KOS LIFE.
- Jam dan tanggal.
- Saldo pemilik kos.
- Mood atau kepuasan kos.
- Tombol prestasi.
- Tombol pengaturan.
- Tombol keluar atau menu utama.

Sidebar

- Beranda.
- Penghuni.
- WhatsApp.
- Kegiatan.
- Toko Kos.
- Laporan.

Panel kanan

- Notifikasi terbaru.
- Permintaan izin.
- Komplain.
- Pengumuman.

Panel bawah kiri

Daftar penghuni dengan avatar, nama, dan nomor kamar.

Panel bawah kanan

Aktivitas hari ini:

- NPC kuliah.
- NPC bekerja.
- NPC ujian.
- NPC mabar.
- NPC menerima tamu.

Cuaca

Tampilkan:

- Ikon cuaca.
- Suhu.
- Kondisi lingkungan.

UI harus modern, bersih, responsif, dan tidak menutupi bangunan secara berlebihan.

21. SISTEM PROFIL NPC

Ketika pemain memilih NPC, tampilkan panel profil.

Isi:

- Avatar.
- Nama.
- Umur.
- Nomor kamar.
- Pekerjaan.
- Pendidikan.
- Mood.
- Saldo.
- Hubungan.
- Teman dekat.
- Riwayat aktivitas.
- Riwayat story.
- Jadwal.
- Status izin.
- Tombol chat pribadi.

Tambahkan pilihan untuk mengikuti NPC dan melihat aktivitasnya.

22. SISTEM PRESTASI

Tambahkan achievement seperti:

- Kos Pertama.
- 16 Kamar Terisi.
- Pemilik Kos Terbaik.
- Tidak Ada Komplain.
- Hubungan Penghuni Harmonis.
- Fasilitas Lengkap.
- Reputasi Tinggi.
- Penghuni Betah.
- Kos Ramai.

Prestasi harus terbuka berdasarkan kondisi nyata dalam gameplay.

23. SISTEM SAVE DAN DATA

Simpan progres game:

- Saldo.
- Bangunan.
- Upgrade.
- Data NPC.
- Identitas NPC.
- Pekerjaan.
- Jadwal.
- Hubungan.
- Story.
- Riwayat chat.
- Konflik.
- Aktivitas.
- Event.
- Status kamar.

Gunakan penyimpanan lokal terlebih dahulu.

Pastikan game dapat dilanjutkan setelah browser ditutup dan dibuka kembali.

Siapkan struktur integrasi Supabase untuk cloud save pada tahap lanjutan.

Jangan menyimpan seluruh state game hanya di variabel sementara.

24. OPTIMASI PERFORMA

Game harus berjalan di Android dan PC.

Gunakan:

- Instancing untuk objek berulang.
- Level of Detail.
- Texture atlas.
- Optimasi shadow.
- Object pooling.
- NPC simulation berbasis jarak kamera.
- Update AI secara bertahap.
- Culling objek yang tidak terlihat.
- Model low-poly dengan jumlah polygon efisien.

NPC yang jauh tetap mempunyai simulasi jadwal dan aktivitas, tetapi tidak harus menjalankan animasi penuh.

Jangan mematikan seluruh simulasi NPC hanya karena mereka tidak terlihat kamera.

Targetkan performa stabil dan responsif.

25. STRUKTUR KODE

Gunakan struktur modular.

Pisahkan:

- Game engine.
- Scene manager.
- Building system.
- Camera system.
- NPC manager.
- NPC AI.
- Animation system.
- Activity system.
- Relationship system.
- Job system.
- Education system.
- Story engine.
- WhatsApp system.
- Permission system.
- Conflict system.
- Economy system.
- Time system.
- Notification system.
- UI manager.
- Save system.

Jangan membuat seluruh game dalam satu file JavaScript yang sulit dikelola.

Gunakan data-driven architecture agar NPC, aktivitas, pekerjaan, dan story dapat ditambahkan tanpa menulis ulang sistem utama.

26. PRIORITAS PENGERJAAN

Kerjakan secara bertahap tetapi hasil setiap tahap harus benar-benar berfungsi.

Tahap 1 — Core 3D

- Bangunan 4 lantai.
- 16 kamar.
- Denah sesuai ketentuan.
- Balkon.
- Lorong dan tangga.
- Area luar.
- Pos satpam.
- Parkiran.
- Kamera preset.
- Cutaway.

Tahap 2 — Visual

- Seluruh objek low-poly.
- Karakter NPC.
- Model bangunan detail.
- Material.
- Lighting.
- Lingkungan.
- Animasi dasar.

Tahap 3 — NPC Life Simulation

- Banyak NPC.
- Generator identitas.
- Jadwal.
- Pekerjaan.
- Pendidikan.
- Aktivitas otomatis.
- Hubungan sosial.

Tahap 4 — Social System

- WhatsApp grup.
- Chat pribadi.
- Tamu.
- Izin pulang malam.
- Satpam.
- Konflik.
- Mediasi.

Tahap 5 — Story System

- Kangen keluarga.
- Promosi pekerjaan.
- Ujian.
- Skripsi.
- Pacaran.
- Pertemanan.
- Konflik penghuni.
- Event dinamis.

Tahap 6 — Management

- Ekonomi.
- Sewa.
- Upgrade.
- Kepuasan.
- Reputasi.
- Prestasi.
- Laporan.

Tahap 7 — Release

- Save system.
- Optimasi Android.
- Optimasi PC.
- Pengujian seluruh fitur.
- Deployment Cloudflare Pages.

27. STANDAR KUALITAS DAN ACCEPTANCE CRITERIA

Jangan menyatakan game selesai jika hanya tampilan depannya yang sudah jadi.

Game harus memenuhi hal berikut:

1. Bangunan 4 lantai dan 16 kamar dapat dilihat.
2. Kamera dapat berpindah preset.
3. Pemain dapat memilih lantai.
4. Cutaway bekerja.
5. NPC mempunyai model dan nama berbeda.
6. NPC dapat menjalankan aktivitas otomatis.
7. NPC mempunyai jadwal.
8. NPC dapat bekerja dan kuliah.
9. NPC dapat berinteraksi satu sama lain.
10. NPC dapat memiliki hubungan sosial.
11. NPC dapat membawa tamu melalui sistem izin.
12. NPC dapat mengajukan izin pulang malam.
13. Satpam menerima laporan.
14. WhatsApp grup dapat menampilkan percakapan dinamis.
15. Chat pribadi dapat digunakan.
16. Sistem cooldown chat berjalan.
17. Komplain dapat ditangani.
18. Pilihan konflik mempunyai konsekuensi.
19. Story NPC berkembang.
20. Ekonomi kos berjalan.
21. Data dapat disimpan dan dimuat kembali.
22. Game dapat dimainkan melalui browser Android dan PC.

Jika ada fitur yang belum selesai, tampilkan sebagai fitur yang belum tersedia. Jangan membuat tombol palsu yang tidak melakukan apa-apa.

28. INSTRUKSI AKHIR

Prioritaskan kualitas simulasi kehidupan NPC.

KOS LIFE harus terasa seperti sebuah kos sungguhan di Indonesia yang penghuninya memiliki kehidupan masing-masing.

Pemain harus bisa membuka game dan melihat:

- Ada penghuni yang sedang bekerja.
- Ada yang sedang kuliah.
- Ada yang melamun di balkon.
- Ada yang merokok di balkon.
- Ada yang bermain catur.
- Ada yang mabar.
- Ada yang membawa pacar.
- Ada yang sedang bertengkar.
- Ada yang sedang belajar.
- Ada yang menelepon keluarga.
- Ada yang sedang mengerjakan skripsi.
- Ada yang sedang mengobrol di WhatsApp.
- Ada yang sedang meminta izin pulang malam.
- Ada yang mendapat promosi pekerjaan.
- Ada yang sedang mengalami masalah kehidupan.

Semua kejadian tersebut harus muncul secara dinamis berdasarkan sistem simulasi, bukan hanya animasi yang dipaksakan.

Jangan membuat semua NPC melakukan aktivitas yang sama.

Jangan membuat seluruh penghuni hanya berdiri atau berjalan tanpa tujuan.

Jangan mengurangi konsep menjadi sekadar game manajemen kamar.

KOS LIFE adalah simulasi kehidupan sosial penghuni kos dengan dunia low-poly 3D yang hidup, dinamis, dan memiliki cerita.

Mulai implementasi berdasarkan prioritas pengembangan. Pertahankan seluruh keputusan desain yang telah ditentukan. Jangan menghapus fitur penting demi mempercepat pembuatan prototype.

Hasil akhir harus berupa project game web 3D yang memiliki source code lengkap, modular, dapat dijalankan, dan siap dikembangkan lebih lanjut.