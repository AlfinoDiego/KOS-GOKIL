import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { INITIAL_STATE } from './data.js';

const state = JSON.parse(JSON.stringify(INITIAL_STATE));
let activeWaTarget = 'group';

const container = document.getElementById('canvas-container');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x8fd3f4);
scene.fog = new THREE.FogExp2(0x8fd3f4, 0.0085);

const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 250);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
container.appendChild(renderer.domElement);

const hemiLight = new THREE.HemisphereLight(0xffffff, 0x6b8e23, 0.95);
hemiLight.position.set(0, 30, 0);
scene.add(hemiLight);

const dirLight = new THREE.DirectionalLight(0xfff5e4, 1.35);
dirLight.position.set(18, 32, 22);
dirLight.castShadow = true;
dirLight.shadow.mapSize.set(2048, 2048);
dirLight.shadow.camera.near = 2;
dirLight.shadow.camera.far = 90;
const d = 24;
dirLight.shadow.camera.left = -d;
dirLight.shadow.camera.right = d;
dirLight.shadow.camera.top = d;
dirLight.shadow.camera.bottom = -d;
scene.add(dirLight);

const CAM_PRESETS = {
  front: { pos: new THREE.Vector3(0, 11.5, 29), look: new THREE.Vector3(0, 6.2, 0) },
  topLeft: { pos: new THREE.Vector3(-22, 21, 23), look: new THREE.Vector3(0, 5.5, 0) },
  side: { pos: new THREE.Vector3(-25, 9.5, 6), look: new THREE.Vector3(-2, 6.0, 0) },
  interior: { pos: new THREE.Vector3(2.2, 7.2, 16.5), look: new THREE.Vector3(2.2, 6.2, 0) }
};

let targetCamPos = CAM_PRESETS.front.pos.clone();
let targetCamLook = CAM_PRESETS.front.look.clone();
const currentCamLook = CAM_PRESETS.front.look.clone();
camera.position.copy(targetCamPos);

const floorGroups = { 1: new THREE.Group(), 2: new THREE.Group(), 3: new THREE.Group(), 4: new THREE.Group() };
const frontWallMeshes = [];
Object.values(floorGroups).forEach((g) => scene.add(g));

