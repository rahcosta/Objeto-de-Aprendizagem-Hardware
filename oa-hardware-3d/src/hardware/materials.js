import * as THREE from 'three';

export const PALETTE = {
  skyTop: 0xa9c8e5,
  skyHorizon: 0xb9d3ec,
  grass: 0x66b03d,
  treeCanopyA: 0x4b9630,
  treeCanopyB: 0x3b7d24,
  treeTrunk: 0x6e4427,
  cloud: 0xf0f4f8,
  desk: 0x895935,
  deskEdge: 0x73492a,
  pot: 0xb4532a,
  caseBody: 0x2a2f32,
  caseInterior: 0x202326,
  glass: 0x1a2026,
  pcb: 0x233027,
  aluminum: 0x8f969c,
  aluminumDark: 0x63696f,
  gold: 0xeab308,
  cableYellow: 0xfacc15,
  darkPlastic: 0x1e2022,
  ramHeatspreader: 0x26292d,
  keycap: 0xd9dde2,
  mouseWhite: 0xeff2f6,
  cyan: 0x38bdf8,
  orange: 0xfb923c,
  greenOk: 0x22c55e,
  redErr: 0xef4444
};

export function createSkyGradientTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 16;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  grad.addColorStop(0.0, '#9fc2e3');
  grad.addColorStop(0.45, '#a9c8e5');
  grad.addColorStop(0.75, '#b9d3ec');
  grad.addColorStop(1.0, '#cce0f3');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createPcbTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 640;
  const ctx = canvas.getContext('2d');

  // Base PCB verde escura
  ctx.fillStyle = '#233027';
  ctx.fillRect(0, 0, 512, 640);

  // Trilhas ortogonais verdes sutis
  ctx.strokeStyle = '#33593b';
  ctx.lineWidth = 2;
  const lines = [
    [40, 80, 220, 80, 220, 240],
    [60, 110, 200, 110, 200, 260],
    [130, 40, 130, 320, 390, 320],
    [150, 40, 150, 300, 390, 300],
    [290, 160, 440, 160, 440, 290],
    [310, 180, 420, 180, 420, 270],
    [90, 380, 340, 380, 340, 520],
    [110, 400, 320, 400, 320, 540],
    [70, 450, 260, 450, 260, 590],
    [400, 360, 400, 560, 470, 560],
    [220, 340, 220, 510, 160, 510]
  ];

  for (const pts of lines) {
    ctx.beginPath();
    ctx.moveTo(pts[0], pts[1]);
    for (let i = 2; i < pts.length; i += 2) {
      ctx.lineTo(pts[i], pts[i + 1]);
    }
    ctx.stroke();
  }

  // Pequenas vias e pontos de solda dourados
  ctx.fillStyle = '#b9932f';
  const holes = [
    [24, 24], [256, 24], [488, 24],
    [24, 320], [488, 320],
    [24, 616], [256, 616], [488, 616]
  ];
  for (const [x, y] of holes) {
    ctx.beginPath();
    ctx.arc(x, y, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#111827';
    ctx.beginPath();
    ctx.arc(x, y, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#b9932f';
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function createMonitorScreenController() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 576;
  const ctx = canvas.getContext('2d');
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;

  let currentMode = 'bios';

  function drawRoundedRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    ctx.closePath();
  }

  function render(mode = currentMode) {
    currentMode = mode;

    if (mode === 'off') {
      ctx.fillStyle = '#0f141a';
      ctx.fillRect(0, 0, 1024, 576);
      ctx.fillStyle = '#1f2937';
      ctx.font = '600 22px "Segoe UI", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Sem sinal de vídeo (PC desligado)', 512, 294);
      texture.needsUpdate = true;
      return;
    }

    if (mode === 'no-signal') {
      ctx.fillStyle = '#121822';
      ctx.fillRect(0, 0, 1024, 576);
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 4;
      drawRoundedRect(262, 188, 500, 200, 18);
      ctx.stroke();
      ctx.fillStyle = '#fca5a5';
      ctx.font = '700 32px "Segoe UI", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('SEM SINAL NO MONITOR', 512, 272);
      ctx.fillStyle = '#cbd5e1';
      ctx.font = '500 21px "Segoe UI", system-ui, sans-serif';
      ctx.fillText('Cabo conectado na saída errada (Placa-mãe)', 512, 322);
      texture.needsUpdate = true;
      return;
    }

    if (mode === 'os') {
      const grad = ctx.createLinearGradient(0, 0, 1024, 576);
      grad.addColorStop(0, '#132436');
      grad.addColorStop(1, '#1e3a5f');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 1024, 576);

      ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
      drawRoundedRect(182, 118, 660, 340, 22);
      ctx.fill();

      ctx.fillStyle = '#f8fafc';
      ctx.textAlign = 'center';
      ctx.font = '700 38px "Segoe UI", system-ui, sans-serif';
      ctx.fillText('Sistema operacional pronto', 512, 226);

      ctx.fillStyle = '#94a3b8';
      ctx.font = '500 22px "Segoe UI", system-ui, sans-serif';
      ctx.fillText('CPU, RAM Dual Channel, SSD M.2 e GPU operacionais', 512, 278);

      // Barra 100%
      ctx.fillStyle = '#0f172a';
      drawRoundedRect(292, 326, 440, 26, 13);
      ctx.fill();
      const barGrad = ctx.createLinearGradient(292, 0, 732, 0);
      barGrad.addColorStop(0, '#38bdf8');
      barGrad.addColorStop(1, '#22c55e');
      ctx.fillStyle = barGrad;
      drawRoundedRect(292, 326, 440, 26, 13);
      ctx.fill();

      ctx.fillStyle = '#38bdf8';
      ctx.font = '700 22px "Segoe UI", system-ui, sans-serif';
      ctx.fillText('100%', 512, 396);
      texture.needsUpdate = true;
      return;
    }

    // Padrão 'bios': fiel ao frame_148.jpg do vídeo
    ctx.fillStyle = '#1f2b39';
    ctx.fillRect(0, 0, 1024, 576);

    ctx.fillStyle = '#f8fafc';
    ctx.textAlign = 'center';
    ctx.font = '800 32px "Segoe UI", system-ui, sans-serif';
    ctx.fillText('BIOS • MODO AVANÇADO', 512, 58);

    // Linha ciano abaixo do cabeçalho
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(0, 82, 1024, 3);

    // Painéis laterais discretos
    ctx.fillStyle = '#94a3b8';
    ctx.textAlign = 'left';
    ctx.font = '600 18px "Segoe UI", system-ui, sans-serif';
    ctx.fillText('CPU TEMP: 39 °C', 32, 152);
    ctx.fillText('FAN: 1240 RPM', 32, 186);

    ctx.textAlign = 'right';
    ctx.fillText('BOOT: SSD M.2', 992, 152);
    ctx.fillText('VÍDEO: PCIe x16', 992, 186);

    // Card central
    ctx.fillStyle = '#283545';
    drawRoundedRect(236, 114, 552, 420, 22);
    ctx.fill();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '700 22px "Segoe UI", system-ui, sans-serif';
    ctx.fillText('MEMÓRIA', 512, 166);

    ctx.fillStyle = '#ffffff';
    ctx.font = '800 30px "Segoe UI", system-ui, sans-serif';
    ctx.fillText('PERFIL XMP / EXPO', 512, 218);

    // Toggle ON verde brilhante
    ctx.fillStyle = '#4ade80';
    drawRoundedRect(416, 250, 192, 86, 43);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(563, 293, 35, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#4ade80';
    ctx.font = '800 20px "Segoe UI", system-ui, sans-serif';
    ctx.fillText('ON', 512, 366);

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '700 20px "Segoe UI", system-ui, sans-serif';
    ctx.fillText('VELOCIDADE DA MEMÓRIA', 512, 412);

    ctx.fillStyle = '#ffffff';
    ctx.font = '800 46px "Segoe UI", system-ui, sans-serif';
    ctx.fillText('6000 MT/s', 512, 466);

    // Barra gradiente ciano -> amarelo
    ctx.fillStyle = '#151e29';
    drawRoundedRect(286, 488, 452, 22, 11);
    ctx.fill();
    const gradBar = ctx.createLinearGradient(286, 0, 738, 0);
    gradBar.addColorStop(0, '#38bdf8');
    gradBar.addColorStop(1, '#facc15');
    ctx.fillStyle = gradBar;
    drawRoundedRect(286, 488, 392, 22, 11);
    ctx.fill();

    texture.needsUpdate = true;
  }

  render('bios');
  return { texture, render, getMode: () => currentMode };
}

