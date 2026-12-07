import * as THREE from 'three';
import { PALETTE } from '../hardware/materials.js';

function createChevronGeometry() {
  const shape = new THREE.Shape();
  // Chevron apontando para +X (depois rotacionamos conforme direção)
  shape.moveTo(-0.07, 0.085);
  shape.lineTo(0.03, 0.0);
  shape.lineTo(-0.07, -0.085);
  shape.lineTo(-0.025, -0.085);
  shape.lineTo(0.085, 0.0);
  shape.lineTo(-0.025, 0.085);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.026,
    bevelEnabled: false
  });
  geo.center();
  return geo;
}

export function createAirflowSystem(parent) {
  const group = new THREE.Group();
  group.name = 'AirflowSystem';
  group.visible = false;

  const chevronGeo = createChevronGeometry();

  const coldMat = new THREE.MeshStandardMaterial({
    color: PALETTE.cyan,
    emissive: PALETTE.cyan,
    emissiveIntensity: 1.05,
    roughness: 0.25,
    transparent: true,
    opacity: 0.95
  });

  const hotMat = new THREE.MeshStandardMaterial({
    color: PALETTE.orange,
    emissive: PALETTE.orange,
    emissiveIntensity: 1.05,
    roughness: 0.25,
    transparent: true,
    opacity: 0.95
  });

  const particles = [];

  function addStream(start, dir, count, mat, span, rotationZ) {
    for (let i = 0; i < count; i++) {
      const mesh = new THREE.Mesh(chevronGeo, mat);
      mesh.rotation.z = rotationZ;
      mesh.raycast = () => {};
      group.add(mesh);
      particles.push({
        mesh,
        start: start.clone(),
        dir: dir.clone().normalize(),
        span,
        phase: i / count
      });
    }
  }

  // Entradas de ar frio pela frente (+X -> -X): 3 fileiras correspondentes às 3 fans frontais
  const intakeYs = [0.54, 1.12, 1.70];
  for (const iy of intakeYs) {
    addStream(
      new THREE.Vector3(1.58, iy, 0.22),
      new THREE.Vector3(-1, 0, 0),
      3,
      coldMat,
      0.88,
      Math.PI
    );
  }

  // Exaustão traseira de ar quente (-X saindo para esquerda)
  addStream(
    new THREE.Vector3(-1.05, 1.72, 0.14),
    new THREE.Vector3(-1, 0, 0),
    3,
    hotMat,
    0.72,
    Math.PI
  );

  // Exaustão superior de ar quente (+Y subindo pelo topo do gabinete)
  const exhaustTopXs = [-0.55, -0.10, 0.35];
  for (const tx of exhaustTopXs) {
    addStream(
      new THREE.Vector3(tx, 2.02, 0.14),
      new THREE.Vector3(0, 1, 0),
      3,
      hotMat,
      0.72,
      Math.PI / 2
    );
  }

  parent.add(group);

  function setVisible(visible) {
    group.visible = visible;
  }

  function update(elapsed) {
    if (!group.visible) return;
    const tBase = elapsed * 0.65;
    for (const p of particles) {
      const t = (tBase + p.phase) % 1;
      p.mesh.position.copy(p.start).addScaledVector(p.dir, t * p.span);
      const fade = Math.sin(t * Math.PI);
      p.mesh.scale.setScalar(0.75 + 0.35 * fade);
    }
  }

  return { group, setVisible, update };
}