function buildEnvironment() {
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(140, 140),
    new THREE.MeshStandardMaterial({ color: 0x7cb342, roughness: 0.9 })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  const yard = new THREE.Mesh(
    new THREE.BoxGeometry(24, 0.12, 16),
    new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.85 })
  );
  yard.position.set(0, 0.06, 6);
  yard.receiveShadow = true;
  scene.add(yard);

  const road = new THREE.Mesh(
    new THREE.BoxGeometry(120, 0.14, 7),
    new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.9 })
  );
  road.position.set(0, 0.07, 18.5);
  road.receiveShadow = true;
  scene.add(road);

  const fenceMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc });
  const ironMat = new THREE.MeshStandardMaterial({ color: 0x0f172a });
  const leftFence = new THREE.Mesh(new THREE.BoxGeometry(9.5, 1.5, 0.25), fenceMat);
  leftFence.position.set(-7.2, 0.75, 14);
  leftFence.castShadow = true;
  scene.add(leftFence);

  const rightFence = new THREE.Mesh(new THREE.BoxGeometry(7.5, 1.5, 0.25), fenceMat);
  rightFence.position.set(8.2, 0.75, 14);
  rightFence.castShadow = true;
  scene.add(rightFence);

  const gate = new THREE.Mesh(new THREE.BoxGeometry(4.2, 1.45, 0.15), ironMat);
  gate.position.set(1.2, 0.72, 14);
  scene.add(gate);

  const posGroup = new THREE.Group();
  const posBase = new THREE.Mesh(
    new THREE.BoxGeometry(2.6, 2.3, 2.4),
    new THREE.MeshStandardMaterial({ color: 0xfef08a })
  );
  posBase.position.y = 1.15;
  posBase.castShadow = true;
  posGroup.add(posBase);

  const posRoof = new THREE.Mesh(
    new THREE.ConeGeometry(2.1, 1.0, 4),
    new THREE.MeshStandardMaterial({ color: 0xdc2626 })
  );
  posRoof.position.y = 2.8;
  posRoof.rotation.y = Math.PI / 4;
  posGroup.add(posRoof);
  posGroup.position.set(-9.5, 0, 11.5);
  scene.add(posGroup);

  const canopyRoof = new THREE.Mesh(
    new THREE.BoxGeometry(5.5, 0.15, 4.2),
    new THREE.MeshStandardMaterial({ color: 0x0284c7 })
  );
  canopyRoof.position.set(8.2, 2.5, 9.5);
  canopyRoof.castShadow = true;
  scene.add(canopyRoof);

  [[-2.5, -1.8], [2.5, -1.8], [-2.5, 1.8], [2.5, 1.8]].forEach(([dx, dz]) => {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 2.5), ironMat);
    pole.position.set(8.2 + dx, 1.25, 9.5 + dz);
    scene.add(pole);
  });

  const floorHeight = 3.1;
  const totalWidth = 18.4;
  const depth = 6.4;
  const wallColors = [0xfef3c7, 0xe0f2fe, 0xdcfce7, 0xffedd5];

  for (let f = 1; f <= 4; f++) {
    const fg = floorGroups[f];
    const yBase = (f - 1) * floorHeight + 0.15;

    const slab = new THREE.Mesh(
      new THREE.BoxGeometry(totalWidth, 0.25, depth + 1.4),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0 })
    );
    slab.position.set(0, yBase, 0.5);
    slab.receiveShadow = true;
    slab.castShadow = true;
    fg.add(slab);

    const backWall = new THREE.Mesh(
      new THREE.BoxGeometry(totalWidth, floorHeight - 0.25, 0.25),
      new THREE.MeshStandardMaterial({ color: wallColors[f - 1] })
    );
    backWall.position.set(0, yBase + floorHeight / 2, -depth / 2);
    backWall.receiveShadow = true;
    fg.add(backWall);

    const rightWall = new THREE.Mesh(
      new THREE.BoxGeometry(0.25, floorHeight - 0.25, depth),
      new THREE.MeshStandardMaterial({ color: wallColors[f - 1] })
    );
    rightWall.position.set(totalWidth / 2, yBase + floorHeight / 2, 0);
    fg.add(rightWall);

    const stairBlock = new THREE.Mesh(
      new THREE.BoxGeometry(3.4, 0.22, 2.2),
      new THREE.MeshStandardMaterial({ color: 0xf97316 })
    );
    stairBlock.position.set(-7.3, yBase + floorHeight * 0.45, -1.2);
    stairBlock.rotation.z = 0.42;
    fg.add(stairBlock);

    const roomWidth = 3.45;
    for (let r = 0; r < 4; r++) {
      const rx = -3.1 + r * roomWidth;

      const divider = new THREE.Mesh(
        new THREE.BoxGeometry(0.18, floorHeight - 0.25, depth - 0.2),
        new THREE.MeshStandardMaterial({ color: 0xf8fafc })
      );
      divider.position.set(rx - roomWidth / 2, yBase + floorHeight / 2, 0);
      fg.add(divider);

      const frontFacade = new THREE.Group();
      const wallFront = new THREE.Mesh(
        new THREE.BoxGeometry(roomWidth - 0.18, floorHeight - 0.3, 0.2),
        new THREE.MeshStandardMaterial({ color: wallColors[f - 1] })
      );
      wallFront.position.set(rx, yBase + floorHeight / 2, depth / 2 - 0.2);

      const door = new THREE.Mesh(
        new THREE.BoxGeometry(0.95, 2.05, 0.24),
        new THREE.MeshStandardMaterial({ color: 0x92400e })
      );
      door.position.set(rx - 0.85, yBase + 1.05, depth / 2 - 0.18);

      const win = new THREE.Mesh(
        new THREE.BoxGeometry(1.15, 1.05, 0.24),
        new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.2 })
      );
      win.position.set(rx + 0.65, yBase + 1.55, depth / 2 - 0.18);

      frontFacade.add(wallFront, door, win);
      fg.add(frontFacade);
      frontWallMeshes.push(frontFacade);
    }

    const rail = new THREE.Mesh(
      new THREE.BoxGeometry(totalWidth, 0.95, 0.12),
      new THREE.MeshStandardMaterial({ color: 0x0ea5e9, transparent: true, opacity: 0.65 })
    );
    rail.position.set(0, yBase + 0.55, depth / 2 + 1.1);
    fg.add(rail);
  }

  const roof = new THREE.Mesh(
    new THREE.ConeGeometry(13.8, 3.2, 4),
    new THREE.MeshStandardMaterial({ color: 0xc2410c, roughness: 0.8 })
  );
  roof.position.set(0, 4 * floorHeight + 1.7, 0.2);
  roof.rotation.y = Math.PI / 4;
  roof.castShadow = true;
  scene.add(roof);

  [[-18, -3, 0xfde68a], [18, -2, 0xbae6fd], [-19, 8, 0xfecdd3]].forEach(([nx, nz, col]) => {
    const house = new THREE.Mesh(new THREE.BoxGeometry(7, 4.2, 6), new THREE.MeshStandardMaterial({ color: col }));
    house.position.set(nx, 2.1, nz);
    house.castShadow = true;
    const hRoof = new THREE.Mesh(new THREE.ConeGeometry(5.5, 2.2, 4), new THREE.MeshStandardMaterial({ color: 0xb91c1c }));
    hRoof.position.set(nx, 5.3, nz);
    hRoof.rotation.y = Math.PI / 4;
    scene.add(house, hRoof);
  });
}

const loader = new GLTFLoader();
const mixers = [];
const npcActors = [];

function loadNormalizedGLB(path, targetHeight, pos, rotY = 0, parent = scene) {
  return new Promise((resolve) => {
    loader.load(
      path,
      (gltf) => {
        const model = gltf.scene;
        const box = new THREE.Box3().setFromObject(model);
        const h = Math.max(box.max.y - box.min.y, 0.01);
        model.scale.multiplyScalar(targetHeight / h);

        const newBox = new THREE.Box3().setFromObject(model);
        model.position.set(pos.x, pos.y - newBox.min.y, pos.z);
        model.rotation.y = rotY;
        model.traverse((c) => {
          if (c.isMesh) {
            c.castShadow = true;
            c.receiveShadow = true;
          }
        });
        parent.add(model);
        resolve({ model, animations: gltf.animations });
      },
      undefined,
      () => resolve(null)
    );
  });
}