export function createSharedMaterials() {
  const pcbTex = createPcbTexture();

  return {
    caseBody: new THREE.MeshStandardMaterial({
      color: PALETTE.caseBody,
      roughness: 0.55,
      metalness: 0.25
    }),
    caseInterior: new THREE.MeshStandardMaterial({
      color: PALETTE.caseInterior,
      roughness: 0.65,
      metalness: 0.2
    }),
    glass: new THREE.MeshPhysicalMaterial({
      color: PALETTE.glass,
      transparent: true,
      opacity: 0.24,
      roughness: 0.12,
      metalness: 0.1,
      depthWrite: false
    }),
    pcb: new THREE.MeshStandardMaterial({
      map: pcbTex,
      roughness: 0.62,
      metalness: 0.1
    }),
    pcbPlain: new THREE.MeshStandardMaterial({
      color: PALETTE.pcb,
      roughness: 0.62,
      metalness: 0.1
    }),
    aluminum: new THREE.MeshStandardMaterial({
      color: PALETTE.aluminum,
      roughness: 0.35,
      metalness: 0.65
    }),
    aluminumDark: new THREE.MeshStandardMaterial({
      color: PALETTE.aluminumDark,
      roughness: 0.4,
      metalness: 0.6
    }),
    gold: new THREE.MeshStandardMaterial({
      color: PALETTE.gold,
      roughness: 0.28,
      metalness: 0.78
    }),
    cableYellow: new THREE.MeshStandardMaterial({
      color: PALETTE.cableYellow,
      roughness: 0.42,
      metalness: 0.08
    }),
    darkPlastic: new THREE.MeshStandardMaterial({
      color: PALETTE.darkPlastic,
      roughness: 0.6,
      metalness: 0.15
    }),
    ramHeatspreader: new THREE.MeshStandardMaterial({
      color: PALETTE.ramHeatspreader,
      roughness: 0.48,
      metalness: 0.32
    }),
    whiteLabel: new THREE.MeshStandardMaterial({
      color: 0xe5e7eb,
      roughness: 0.7,
      metalness: 0.05
    }),
    slotGrey: new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      roughness: 0.55,
      metalness: 0.1
    }),
    thermalPaste: new THREE.MeshStandardMaterial({
      color: 0x9ca3af,
      roughness: 0.3,
      metalness: 0.2
    })
  };
}
