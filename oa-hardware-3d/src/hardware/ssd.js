import * as THREE from 'three';

export function buildSsd(materials) {
  const group = new THREE.Group();
  group.name = 'SSDM2';
  group.userData.partId = 'ssd';

  // Placa PCB preta compacta (0.34 x 0.085 x 0.018)
  const board = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.085, 0.018), materials.darkPlastic);
  board.castShadow = true;
  group.add(board);

  // Contatos dourados à esquerda
  const pins = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.074, 0.02), materials.gold);
  pins.position.x = -0.16;
  group.add(pins);

  // Etiqueta branca central
  const sticker = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.058, 0.021), materials.whiteLabel);
  sticker.position.x = 0.01;
  group.add(sticker);

  // Parafuso de fixação na ponta direita
  const screw = new THREE.Mesh(
    new THREE.CylinderGeometry(0.017, 0.017, 0.028, 12),
    materials.aluminum
  );
  screw.rotation.x = Math.PI / 2;
  screw.position.set(0.158, 0, 0.008);
  group.add(screw);

  const basePosition = new THREE.Vector3(-0.48, 1.29, -0.202);
  group.position.copy(basePosition);

  return {
    group,
    basePosition,
    labelAnchor: new THREE.Vector3(0, 0.09, 0.05)
  };
}