const SPOT_COORDS = {
  balkon_1: { x: -2.5, y: 0.28, z: 3.8, floor: 1, rot: 0 },
  halaman_catur: { x: -4.2, y: 0.12, z: 8.2, floor: 1, rot: 1.4 },
  lorong_1: { x: 3.2, y: 0.28, z: 3.7, floor: 1, rot: -0.4 },
  balkon_2: { x: -2.0, y: 3.38, z: 3.8, floor: 2, rot: 0 },
  kamar_202: { x: 0.3, y: 3.38, z: 0.2, floor: 2, rot: 0.3 },
  kamar_203: { x: 3.8, y: 3.38, z: 0.2, floor: 2, rot: 3.14 },
  balkon_3: { x: -3.1, y: 6.48, z: 3.8, floor: 3, rot: 0.2 },
  lorong_3: { x: 3.6, y: 6.48, z: 3.7, floor: 3, rot: -0.5 },
  balkon_3_b: { x: 0.4, y: 6.48, z: 3.8, floor: 3, rot: 0 },
  lorong_3_b: { x: 6.8, y: 6.48, z: 3.7, floor: 3, rot: -0.3 },
  kamar_401: { x: -3.1, y: 9.58, z: 0.2, floor: 4, rot: 3.14 },
  balkon_4: { x: 0.5, y: 9.58, z: 3.8, floor: 4, rot: 0 },
  tangga_2: { x: -7.2, y: 3.5, z: 1.5, floor: 2, rot: 0.5 }
};

async function populateWorld() {
  const progressFill = document.getElementById('progress-fill');
  const loadingText = document.getElementById('loading-text');

  await loadNormalizedGLB('assets/sedan-746Q-ZYYC.glb', 1.45, { x: 8.2, y: 0.12, z: 9.5 }, Math.PI / 2);
  const trees = [
    ['assets/TreeHigh001.glb', 5.8, -14, 12],
    ['assets/TreeHigh002.glb', 6.2, 14, 11],
    ['assets/TreeMed001.glb', 4.2, -13, -5],
    ['assets/TreeMed002.glb', 4.5, 14, -4],
    ['assets/Bush001.glb', 1.1, -11, 13.5],
    ['assets/Bush002.glb', 1.1, 12, 13.5]
  ];
  for (const [file, h, x, z] of trees) {
    await loadNormalizedGLB(file, h, { x, y: 0, z }, Math.random() * 6);
  }
  progressFill.style.width = '35%';
  loadingText.textContent = 'Menata furnitur kamar kos...';

  for (let f = 1; f <= 4; f++) {
    const yBase = (f - 1) * 3.1 + 0.28;
    for (let r = 0; r < 4; r++) {
      const rx = -3.1 + r * 3.45;
      await loadNormalizedGLB('assets/furniture-bits-bed_single_A.glb', 0.75, { x: rx - 0.85, y: yBase, z: -1.6 }, 0, floorGroups[f]);
      await loadNormalizedGLB('assets/writing-desk-and-chair.glb', 0.95, { x: rx + 0.85, y: yBase, z: -1.7 }, Math.PI, floorGroups[f]);
    }
  }
  progressFill.style.width = '65%';
  loadingText.textContent = 'Menghadirkan Satpam & 13 Penghuni Kos...';

  const satpam = await loadNormalizedGLB('assets/SecurityGuard.glb', 1.72, { x: -8.2, y: 0.12, z: 11.8 }, 0.3);
  if (satpam && satpam.animations.length) {
    const m = new THREE.AnimationMixer(satpam.model);
    const clip = THREE.AnimationClip.findByName(satpam.animations, 'Idle') || satpam.animations[0];
    if (clip) m.clipAction(clip).play();
    mixers.push(m);
  }

  for (const npc of state.npcs) {
    const sc = SPOT_COORDS[npc.spot] || SPOT_COORDS.balkon_1;
    const res = await loadNormalizedGLB(`assets/${npc.model}`, 1.65, sc, sc.rot, floorGroups[sc.floor]);
    if (res) {
      let mixer = null;
      if (res.animations.length) {
        mixer = new THREE.AnimationMixer(res.model);
        const clip =
          THREE.AnimationClip.findByName(res.animations, npc.anim) ||
          THREE.AnimationClip.findByName(res.animations, 'Idle') ||
          res.animations[0];
        if (clip) mixer.clipAction(clip).play();
        mixers.push(mixer);
      }
      npcActors.push({ npc, model: res.model, baseX: sc.x, phase: Math.random() * 6 });
    }
  }

  await loadNormalizedGLB('assets/Schoolboy.glb', 1.62, { x: 4.4, y: 6.48, z: 3.7 }, -1.8, floorGroups[3]);
  await loadNormalizedGLB('assets/HomeroomTeacher.glb', 1.65, { x: -3.2, y: 0.12, z: 8.2 }, -1.4);

  progressFill.style.width = '100%';
  setTimeout(() => {
    document.getElementById('loading-screen').classList.add('fade-out');
  }, 350);
}

