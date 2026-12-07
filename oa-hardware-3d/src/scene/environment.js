import * as THREE from 'three';
import { PALETTE } from '../hardware/materials.js';

export function buildEnvironment(scene) {
  const envGroup = new THREE.Group();
  envGroup.name = 'Environment';

  // 1. Gramado verde aberto (y = -1.40 para alinhar com a altura do horizonte no vídeo)
  const groundMat = new THREE.MeshStandardMaterial({
    color: PALETTE.grass,
    roughness: 0.95,
    metalness: 0.0
  });
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(180, 180), groundMat);
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -1.4;
  ground.receiveShadow = true;
  envGroup.add(ground);

  // 2. Mesa de madeira marrom fosca (superfície superior em y = 0.0)
  const deskGroup = new THREE.Group();
  const deskMat = new THREE.MeshStandardMaterial({
    color: PALETTE.desk,
    roughness: 0.85,
    metalness: 0.0
  });
  const deskLegMat = new THREE.MeshStandardMaterial({
    color: PALETTE.deskEdge,
    roughness: 0.88,
    metalness: 0.0
  });

  const deskTop = new THREE.Mesh(new THREE.BoxGeometry(7.8, 0.18, 3.3), deskMat);
  deskTop.position.set(0, -0.09, 0.05);
  deskTop.receiveShadow = true;
  deskTop.castShadow = true;
  deskGroup.add(deskTop);

  const legPositions = [
    [-3.6, -0.79, -1.35],
    [3.6, -0.79, -1.35],
    [-3.6, -0.79, 1.45],
    [3.6, -0.79, 1.45]
  ];
  const legGeo = new THREE.BoxGeometry(0.18, 1.22, 0.18);
  for (const [lx, ly, lz] of legPositions) {
    const leg = new THREE.Mesh(legGeo, deskLegMat);
    leg.position.set(lx, ly, lz);
    leg.castShadow = true;
    leg.receiveShadow = true;
    deskGroup.add(leg);
  }
  envGroup.add(deskGroup);

  // 3. Vaso de planta low-poly na ponta direita da mesa (igual ao frame_003.jpg)
  const plantGroup = new THREE.Group();
  plantGroup.position.set(2.68, 0.0, 0.06);

  const potMat = new THREE.MeshStandardMaterial({
    color: PALETTE.pot,
    roughness: 0.85,
    flatShading: true
  });
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.13, 0.28, 7), potMat);
  pot.position.y = 0.14;
  pot.castShadow = true;
  pot.receiveShadow = true;
  plantGroup.add(pot);

  const leafMatA = new THREE.MeshStandardMaterial({
    color: PALETTE.treeCanopyA,
    roughness: 0.85,
    flatShading: true
  });
  const leafMatB = new THREE.MeshStandardMaterial({
    color: PALETTE.grass,
    roughness: 0.85,
    flatShading: true
  });

  const leaf1 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.17, 0), leafMatA);
  leaf1.position.set(0, 0.39, 0);
  leaf1.castShadow = true;
  const leaf2 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.12, 0), leafMatB);
  leaf2.position.set(0.1, 0.34, 0.08);
  leaf2.castShadow = true;
  const leaf3 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.11, 0), leafMatA);
  leaf3.position.set(-0.09, 0.35, -0.06);
  leaf3.castShadow = true;
  plantGroup.add(leaf1, leaf2, leaf3);
  envGroup.add(plantGroup);

  // 4. Árvores low-poly geométricas ao fundo
  const trunkMat = new THREE.MeshStandardMaterial({
    color: PALETTE.treeTrunk,
    roughness: 0.92,
    flatShading: true
  });
  const canopyMat1 = new THREE.MeshStandardMaterial({
    color: PALETTE.treeCanopyA,
    roughness: 0.88,
    flatShading: true
  });
  const canopyMat2 = new THREE.MeshStandardMaterial({
    color: PALETTE.treeCanopyB,
    roughness: 0.88,
    flatShading: true
  });

  function makeTree(x, z, scale, style = 'pine') {
    const t = new THREE.Group();
    t.position.set(x, -1.4, z);
    t.scale.setScalar(scale);

    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 1.5, 6), trunkMat);
    trunk.position.y = 0.75;
    trunk.castShadow = true;
    t.add(trunk);

    if (style === 'pine') {
      const c1 = new THREE.Mesh(new THREE.ConeGeometry(0.95, 1.8, 6), canopyMat1);
      c1.position.y = 2.0;
      c1.castShadow = true;
      const c2 = new THREE.Mesh(new THREE.ConeGeometry(0.68, 1.4, 6), canopyMat2);
      c2.position.y = 2.95;
      c2.castShadow = true;
      t.add(c1, c2);
    } else {
      const main = new THREE.Mesh(new THREE.IcosahedronGeometry(0.95, 0), canopyMat1);
      main.position.y = 2.25;
      main.castShadow = true;
      const side1 = new THREE.Mesh(new THREE.IcosahedronGeometry(0.66, 0), canopyMat2);
      side1.position.set(0.55, 2.05, 0.25);
      const side2 = new THREE.Mesh(new THREE.IcosahedronGeometry(0.62, 0), canopyMat2);
      side2.position.set(-0.55, 1.98, -0.2);
      t.add(main, side1, side2);
    }

    return t;
  }

  const treeSpecs = [
    [-7.5, -9.5, 1.05, 'pine'],
    [-4.2, -13.0, 0.9, 'pine'],
    [-1.4, -7.8, 0.88, 'pine'],
    [1.8, -8.5, 1.25, 'round'],
    [4.4, -7.2, 1.15, 'pine'],
    [7.2, -11.5, 1.35, 'round'],
    [-11.0, -14.5, 1.4, 'round'],
    [11.2, -15.0, 1.2, 'pine'],
    [0.2, -17.5, 1.55, 'round'],
    [-6.0, -18.0, 1.3, 'round']
  ];
  for (const [x, z, s, style] of treeSpecs) {
    envGroup.add(makeTree(x, z, s, style));
  }

  // 5. Nuvens low-poly flutuantes
  const cloudMat = new THREE.MeshStandardMaterial({
    color: PALETTE.cloud,
    roughness: 1.0,
    metalness: 0.0,
    flatShading: true
  });
  const clouds = [];

  function makeCloud(x, y, z, scale) {
    const c = new THREE.Group();
    c.position.set(x, y, z);
    c.scale.setScalar(scale);
    const puffs = [
      [0, 0, 0, 0.85],
      [0.75, -0.1, 0.1, 0.65],
      [-0.78, -0.12, -0.05, 0.62],
      [0.25, 0.35, -0.1, 0.58]
    ];
    for (const [px, py, pz, r] of puffs) {
      const m = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 0), cloudMat);
      m.position.set(px, py, pz);
      c.add(m);
    }
    return c;
  }

  const cloudSpecs = [
    [-9.5, 5.2, -24, 1.15],
    [-2.5, 6.1, -28, 1.3],
    [5.8, 5.4, -22, 1.2],
    [12.5, 4.9, -26, 1.0],
    [-14.5, 4.4, -30, 1.1]
  ];
  for (const [x, y, z, s] of cloudSpecs) {
    const c = makeCloud(x, y, z, s);
    clouds.push({ mesh: c, baseX: x, speed: 0.08 });
    envGroup.add(c);
  }

  scene.add(envGroup);

  function update(elapsed) {
    for (const item of clouds) {
      item.mesh.position.x = item.baseX + Math.sin(elapsed * item.speed) * 1.4;
    }
  }

  return { envGroup, update };
}
