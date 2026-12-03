# KOS LIFE v0.2
Prototype playable Three.js, UI Indonesia, 4 lantai × 4 kamar. 

## Deploy Vercel dari HP
1. Ekstrak ZIP. Upload isi folder kos-life ke repository GitHub (package.json harus di root).
2. Masuk vercel.com, Add New Project, import repository.
3. Framework Vite, build `npm run build`, output `dist`, install `npm install`. Deploy.

Lokal: Node.js 20+, `npm install`, `npm run dev`. Tidak perlu API key. Save tersimpan di localStorage browser.

## Status
Core 3D prosedural, preset kamera, pilihan lantai, cutaway fasad, NPC dasar, jadwal, event, chat simulasi, izin/mediasi, ekonomi, upgrade, save. Ini bukan versi final. Belum ada pathfinding tangga, animasi duduk/tidur detail, tamu fisik, cuaca dinamis, grup per lantai, sistem keluarga/romansa mendalam, cloud save, instancing/LOD lengkap, atau aset visual setara screenshot. Denah lorong kiri masih interpretasi dengan balkon depan sebagai akses tambahan. Upgrade memengaruhi mood, belum mengubah semua model. Pengujian browser Android belum dilakukan.