function addLog(text, type = 'normal') {
  const list = document.getElementById('activity-log');
  const item = document.createElement('div');
  item.className = `activity-item ${type}`;
  const hh = String(state.hour).padStart(2, '0');
  const mm = String(Math.floor(state.minute)).padStart(2, '0');
  item.innerHTML = `<div class="activity-time">${hh}:${mm} WIB</div><div>${text}</div>`;
  list.prepend(item);
  if (list.children.length > 25) list.removeChild(list.lastChild);
}

function showToast(msg) {
  const area = document.getElementById('notif-toast-area');
  const el = document.createElement('div');
  el.className = 'toast-card';
  el.textContent = msg;
  area.appendChild(el);
  setTimeout(() => el.remove(), 4500);
}

function formatRp(num) {
  return 'Rp ' + num.toLocaleString('id-ID');
}

function updateHUD() {
  document.getElementById('hud-saldo').textContent = formatRp(state.saldo);
  const filled = state.kamar.filter((k) => k.penghuniId).length;
  document.getElementById('hud-occupancy').textContent = `${filled}/${state.kamar.length} Kamar`;

  const avgBetah = Math.round(state.npcs.reduce((a, b) => a + b.betah, 0) / state.npcs.length);
  document.getElementById('hud-betah').textContent = `${avgBetah}% Betah`;

  document.getElementById('hud-day').textContent = `Hari ${state.day}`;
  const hh = String(state.hour).padStart(2, '0');
  const mm = String(Math.floor(state.minute)).padStart(2, '0');
  document.getElementById('hud-clock').textContent = `${hh}:${mm}`;

  let period = 'Pagi';
  if (state.hour >= 11 && state.hour < 15) period = 'Siang';
  else if (state.hour >= 15 && state.hour < 18) period = 'Sore';
  else if (state.hour >= 18 || state.hour < 5) period = 'Malam';
  document.getElementById('hud-period').textContent = period;

  const pendingIzin = state.izinList.filter((i) => i.status === 'pending').length;
  document.getElementById('izin-badge').textContent = pendingIzin;
}

function applyFloorAndCutaway() {
  for (let f = 1; f <= 4; f++) {
    floorGroups[f].visible = state.activeFloor === 'all' || Number(state.activeFloor) === f;
  }
  frontWallMeshes.forEach((mesh) => {
    mesh.visible = !state.cutaway;
  });
}

const drawerOverlay = document.getElementById('drawer-overlay');
const drawerTitle = document.getElementById('drawer-title');
const drawerContent = document.getElementById('drawer-content');

