import * as THREE from 'three';

function createHollowFanFrameGeometry(outerSize = 0.33, holeRadius = 0.138, depth = 0.055) {
  const half = outerSize / 2;
  const shape = new THREE.Shape();
  shape.moveTo(-half, -half);
  shape.lineTo(half, -half);
  shape.lineTo(half, half);
  shape.lineTo(-half, half);
  shape.closePath();

  const hole = new THREE.Path();
  hole.absarc(0, 0, holeRadius, 0, Math.PI * 2, true);
  shape.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: false,
    curveSegments: 28
  });
  geo.center();
  // Orienta o furo circular ao longo do eixo X (+X para fora do dissipador)
  geo.rotateY(Math.PI / 2);
  return geo;
}

export function buildCooler(materials) {
  const group = new THREE.Group();
  group.name = 'Cooler';
  group.userData.partId = 'cooler';

  // Base de contato sobre a CPU
  const contactBase = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.20, 0.045), materials.aluminumDark);
  contactBase.position.set(0, 0, -0.16);
  group.add(contactBase);

  // 4 Heatpipes metálicos ligando a base ao bloco de aletas
  const pipeGeo = new THREE.CylinderGeometry(0.013, 0.013, 0.24, 8);
  pipeGeo.rotateX(Math.PI / 2);
  for (let i = 0; i < 4; i++) {
    const py = -0.09 + i * 0.06;
    const pipe = new THREE.Mesh(pipeGeo, materials.aluminum);
    pipe.position.set(-0.04, py, -0.04);
    group.add(pipe);
  }

  // Pilha de 14 aletas de alumínio bem definidas
  const finGeo = new THREE.BoxGeometry(0.26, 0.011, 0.28);
  for (let i = 0; i < 14; i++) {
    const fin = new THREE.Mesh(finGeo, materials.aluminum);
    fin.position.set(-0.02, -0.155 + i * 0.0245, 0.02);
    fin.castShadow = true;
    fin.receiveShadow = true;
    group.add(fin);
  }

  // Topo escuro do dissipador
  const topCap = new THREE.Mesh(new THREE.BoxGeometry(0.27, 0.022, 0.29), materials.darkPlastic);
  topCap.position.set(-0.02, 0.19, 0.02);
  topCap.castShadow = true;
  group.add(topCap);

  // Moldura da ventoinha com furo circular real vazado na face direita (+X)
  const fanFrameGeo = createHollowFanFrameGeometry(0.33, 0.138, 0.055);
  const fanHousing = new THREE.Mesh(fanFrameGeo, materials.darkPlastic);
  fanHousing.position.set(0.142, 0.01, 0.02);
  fanHousing.castShadow = true;
  fanHousing.receiveShadow = true;
  group.add(fanHousing);

  // Anel LED RGB na borda da abertura circular da ventoinha
  const coolerRgbMat = new THREE.MeshStandardMaterial({
    color: 0x00e5ff,
    emissive: 0x00e5ff,
    emissiveIntensity: 1.5,
    roughness: 0.25
  });
  const ledRing = new THREE.Mesh(new THREE.TorusGeometry(0.136, 0.01, 8, 28), coolerRgbMat);
  ledRing.rotation.y = Math.PI / 2;
  ledRing.position.set(0.171, 0.01, 0.02);
  group.add(ledRing);

  // Suporte axial (fanMount) girado 90° em Z para que o eixo local Y do rotor coincida com o eixo X!
  const fanMount = new THREE.Group();
  fanMount.position.set(0.144, 0.01, 0.02);
  fanMount.rotation.z = Math.PI / 2;
  group.add(fanMount);

  // Rotor gira EXCLUSIVAMENTE em torno do próprio eixo local Y (sem Euler misto!)
  const rotor = new THREE.Group();
  fanMount.add(rotor);

  const bladeMat = new THREE.MeshStandardMaterial({
    color: 0x333942,
    roughness: 0.48,
    metalness: 0.22
  });

  const hub = new THREE.Mesh(
    new THREE.CylinderGeometry(0.044, 0.044, 0.036, 16),
    bladeMat
  );
  rotor.add(hub);

  const bladeCount = 6;
  const bladeGeo = new THREE.BoxGeometry(0.088, 0.008, 0.048);
  for (let b = 0; b < bladeCount; b++) {
    const blade = new THREE.Mesh(bladeGeo, bladeMat);
    const angle = (b / bladeCount) * Math.PI * 2;
    blade.position.set(Math.cos(angle) * 0.084, 0, Math.sin(angle) * 0.084);
    blade.rotation.y = -angle;
    blade.rotation.x = 0.42;
    rotor.add(blade);
  }

  const basePosition = new THREE.Vector3(-0.54, 1.62, 0.02);
  const inspectCpuPosition = new THREE.Vector3(-0.54, 2.26, 0.22); // Sobe ao clicar na CPU
  group.position.copy(basePosition);

  return {
    group,
    rotor,
    rgbMaterial: coolerRgbMat,
    basePosition,
    inspectCpuPosition,
    labelAnchor: new THREE.Vector3(0.0, 0.26, 0.04)
  };
}
