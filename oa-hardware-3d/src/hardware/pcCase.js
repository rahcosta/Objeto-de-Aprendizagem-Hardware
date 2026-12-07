import * as THREE from 'three';

export function buildPcCase(materials) {
  const root = new THREE.Group();
  root.name = 'GabineteRoot';

  const chassis = new THREE.Group();
  chassis.userData.partId = 'gabinete';
  root.add(chassis);

  const W = 2.30; // X: -1.15 .. +1.15 (-X traseira, +X frente)
  const H = 2.10; // Y: 0.08 .. 2.18
  const D = 1.04; // Z: -0.52 .. +0.52 (-Z fundo, +Z vidro)
  const T = 0.05;
  const baseBottomY = 0.08;

  // 4 pés do gabinete
  const footGeo = new THREE.BoxGeometry(0.18, 0.08, 0.18);
  const footCoords = [
    [-0.96, 0.04, -0.38],
    [0.96, 0.04, -0.38],
    [-0.96, 0.04, 0.38],
    [0.96, 0.04, 0.38]
  ];
  for (const [fx, fy, fz] of footCoords) {
    const foot = new THREE.Mesh(footGeo, materials.darkPlastic);
    foot.position.set(fx, fy, fz);
    foot.castShadow = true;
    foot.receiveShadow = true;
    chassis.add(foot);
  }

  // Base inferior
  const bottomPlate = new THREE.Mesh(new THREE.BoxGeometry(W, T, D), materials.caseBody);
  bottomPlate.position.set(0, baseBottomY + T / 2, 0);
  bottomPlate.castShadow = true;
  bottomPlate.receiveShadow = true;
  chassis.add(bottomPlate);

  // Grade inferior visual sob a PSU
  const psuGrate = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.015, 0.48), materials.darkPlastic);
  psuGrate.position.set(-0.72, baseBottomY + T + 0.004, -0.08);
  chassis.add(psuGrate);

  // Parede traseira de fundo (-Z)
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(W, H, T), materials.caseBody);
  backWall.position.set(0, baseBottomY + H / 2, -D / 2 + T / 2);
  backWall.castShadow = true;
  backWall.receiveShadow = true;
  chassis.add(backWall);

  // Bandeja interna da placa-mãe
  const tray = new THREE.Mesh(new THREE.BoxGeometry(W - 0.16, H - 0.12, 0.03), materials.caseInterior);
  tray.position.set(0, baseBottomY + H / 2, -0.34);
  tray.receiveShadow = true;
  chassis.add(tray);

  // 6 espaçadores dourados na bandeja (visíveis na vista explodida e ao destacar o gabinete)
  const standoffGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.06, 6);
  standoffGeo.rotateX(Math.PI / 2);
  const standoffCoords = [
    [-0.96, 1.94],
    [-0.45, 1.94],
    [0.02, 1.94],
    [-0.96, 0.74],
    [-0.45, 0.74],
    [0.02, 0.74]
  ];
  for (const [sx, sy] of standoffCoords) {
    const standoff = new THREE.Mesh(standoffGeo, materials.gold);
    standoff.position.set(sx, sy, -0.31);
    chassis.add(standoff);
  }

  // Moldura do painel superior (deixa abertura com barras para o airflow)
  const topBackBar = new THREE.Mesh(new THREE.BoxGeometry(W, T, 0.14), materials.caseBody);
  topBackBar.position.set(0, baseBottomY + H - T / 2, -D / 2 + 0.07);
  topBackBar.castShadow = true;
  chassis.add(topBackBar);

  const topFrontBar = new THREE.Mesh(new THREE.BoxGeometry(W, T, 0.22), materials.caseBody);
  topFrontBar.position.set(0, baseBottomY + H - T / 2, D / 2 - 0.11);
  topFrontBar.castShadow = true;
  chassis.add(topFrontBar);

  const topLeftCap = new THREE.Mesh(new THREE.BoxGeometry(0.26, T, D), materials.caseBody);
  topLeftCap.position.set(-W / 2 + 0.13, baseBottomY + H - T / 2, 0);
  topLeftCap.castShadow = true;
  chassis.add(topLeftCap);

  const topRightCap = new THREE.Mesh(new THREE.BoxGeometry(0.42, T, D), materials.caseBody);
  topRightCap.position.set(W / 2 - 0.21, baseBottomY + H - T / 2, 0);
  topRightCap.castShadow = true;
  chassis.add(topRightCap);

  // Barras transversais da grade superior
  const ribGeo = new THREE.BoxGeometry(0.04, 0.03, 0.68);
  for (let i = 0; i < 11; i++) {
    const rib = new THREE.Mesh(ribGeo, materials.caseBody);
    rib.position.set(-0.78 + i * 0.145, baseBottomY + H - T / 2, -0.04);
    rib.castShadow = true;
    chassis.add(rib);
  }

  // Botão Power no topo frontal direito com anel LED ciano
  const powerBtnBase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.068, 0.072, 0.025, 20),
    materials.darkPlastic
  );
  powerBtnBase.position.set(0.92, baseBottomY + H + 0.008, 0.36);
  chassis.add(powerBtnBase);

  const powerRingMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x38bdf8,
    emissiveIntensity: 1.5,
    roughness: 0.25
  });
  const powerRing = new THREE.Mesh(new THREE.TorusGeometry(0.052, 0.011, 8, 24), powerRingMat);
  powerRing.rotation.x = Math.PI / 2;
  powerRing.position.set(0.92, baseBottomY + H + 0.022, 0.36);
  chassis.add(powerRing);

  // Painel esquerdo traseiro (-X) com furação de I/O, ventoinha e slots PCIe
  const rearUpperStrip = new THREE.Mesh(new THREE.BoxGeometry(T, 0.16, D), materials.caseBody);
  rearUpperStrip.position.set(-W / 2 + T / 2, baseBottomY + H - 0.08, 0);
  chassis.add(rearUpperStrip);

  const rearLowerStrip = new THREE.Mesh(new THREE.BoxGeometry(T, 0.66, D), materials.caseBody);
  rearLowerStrip.position.set(-W / 2 + T / 2, baseBottomY + 0.33, 0);
  rearLowerStrip.castShadow = true;
  chassis.add(rearLowerStrip);

  const rearRightPillar = new THREE.Mesh(new THREE.BoxGeometry(T, H, 0.42), materials.caseBody);
  rearRightPillar.position.set(-W / 2 + T / 2, baseBottomY + H / 2, 0.31);
  rearRightPillar.castShadow = true;
  chassis.add(rearRightPillar);

  const rearLeftEdge = new THREE.Mesh(new THREE.BoxGeometry(T, H, 0.16), materials.caseBody);
  rearLeftEdge.position.set(-W / 2 + T / 2, baseBottomY + H / 2, -0.44);
  chassis.add(rearLeftEdge);

  const rearMidBridge = new THREE.Mesh(new THREE.BoxGeometry(T, 0.14, 0.46), materials.caseBody);
  rearMidBridge.position.set(-W / 2 + T / 2, 1.33, -0.13);
  chassis.add(rearMidBridge);

  // Moldura frontal (+X) com abertura para as 3 fans frontais
  const frontTopCap = new THREE.Mesh(new THREE.BoxGeometry(T, 0.18, D), materials.caseBody);
  frontTopCap.position.set(W / 2 - T / 2, baseBottomY + H - 0.09, 0);
  chassis.add(frontTopCap);

  const frontBotCap = new THREE.Mesh(new THREE.BoxGeometry(T, 0.18, D), materials.caseBody);
  frontBotCap.position.set(W / 2 - T / 2, baseBottomY + 0.09, 0);
  chassis.add(frontBotCap);

  const frontPillarL = new THREE.Mesh(new THREE.BoxGeometry(T, H, 0.16), materials.caseBody);
  frontPillarL.position.set(W / 2 - T / 2, baseBottomY + H / 2, -D / 2 + 0.08);
  frontPillarL.castShadow = true;
  chassis.add(frontPillarL);

  const frontPillarR = new THREE.Mesh(new THREE.BoxGeometry(T, H, 0.16), materials.caseBody);
  frontPillarR.position.set(W / 2 - T / 2, baseBottomY + H / 2, D / 2 - 0.08);
  frontPillarR.castShadow = true;
  chassis.add(frontPillarR);

  // Fita LED RGB vertical frontal (idêntica ao frame_003.jpg)
  const frontStripMat = new THREE.MeshStandardMaterial({
    color: 0x00e5ff,
    emissive: 0x00e5ff,
    emissiveIntensity: 1.7,
    roughness: 0.2
  });
  const frontLedStrip = new THREE.Mesh(new THREE.BoxGeometry(0.025, 1.88, 0.025), frontStripMat);
  frontLedStrip.position.set(W / 2 - 0.055, baseBottomY + H / 2, D / 2 - 0.075);
  chassis.add(frontLedStrip);

  // Função auxiliar para construir uma ventoinha do gabinete
  const fanRotors = [];
  const rgbMaterials = [frontStripMat];

  function createCaseFan(radius = 0.24, orientation = 'x') {
    const fanGroup = new THREE.Group();
    const housing = new THREE.Mesh(
      new THREE.CylinderGeometry(radius + 0.025, radius + 0.025, 0.06, 20, 1, true),
      materials.darkPlastic
    );
    const hub = new THREE.Mesh(
      new THREE.CylinderGeometry(radius * 0.26, radius * 0.26, 0.055, 14),
      materials.darkPlastic
    );

    const ringMat = new THREE.MeshStandardMaterial({
      color: 0x00e5ff,
      emissive: 0x00e5ff,
      emissiveIntensity: 1.5,
      roughness: 0.2
    });
    rgbMaterials.push(ringMat);

    const ledRing = new THREE.Mesh(
      new THREE.TorusGeometry(radius * 0.94, 0.015, 8, 24),
      ringMat
    );
    ledRing.rotation.x = Math.PI / 2;
    ledRing.position.y = 0.028;

    const rotor = new THREE.Group();
    rotor.add(hub);
    const bladeGeo = new THREE.BoxGeometry(radius * 0.72, 0.014, radius * 0.22);
    for (let b = 0; b < 7; b++) {
      const blade = new THREE.Mesh(bladeGeo, materials.caseBody);
      const angle = (b / 7) * Math.PI * 2;
      blade.position.set(Math.cos(angle) * radius * 0.5, 0, Math.sin(angle) * radius * 0.5);
      blade.rotation.y = -angle;
      blade.rotation.x = 0.38;
      rotor.add(blade);
    }

    fanGroup.add(housing, ledRing, rotor);
    if (orientation === 'x') {
      fanGroup.rotation.z = Math.PI / 2;
    }
    fanRotors.push(rotor);
    return fanGroup;
  }

  // 3 fans frontais
  const frontFanYs = [0.54, 1.12, 1.70];
  for (const fy of frontFanYs) {
    const f = createCaseFan(0.24, 'x');
    f.position.set(W / 2 - 0.06, fy, 0.02);
    chassis.add(f);
  }

  // 1 fan traseira
  const rearFan = createCaseFan(0.22, 'x');
  rearFan.rotation.z = -Math.PI / 2;
  rearFan.position.set(-W / 2 + 0.07, 1.72, -0.02);
  chassis.add(rearFan);

  // Tampa lateral em vidro temperado fumê (ignorada pelo raycaster para não bloquear peças internas!)
  const glassGroup = new THREE.Group();
  glassGroup.name = 'GlassSidePanel';

  const glassPane = new THREE.Mesh(new THREE.BoxGeometry(W - 0.06, H - 0.06, 0.02), materials.glass);
  glassPane.raycast = () => {};
  glassGroup.add(glassPane);

  // Bordas finas escuras da tampa de vidro
  const frameTop = new THREE.Mesh(new THREE.BoxGeometry(W - 0.02, 0.045, 0.028), materials.caseBody);
  frameTop.position.y = (H - 0.04) / 2;
  frameTop.raycast = () => {};
  const frameBot = new THREE.Mesh(new THREE.BoxGeometry(W - 0.02, 0.045, 0.028), materials.caseBody);
  frameBot.position.y = -(H - 0.04) / 2;
  frameBot.raycast = () => {};
  const frameL = new THREE.Mesh(new THREE.BoxGeometry(0.045, H - 0.04, 0.028), materials.caseBody);
  frameL.position.x = -(W - 0.04) / 2;
  frameL.raycast = () => {};
  const frameR = new THREE.Mesh(new THREE.BoxGeometry(0.045, H - 0.04, 0.028), materials.caseBody);
  frameR.position.x = (W - 0.04) / 2;
  frameR.raycast = () => {};

  glassGroup.add(frameTop, frameBot, frameL, frameR);
  glassGroup.position.set(0, baseBottomY + H / 2, D / 2 - 0.01);
  root.add(glassGroup);

  return {
    root,
    chassis,
    glassGroup,
    glassMaterial: materials.glass,
    fanRotors,
    rgbMaterials,
    powerRingMat,
    labelAnchor: new THREE.Vector3(0.45, 2.25, 0.25)
  };
}