function openDrawer(tab) {
  drawerOverlay.classList.remove('hidden');
  document.querySelectorAll('.nav-btn').forEach((b) => b.classList.toggle('active', b.dataset.tab === tab));

  if (tab === 'overview') {
    drawerTitle.textContent = '📊 Ringkasan Operasional KOS LIFE';
    const avgBetah = Math.round(state.npcs.reduce((a, b) => a + b.betah, 0) / state.npcs.length);
    drawerContent.innerHTML = `
      <div class="grid-4" style="margin-bottom:14px;">
        <div class="card"><h4>Saldo Kas</h4><p class="meta-text"><strong>${formatRp(state.saldo)}</strong></p></div>
        <div class="card"><h4>Hunian Aktif</h4><p class="meta-text"><strong>${state.npcs.length} Penghuni</strong> (16 Kamar)</p></div>
        <div class="card"><h4>Indeks Betah</h4><p class="meta-text"><strong>${avgBetah}%</strong> (Kondisi Kondusif)</p></div>
        <div class="card"><h4>Keamanan</h4><p class="meta-text"><strong>${state.satpamName}</strong> (Pos Gerbang)</p></div>
      </div>
      <div class="card">
        <h4>🔥 Highlight Kejadian Kos Hari Ini</h4>
        <p class="meta-text" style="margin-top:6px;">
          • <strong>Konflik Lantai 3:</strong> Andrew (Kamar 301) komplain suara mabar ML/Ludo dari kamar Andi (Kamar 303). Cek tab <strong>WhatsApp</strong> untuk mediasi atau kirim pesan pribadi!<br/>
          • <strong>Kabar Bahagia:</strong> Bagas (Kamar 201) naik golongan PNS & Kevin (Kamar 401) naik jabatan Senior Engineer — anak kos rencana makan-makan di teras bawah.<br/>
          • <strong>Pos Satpam:</strong> Ada 3 permohonan izin penghuni (pulang malam ojol, teman skripsi, dan tamu pacar) yang menunggu keputusan pemilik kos.
        </p>
      </div>
    `;
  } else if (tab === 'penghuni') {
    drawerTitle.textContent = `👥 Daftar Penghuni Kos (${state.npcs.length} Orang)`;
    drawerContent.innerHTML = `<div class="grid-2">${state.npcs
      .map((n) => {
        const diff = state.day - n.lastChatDay;
        const canChat = diff >= 15 || n.konflikAktif;
        return `
        <div class="card">
          <h4>${n.nama} <span class="tag">Kamar ${n.kamar}</span></h4>
          <div class="meta-text"><strong>Profesi:</strong> ${n.profesi}</div>
          <div class="meta-text"><strong>Aktivitas:</strong> ${n.aktivitas}</div>
          <div class="meta-text"><strong>Cerita:</strong> <em>"${n.story}"</em></div>
          <div style="margin-top:6px;">
            <span class="tag ${n.betah >= 80 ? 'green' : 'amber'}">Betah: ${n.betah}%</span>
            <span class="tag ${canChat ? 'green' : 'red'}">${
          n.konflikAktif
            ? '⚠️ Jalur Konflik Aktif (Bisa Chat)'
            : canChat
            ? '💬 Chat Pribadi Siap'
            : `⏳ Cooldown Chat (${15 - diff} hari lagi)`
        }</span>
          </div>
          <button class="action-btn" onclick="window.jumpToChat('${n.id}')">Buka Chat WA</button>
        </div>`;
      })
      .join('')}</div>`;
  } else if (tab === 'kamar') {
    drawerTitle.textContent = '🚪 Manajemen 16 Kamar & Calon Penyewa';
    const calonHtml = state.calonPenghuni
      .map(
        (c) => `
      <div class="card" style="background:#fffbeb; border-color:#fde68a;">
        <h4>Calon Penghuni: ${c.nama} <span class="tag amber">Minat Kamar ${c.kamarMinat}</span></h4>
        <p class="meta-text">${c.profesi} • Sewa ${formatRp(c.budget)}/bln<br/>Catatan: ${c.catatan}</p>
        <button class="action-btn green" onclick="window.terimaCalon('${c.id}')">Terima Masuk Kos</button>
      </div>`
      )
      .join('');

    const roomsHtml = state.kamar
      .map((k) => {
        const penghuni = state.npcs.find((n) => n.id === k.penghuniId);
        return `
        <div class="card">
          <h4>Kamar ${k.id} (Lt ${k.floor}) <span class="tag ${penghuni ? 'green' : 'amber'}">${
          penghuni ? penghuni.nama : 'KOSONG'
        }</span></h4>
          <p class="meta-text">${k.kmDalam ? '🚿 KM Dalam' : '🚽 KM Luar'} • ${k.fasilitas}<br/>Tarif: <strong>${formatRp(
          k.harga
        )}/bln</strong></p>
        </div>`;
      })
      .join('');

    drawerContent.innerHTML = `
      ${calonHtml ? `<h4 style="margin-bottom:8px;">📩 Pendaftar Kamar Baru</h4><div class="grid-2" style="margin-bottom:14px;">${calonHtml}</div>` : ''}
      <h4 style="margin-bottom:8px;">🏢 Denah Kamar Lantai 1 – 4</h4>
      <div class="grid-4">${roomsHtml}</div>
    `;
  } else if (tab === 'whatsapp') {
    renderWhatsAppDrawer();
  } else if (tab === 'izin') {
    drawerTitle.textContent = '📋 Sistem Perizinan Kos & Laporan Pos Satpam';
    drawerContent.innerHTML = `<div class="grid-2">${state.izinList
      .map((iz) => {
        if (iz.status !== 'pending') {
          return `<div class="card"><h4>${iz.judul} <span class="tag green">Selesai Diproses</span></h4><p class="meta-text">${iz.detail}</p></div>`;
        }
        return `
        <div class="card">
          <h4>${iz.judul} <span class="tag amber">Menunggu Izin</span></h4>
          <p class="meta-text" style="margin:6px 0;">${iz.detail}</p>
          ${iz.opsi
            .map(
              (op, idx) =>
                `<button class="action-btn ${idx === 0 ? 'green' : 'slate'}" onclick="window.resolveIzin('${iz.id}', ${idx})">${op.label}</button>`
            )
            .join('')}
        </div>`;
      })
      .join('')}</div>`;
  } else if (tab === 'keuangan') {
    drawerTitle.textContent = '💸 Laporan Keuangan Bulanan Kos';
    const k = state.keuangan;
    const profit = k.pemasukanSewa - (k.listrikAir + k.gajiSatpam + k.perawatan);
    drawerContent.innerHTML = `
      <div class="grid-2">
        <div class="card">
          <h4>Pemasukan Sewa Kamar</h4>
          <p class="meta-text" style="font-size:18px; color:#15803d; font-weight:800; margin-top:6px;">+ ${formatRp(k.pemasukanSewa)}</p>
        </div>
        <div class="card">
          <h4>Total Pengeluaran Operasional</h4>
          <p class="meta-text" style="margin-top:6px;">
            • Listrik & Air PAM: ${formatRp(k.listrikAir)}<br/>
            • Gaji Satpam (${state.satpamName}): ${formatRp(k.gajiSatpam)}<br/>
            • Perawatan & Kebersihan: ${formatRp(k.perawatan)}
          </p>
        </div>
      </div>
      <div class="card" style="margin-top:12px; background:#f0fdf4;">
        <h4>Estimasi Laba Bersih Bulanan: <span style="color:#15803d;">${formatRp(profit)}</span></h4>
      </div>
    `;
  } else if (tab === 'bangunan') {
    drawerTitle.textContent = '🏗️ Upgrade Fasilitas & Perawatan Bangunan';
    drawerContent.innerHTML = `
      <div class="grid-2">
        <div class="card">
          <h4>📶 Upgrade WiFi Mesh Lantai 1–4</h4>
          <p class="meta-text">Mengurangi lag saat anak kos mabar & WFH. Menaikkan kenyamanan semua penghuni +5%.</p>
          <button class="action-btn green" onclick="window.upgradeKos('WiFi Mesh', 1200000, 5)">Pasang (Rp 1.200.000)</button>
        </div>
        <div class="card">
          <h4>🪑 Tambah Meja Catur & Gazebo Teras</h4>
          <p class="meta-text">Area nongkrong & makan-makan bersama penghuni. Menaikkan kenyamanan +4%.</p>
          <button class="action-btn green" onclick="window.upgradeKos('Gazebo & Meja Catur', 1500000, 4)">Bangun (Rp 1.500.000)</button>
        </div>
      </div>
    `;
  }
}

