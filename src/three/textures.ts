import * as THREE from 'three';

export interface ProceduralTextures {
  courtyardTile: THREE.CanvasTexture;
  grass: THREE.CanvasTexture;
  wood: THREE.CanvasTexture;
  classroomFloor: THREE.CanvasTexture;
  chalkboard: THREE.CanvasTexture;
  gateBanner: THREE.CanvasTexture;
  honestySign: THREE.CanvasTexture;
  homeRug: THREE.CanvasTexture;
  contactShadow: THREE.CanvasTexture;
}

function configureColorTexture(
  canvas: HTMLCanvasElement,
  maxAniso: number,
  repeatX = 1,
  repeatY = 1,
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  if (repeatX !== 1 || repeatY !== 1) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
  tex.needsUpdate = true;
  return tex;
}

export function createProceduralTextures(maxAniso: number): ProceduralTextures {
  // 1. Courtyard stone paving
  const tileCanvas = document.createElement('canvas');
  tileCanvas.width = 512;
  tileCanvas.height = 512;
  const tCtx = tileCanvas.getContext('2d')!;
  tCtx.fillStyle = '#d6d3cb';
  tCtx.fillRect(0, 0, 512, 512);
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 4; col++) {
      const shade = (row + col) % 2 === 0 ? '#e3dfd7' : '#d2cec4';
      tCtx.fillStyle = shade;
      tCtx.fillRect(col * 128 + 4, row * 128 + 4, 120, 120);
      tCtx.strokeStyle = '#b9b4a8';
      tCtx.lineWidth = 2;
      tCtx.strokeRect(col * 128 + 4, row * 128 + 4, 120, 120);
    }
  }
  const courtyardTile = configureColorTexture(tileCanvas, maxAniso, 6, 6);

  // 2. Stylized park grass
  const grassCanvas = document.createElement('canvas');
  grassCanvas.width = 512;
  grassCanvas.height = 512;
  const gCtx = grassCanvas.getContext('2d')!;
  gCtx.fillStyle = '#4c8c58';
  gCtx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 900; i++) {
    gCtx.fillStyle = i % 3 === 0 ? '#5ea168' : i % 3 === 1 ? '#3f7a4a' : '#6cb275';
    gCtx.fillRect((i * 73) % 512, (i * 137) % 512, 6, 12);
  }
  const grass = configureColorTexture(grassCanvas, maxAniso, 12, 12);

  // 3. Warm wood grain
  const woodCanvas = document.createElement('canvas');
  woodCanvas.width = 512;
  woodCanvas.height = 512;
  const wCtx = woodCanvas.getContext('2d')!;
  wCtx.fillStyle = '#9c6b43';
  wCtx.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 8) {
    wCtx.fillStyle = y % 16 === 0 ? 'rgba(65,38,18,0.16)' : 'rgba(220,175,130,0.08)';
    wCtx.fillRect(0, y, 512, 4);
  }
  const wood = configureColorTexture(woodCanvas, maxAniso, 1, 1);

  // 4. Classroom ceramic floor
  const floorCanvas = document.createElement('canvas');
  floorCanvas.width = 512;
  floorCanvas.height = 512;
  const fCtx = floorCanvas.getContext('2d')!;
  fCtx.fillStyle = '#ece9e2';
  fCtx.fillRect(0, 0, 512, 512);
  fCtx.strokeStyle = '#d4cfc4';
  fCtx.lineWidth = 4;
  for (let i = 0; i <= 512; i += 128) {
    fCtx.beginPath();
    fCtx.moveTo(i, 0);
    fCtx.lineTo(i, 512);
    fCtx.stroke();
    fCtx.beginPath();
    fCtx.moveTo(0, i);
    fCtx.lineTo(512, i);
    fCtx.stroke();
  }
  const classroomFloor = configureColorTexture(floorCanvas, maxAniso, 4, 4);

  // 5. Classroom green chalkboard
  const boardCanvas = document.createElement('canvas');
  boardCanvas.width = 1024;
  boardCanvas.height = 512;
  const bCtx = boardCanvas.getContext('2d')!;
  bCtx.fillStyle = '#1d4d3b';
  bCtx.fillRect(0, 0, 1024, 512);
  bCtx.fillStyle = 'rgba(255,255,255,0.04)';
  for (let i = 0; i < 120; i++) {
    bCtx.fillRect((i * 89) % 1024, (i * 53) % 512, 60, 8);
  }
  bCtx.fillStyle = '#fef3c7';
  bCtx.font = 'bold 42px sans-serif';
  bCtx.textAlign = 'center';
  bCtx.fillText('MISI INTEGRITAS · PAI KELAS VIII', 512, 110);
  bCtx.strokeStyle = '#fbbf24';
  bCtx.lineWidth = 3;
  bCtx.beginPath();
  bCtx.moveTo(180, 140);
  bCtx.lineTo(844, 140);
  bCtx.stroke();
  bCtx.fillStyle = '#f8fafc';
  bCtx.font = 'bold 34px sans-serif';
  bCtx.fillText('JUJUR (Shiddiq)  +  AMANAH  +  TANGGUNG JAWAB', 512, 235);
  bCtx.fillStyle = '#a7f3d0';
  bCtx.font = '28px sans-serif';
  bCtx.fillText('“Satu Hati, Satu Lisan, Satu Tindakan — Saat Dilihat & Sendirian”', 512, 315);
  bCtx.fillStyle = '#fde68a';
  bCtx.font = '26px sans-serif';
  bCtx.fillText('QS. An-Nisa’ [4]: 58  ·  QS. At-Taubah [9]: 119', 512, 405);
  const chalkboard = configureColorTexture(boardCanvas, maxAniso);

  // 6. School gate sign
  const gateCanvas = document.createElement('canvas');
  gateCanvas.width = 1024;
  gateCanvas.height = 256;
  const gtCtx = gateCanvas.getContext('2d')!;
  gtCtx.fillStyle = '#0f3d3e';
  gtCtx.fillRect(0, 0, 1024, 256);
  gtCtx.strokeStyle = '#f59e0b';
  gtCtx.lineWidth = 10;
  gtCtx.strokeRect(14, 14, 996, 228);
  gtCtx.fillStyle = '#fef3c7';
  gtCtx.font = 'bold 64px sans-serif';
  gtCtx.textAlign = 'center';
  gtCtx.fillText('SMP HARAPAN · ZONA INTEGRITAS', 512, 125);
  gtCtx.fillStyle = '#99f6e4';
  gtCtx.font = '32px sans-serif';
  gtCtx.fillText('Amanah dalam Tindakan · Jujur dalam Perkataan', 512, 195);
  const gateBanner = configureColorTexture(gateCanvas, maxAniso);

  // 7. Honesty canteen sign
  const honCanvas = document.createElement('canvas');
  honCanvas.width = 768;
  honCanvas.height = 256;
  const hCtx = honCanvas.getContext('2d')!;
  hCtx.fillStyle = '#065f46';
  hCtx.fillRect(0, 0, 768, 256);
  hCtx.strokeStyle = '#fcd34d';
  hCtx.lineWidth = 8;
  hCtx.strokeRect(12, 12, 744, 232);
  hCtx.fillStyle = '#ffffff';
  hCtx.font = 'bold 54px sans-serif';
  hCtx.textAlign = 'center';
  hCtx.fillText('KANTIN KEJUJURAN', 384, 118);
  hCtx.fillStyle = '#fde68a';
  hCtx.font = '28px sans-serif';
  hCtx.fillText('Ambil Secukupnya · Bayar Sesuai Hati Nurani', 384, 185);
  const honestySign = configureColorTexture(honCanvas, maxAniso);

  // 8. Home woven rug
  const rugCanvas = document.createElement('canvas');
  rugCanvas.width = 512;
  rugCanvas.height = 512;
  const rCtx = rugCanvas.getContext('2d')!;
  rCtx.fillStyle = '#1e3a5f';
  rCtx.fillRect(0, 0, 512, 512);
  rCtx.strokeStyle = '#d97706';
  rCtx.lineWidth = 22;
  rCtx.strokeRect(24, 24, 464, 464);
  rCtx.strokeStyle = '#93c5fd';
  rCtx.lineWidth = 6;
  rCtx.strokeRect(58, 58, 396, 396);
  rCtx.fillStyle = '#264b78';
  rCtx.fillRect(96, 96, 320, 320);
  const homeRug = configureColorTexture(rugCanvas, maxAniso);

  // 9. Soft radial contact shadow
  const shCanvas = document.createElement('canvas');
  shCanvas.width = 256;
  shCanvas.height = 256;
  const sCtx = shCanvas.getContext('2d')!;
  const grad = sCtx.createRadialGradient(128, 128, 12, 128, 128, 122);
  grad.addColorStop(0, 'rgba(15, 23, 42, 0.55)');
  grad.addColorStop(0.55, 'rgba(15, 23, 42, 0.22)');
  grad.addColorStop(1, 'rgba(15, 23, 42, 0)');
  sCtx.fillStyle = grad;
  sCtx.fillRect(0, 0, 256, 256);
  const contactShadow = configureColorTexture(shCanvas, maxAniso);

  return {
    courtyardTile,
    grass,
    wood,
    classroomFloor,
    chalkboard,
    gateBanner,
    honestySign,
    homeRug,
    contactShadow,
  };
}
