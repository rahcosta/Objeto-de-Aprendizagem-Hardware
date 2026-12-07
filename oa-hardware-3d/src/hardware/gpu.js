import * as THREE from 'three';

export function buildGpu(materials) {
  const group = new THREE.Group();
  group.name = 'PlacaDeVideo';
  group.userData.partId = 'gpu';

  // Corpo principal dual-slot (1.38 x 0.17 x 0.46)
  const shroud = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.17, 0.46), materials.caseBody);
  shroud.castShadow = true;
  shroud.receiveShadow = true;
  group.add(shroud);

  // Backplate superior discreto com etiqueta técnica
  const backplate = new THREE.Mesh(new THREE.BoxGeometry(1.34, 0.015, 0.44), materials.darkPlastic);
  backplate.position.y = 0.088;
  group.add(backplate);

  // Barra LED RGB horizontal na lateral frontal (+Z)
  const gpuRgbMat = new THREE.MeshStandardMaterial({
    color: 0x00e5ff,
    emissive: 0x00e5ff,
    emissiveIntensity: 1.75,
    roughness: 0.2
  });
  const rgbStrip = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.028, 0.02), gpuRgbMat);
  rgbStrip.position.set(0.02, 0.01, 0.232);
  group.add(rgbStrip);

  // Espelho metálico traseiro (-X) com 4 portas de vídeo horizontais
  const rearBracket = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.18, 0.44), materials.aluminum);
  rearBracket.position.set(-0.70, 0, 0);
  group.add(rearBracket);

  const portZs = [-0.14, -0.04, 0.06, 0.15];
  for (const pz of portZs) {
    const port = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.042, 0.068), materials.darkPlastic);
    port.position.set(-0.705, 0.0, pz);
    group.add(port);
  }

  // Conector PCIe de alimentação na lateral frontal (+Z)
  const pcieSocket = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.045, 0.04), materials.darkPlastic);
  pcieSocket.position.set(0.42, 0.04, 0.232);
  group.add(pcieSocket);

  // 3 ventoinhas inferiores (visíveis no contra-plongée ou vista explodida)
  const fanRotors = [];
  const fanXs = [-0.42, 0.0, 0.42];
  for (const fx of fanXs) {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.16, 0.016, 8, 22),
      materials.darkPlastic
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.set(fx, -0.088, 0);
    group.add(ring);

    const rotor = new THREE.Group();
    rotor.position.set(fx, -0.086, 0);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.02, 12), materials.darkPlastic);
    rotor.add(hub);
    const bladeGeo = new THREE.BoxGeometry(0.12, 0.008, 0.035);
    for (let b = 0; b < 7; b++) {
      const blade = new THREE.Mesh(bladeGeo, materials.caseInterior);
      const angle = (b / 7) * Math.PI * 2;
      blade.position.set(Math.cos(angle) * 0.085, 0, Math.sin(angle) * 0.085);
      blade.rotation.y = -angle;
      blade.rotation.x = 0.35;
      rotor.add(blade);
    }
    group.add(rotor);
    fanRotors.push(rotor);
  }

  const basePosition = new THREE.Vector3(-0.42, 1.07, 0.02);
  group.position.copy(basePosition);

  return {
    group,
    fanRotors,
    rgbMaterial: gpuRgbMat,
    gpuPortLocal: new THREE.Vector3(-0.715, 0.0, -0.04),
    basePosition,
    labelAnchor: new THREE.Vector3(0.15, 0.16, 0.25)
  };
}