function renderWhatsAppDrawer() {
  drawerTitle.textContent = '💬 WhatsApp Kos — Grup & Chat Pribadi Penghuni';

  const sidebarItems = [
    `<div class="wa-chat-item ${activeWaTarget === 'group' ? 'active' : ''}" onclick="window.selectWaChat('group')">
      <strong>🏠 Grup Penghuni KOS LIFE</strong><br/>
      <span style="font-size:11px; color:#475569;">Info makan-makan & keluhan kamar</span>
    </div>`,
    ...state.npcs.map((n) => {
      const diff = state.day - n.lastChatDay;
      const unlocked = diff >= 15 || n.konflikAktif;
      return `
      <div class="wa-chat-item ${activeWaTarget === n.id ? 'active' : ''}" onclick="window.selectWaChat('${n.id}')">
        <strong>${n.nama} (Kmr ${n.kamar})</strong><br/>
        <span style="font-size:11px; color:${unlocked ? '#15803d' : '#b45309'};">
          ${n.konflikAktif ? '⚠️ Konflik Lantai 3 (Akses Terbuka)' : unlocked ? '✅ Siap Chat (15 Hari)' : `⏳ Limit ${15 - diff} hari lagi`}
        </span>
      </div>`;
    })
  ].join('');

  let headerTitle = '🏠 Grup Penghuni KOS LIFE (14 Anggota)';
  let messages = [];
  let choicesHtml = '';

  if (activeWaTarget === 'group') {
    messages = state.waGroupMessages;
    choicesHtml = `
      <button class="choice-btn" onclick="window.sendGroupReply('Terima kasih infonya guys! Untuk acara makan-makan Minggu malam saya bantu tambahin minuman & snack di teras bawah ya 🍹')">
        🎉 Balas Grup: Ikut dukung makan-makan anak kos (+4% Betah semua penghuni)
      </button>
      <button class="choice-btn" onclick="window.sendGroupReply('Perhatian semuanya, mohon tetap jaga ketenangan di atas jam 21.00 WIB ya agar yang istirahat dan lembur tetap nyaman 🙏')">
        📢 Balas Grup: Ingatkan aturan jam tenang kos
      </button>
    `;
  } else {
    const npc = state.npcs.find((n) => n.id === activeWaTarget);
    headerTitle = `${npc.nama} — Kamar ${npc.kamar} (${npc.profesi})`;
    messages = state.waPrivateChats[npc.id] || [
      { sender: npc.nama, text: `Halo Pak/Bu Kos, ada yang bisa saya bantu? (${npc.aktivitas})`, time: 'Hari ini' }
    ];

    const diff = state.day - npc.lastChatDay;
    const unlocked = diff >= 15 || npc.konflikAktif;

    if (!unlocked) {
      choicesHtml = `<div class="meta-text" style="color:#b45309;">⏳ <strong>Fitur Chat Pribadi dalam masa jeda (Cooldown 15 Hari).</strong><br/>Petunjuk: Kamu baru bisa mengirim teguran/obrolan pribadi lagi <strong>${15 - diff} hari</strong> ke depan, kecuali penghuni tersebut terlibat laporan konflik aktif!</div>`;
    } else if (npc.id === 'npc_andi' || npc.id === 'npc_andrew') {
      choicesHtml = `
        <div style="font-size:11px; font-weight:700; color:#0369a1; margin-bottom:3px;">
          💡 Jalur Konflik Lantai 3 Aktif (Abaikan Cooldown 15 Hari):
        </div>
        <button class="choice-btn" onclick="window.handleConflictChoice('mediasi')">
          🤝 <strong>Mediasi Keduanya:</strong> Ajak Andrew (301) & Andi (303) ngobrol baik-baik + sepakati jam tenang mulai 21.00 WIB (Andrew +5% Betah, Andi +3% Betah)
        </button>
        <button class="choice-btn" onclick="window.handleConflictChoice('tegur_andi')">
          ⚠️ <strong>Tegur Keras Andi (303):</strong> Minta Andi stop mabar rame di kamar (Andrew +7% Betah, Andi -8% Betah)
        </button>
        <button class="choice-btn" onclick="window.handleConflictChoice('suruh_andrew_maklum')">
          😅 <strong>Suruh Andrew (301) Maklumi:</strong> Minta Andrew pakai earphone dan maklumi anak skripsi (Andi +5% Betah, Andrew -10% Betah)
        </button>
      `;
    } else {
      choicesHtml = `
        <button class="choice-btn" onclick="window.sendPrivateGeneral('${npc.id}', 'Halo ${npc.nama}, semangat ya aktivitasnya hari ini! Kalau ada kendala fasilitas kamar kabari saja.', 5)">
          😊 Sapa & Tanyakan Kabar (+5% Betah, reset cooldown 15 hari)
        </button>
        <button class="choice-btn" onclick="window.sendPrivateGeneral('${npc.id}', 'Halo ${npc.nama}, sekadar mengingatkan untuk menjaga kebersihan dan ketertiban area kos ya.', -2)">
          📋 Beri Pengingat Tata Tertib (-2% Betah, reset cooldown 15 hari)
        </button>
      `;
    }
  }

  drawerContent.innerHTML = `
    <div class="wa-layout">
      <div class="wa-sidebar">${sidebarItems}</div>
      <div class="wa-main">
        <div class="wa-topbar">
          <span>${headerTitle}</span>
          <span style="font-size:11px; opacity:0.85;">Online</span>
        </div>
        <div class="wa-messages">
          ${messages
            .map(
              (m) => `
            <div class="bubble ${m.owner ? 'owner' : ''}">
              <div class="bubble-sender">${m.sender}</div>
              <div>${m.text}</div>
            </div>`
            )
            .join('')}
        </div>
        <div class="wa-choices">${choicesHtml}</div>
      </div>
    </div>
  `;
}

