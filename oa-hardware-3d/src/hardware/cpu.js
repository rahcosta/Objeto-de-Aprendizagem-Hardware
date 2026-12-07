import * as THREE from 'three';

export function buildCpu(materials) {
  const group = new THREE.Group();
  group.name = 'CPU';
  group.userData.partId = 'cpu';

  // Substrato verde da CPU
  const substrate = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.21, 0.018), materials.pcbPlain);
  substrate.castShadow = true;
  group.add(substrate);

  // IHS metálico (Integrated Heat Spreader)
  const ihs = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 0.022), materials.aluminum);
  ihs.position.z = 0.018;
  ihs.castShadow = true;
  group.add(ihs);

  // Triângulo dourado no canto inferior esquerdo da CPU
  const triShape = new THREE.Shape();
  triShape.moveTo(0, 0);
  triShape.lineTo(0.04, 0);
  triShape.lineTo(0, 0.04);
  triShape.closePath();
  const cpuTri = new THREE.Mesh(
    new THREE.ExtrudeGeometry(triShape, { depth: 0.01, bevelEnabled: false }),
    new THREE.MeshStandardMaterial({
      color: 0xfacc15,
      emissive: 0xeab308,
      emissiveIntensity: 0.65,
      roughness: 0.25
    })
  );
  cpuTri.position.set(-0.10, -0.10, 0.01);
  group.add(cpuTri);

  // Gota sutil de pasta térmica no centro do IHS (visível quando o cooler sobe ao clicar em CPU)
  const thermalDrop = new THREE.Mesh(
    new THREE.SphereGeometry(0.036, 14, 10),
    materials.thermalPaste
  );
  thermalDrop.scale.set(1, 1, 0.45);
  thermalDrop.position.z = 0.032;
  group.add(thermalDrop);

  const basePosition = new THREE.Vector3(-0.54, 1.62, -0.195);
  group.position.copy(basePosition);

  return {
    group,
    thermalDrop,
    basePosition,
    labelAnchor: new THREE.Vector3(-0.12, 0.15, 0.06)
  };
}