window.selectWaChat = (targetId) => {
  activeWaTarget = targetId;
  renderWhatsAppDrawer();
};

window.jumpToChat = (npcId) => {
  activeWaTarget = npcId;
  openDrawer('whatsapp');
};

window.sendGroupReply = (text) => {
  state.waGroupMessages.push({ sender: 'Pemilik Kos (Anda)', text, time: 'Baru saja', owner: true });
  state.npcs.forEach((n) => (n.betah = Math.min(100, n.betah + 3)));
  addLog('Pemilik kos membalas obrolan di Grup WhatsApp penghuni.');
  updateHUD();
  renderWhatsAppDrawer();
};

window.handleConflictChoice = (mode) => {
  const andrew = state.npcs.find((n) => n.id === 'npc_andrew');
  const andi = state.npcs.find((n) => n.id === 'npc_andi');

  if (mode === 'mediasi') {
    andrew.betah = Math.min(100, andrew.betah + 5);
    andi.betah = Math.min(100, andi.betah + 3);
    state.waGroupMessages.push({
      sender: 'Pemilik Kos (Anda)',
      text: 'Saya sudah bicara dengan Andrew (301) & Andi (303). Disepakati mabar boleh sampai jam 21.00 WIB dengan volume wajar ya. Terima kasih pengertiannya!',
      time: 'Baru saja',
      owner: true
    });
    addLog('Konflik Kamar 301 & 303 selesai dimediasi dengan damai.');
  } else if (mode === 'tegur_andi') {
    andrew.betah = Math.min(100, andrew.betah + 7);
    andi.betah = Math.max(20, andi.betah - 8);
    state.waPrivateChats.npc_andi.push({
      sender: 'Pemilik Kos (Anda)',
      text: 'Andi, tolong jangan berisik mabar di kamar ya, sangat mengganggu kamar sebelah.',
      time: 'Baru saja',
      owner: true
    });
    addLog('Pemilik kos menegur Andi (303). Andrew puas, namun kenyamanan Andi turun.', 'warn');
  } else if (mode === 'suruh_andrew_maklum') {
    andrew.betah = Math.max(20, andrew.betah - 10);
    andi.betah = Math.min(100, andi.betah + 5);
    state.waPrivateChats.npc_andrew.push({
      sender: 'Pemilik Kos (Anda)',
      text: 'Mas Andrew mohon dimaklumi ya, anak mahasiswa lagi suntuk skripsi. Bisa pakai headset dulu sementara.',
      time: 'Baru saja',
      owner: true
    });
    addLog('Pemilik kos meminta Andrew maklum. Betah Andrew turun -10%!', 'drama');
  }

  andrew.konflikAktif = false;
  andi.konflikAktif = false;
  andrew.lastChatDay = state.day;
  andi.lastChatDay = state.day;
  document.getElementById('wa-badge').textContent = '0';
  updateHUD();
  renderWhatsAppDrawer();
};

window.sendPrivateGeneral = (npcId, text, deltaBetah) => {
  const npc = state.npcs.find((n) => n.id === npcId);
  if (!state.waPrivateChats[npcId]) state.waPrivateChats[npcId] = [];
  state.waPrivateChats[npcId].push({ sender: 'Pemilik Kos (Anda)', text, time: 'Baru saja', owner: true });
  npc.betah = Math.max(10, Math.min(100, npc.betah + deltaBetah));
  npc.lastChatDay = state.day;
  addLog(`Chat pribadi terkirim ke ${npc.nama} (Kamar ${npc.kamar}).`);
  updateHUD();
  renderWhatsAppDrawer();
};

window.resolveIzin = (izinId, optionIdx) => {
  const iz = state.izinList.find((i) => i.id === izinId);
  if (!iz || iz.status !== 'pending') return;
  const chosen = iz.opsi[optionIdx];
  iz.status = 'done';

  if (chosen.efek.andiBetah !== undefined) {
    const andi = state.npcs.find((n) => n.id === 'npc_andi');
    const andrew = state.npcs.find((n) => n.id === 'npc_andrew');
    andi.betah = Math.max(10, Math.min(100, andi.betah + chosen.efek.andiBetah));
    andrew.betah = Math.max(10, Math.min(100, andrew.betah + chosen.efek.andrewBetah));
  } else if (chosen.efek.npcId) {
    const target = state.npcs.find((n) => n.id === chosen.efek.npcId);
    if (target) target.betah = Math.max(10, Math.min(100, target.betah + chosen.efek.betah));
  }

  addLog(chosen.efek.log, optionIdx === 0 ? 'normal' : 'warn');
  showToast('📋 ' + chosen.efek.log);
  updateHUD();
  openDrawer('izin');
};

window.terimaCalon = (calonId) => {
  const idx = state.calonPenghuni.findIndex((c) => c.id === calonId);
  if (idx === -1) return;
  const calon = state.calonPenghuni[idx];
  const kamar = state.kamar.find((k) => k.id === calon.kamarMinat);
  if (!kamar || kamar.penghuniId) return;

  const newId = 'npc_new_' + Date.now();
  kamar.penghuniId = newId;
  state.saldo += calon.budget;
  state.npcs.push({
    id: newId,
    nama: calon.nama,
    kamar: calon.kamarMinat,
    profesi: calon.profesi,
    model: calon.model,
    betah: 90,
    hubunganPemilik: 85,
    lastChatDay: state.day,
    konflikAktif: false,
    aktivitas: 'Baru pindahan merapikan barang di kamar',
    spot: 'balkon_1',
    anim: 'Idle',
    story: calon.catatan
  });
  state.calonPenghuni.splice(idx, 1);
  addLog(`${calon.nama} resmi masuk Kamar ${calon.kamarMinat} (+${formatRp(calon.budget)}).`);
  showToast(`🎉 ${calon.nama} menempati Kamar ${calon.kamarMinat}!`);
  updateHUD();
  openDrawer('kamar');
};

window.upgradeKos = (namaItem, biaya, bonusBetah) => {
  if (state.saldo < biaya) {
    showToast('❌ Saldo kas tidak mencukupi!');
    return;
  }
  state.saldo -= biaya;
  state.npcs.forEach((n) => (n.betah = Math.min(100, n.betah + bonusBetah)));
  addLog(`Upgrade ${namaItem} selesai! Semua penghuni +${bonusBetah}% Betah.`);
  showToast(`✅ ${namaItem} berhasil dipasang!`);
  updateHUD();
};

document.querySelectorAll('.cam-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.cam-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const preset = CAM_PRESETS[btn.dataset.cam];
    if (preset) {
      targetCamPos.copy(preset.pos);
      targetCamLook.copy(preset.look);
    }
  });
});

document.querySelectorAll('.floor-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.floor-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    state.activeFloor = btn.dataset.floor;
    applyFloorAndCutaway();
  });
});

document.getElementById('toggle-cutaway').addEventListener('change', (e) => {
  state.cutaway = e.target.checked;
  applyFloorAndCutaway();
});

document.getElementById('btn-reset-cam').addEventListener('click', () => {
  targetCamPos.copy(CAM_PRESETS.front.pos);
  targetCamLook.copy(CAM_PRESETS.front.look);
  state.activeFloor = 'all';
  document.querySelectorAll('.floor-btn').forEach((b) => b.classList.toggle('active', b.dataset.floor === 'all'));
  document.querySelectorAll('.cam-btn').forEach((b) => b.classList.toggle('active', b.dataset.cam === 'front'));
  applyFloorAndCutaway();
});

document.querySelectorAll('.speed-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.speed-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    state.speed = Number(btn.dataset.speed);
  });
});

document.querySelectorAll('.nav-btn').forEach((btn) => {
  btn.addEventListener('click', () => openDrawer(btn.dataset.tab));
});

document.getElementById('close-drawer').addEventListener('click', () => {
  drawerOverlay.classList.add('hidden');
});

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

const clock = new THREE.Clock();
let simAccumulator = 0;

function animate() {
  requestAnimationFrame(animate);
  const delta = clock.getDelta();
  const elapsed = clock.getElapsedTime();

  camera.position.lerp(targetCamPos, 0.08);
  currentCamLook.lerp(targetCamLook, 0.08);
  camera.lookAt(currentCamLook);

  mixers.forEach((m) => m.update(delta));

  npcActors.forEach((actor) => {
    actor.model.position.x = actor.baseX + Math.sin(elapsed * 0.8 + actor.phase) * 0.18;
  });

  if (state.speed > 0) {
    simAccumulator += delta * state.speed * 4;
    if (simAccumulator >= 1) {
      state.minute += Math.floor(simAccumulator);
      simAccumulator %= 1;
      if (state.minute >= 60) {
        state.minute = 0;
        state.hour += 1;
        if (state.hour >= 24) {
          state.hour = 0;
          state.day += 1;
          addLog(`Memasuki Hari ke-${state.day} di KOS LIFE.`);
        }
      }
      updateHUD();
    }
  }

  renderer.render(scene, camera);
}

buildEnvironment();
applyFloorAndCutaway();
updateHUD();
addLog('Pos Satpam Pak Bambang aktif memantau gerbang & parkiran.');
addLog('Andrew (Kmr 301) mengirim keluhan di WhatsApp terkait suara mabar Andi (Kmr 303).', 'drama');
addLog('Rizky (Kmr 101) mengajukan izin pulang malam shift ojol.', 'warn');
populateWorld();
animate();
