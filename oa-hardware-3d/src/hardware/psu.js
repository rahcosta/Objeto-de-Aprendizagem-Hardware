import * as THREE from 'three';

export function buildPsu(materials) {
  const group = new THREE.Group();
  group.name = 'Fonte';
  group.userData.partId = 'fonte';

  // Corpo principal da fonte (0.78 x 0.42 x 0.62)
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.42, 0.62), materials.caseBody);
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);

  // Etiqueta branca/cinza na lateral frontal (+Z)
  const badge = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.075, 0.012), materials.whiteLabel);
  badge.position.set(-0.08, -0.05, 0.312);
  group.add(badge);

  // Grade e ventoinha inferior (voltada para baixo para a grade do gabinete)
  const grill = new THREE.Mesh(
    new THREE.TorusGeometry(0.20, 0.015, 8, 24),
    materials.darkPlastic
  );
  grill.rotation.x = Math.PI / 2;
  grill.position.set(0, -0.212, 0);
  group.add(grill);

  // Tomada traseira e interruptor na parede -X
  const acPlug = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.09, 0.14), materials.darkPlastic);
  acPlug.position.set(-0.392, 0.02, -0.10);
  group.add(acPlug);

  const basePosition = new THREE.Vector3(-0.72, 0.34, -0.08);
  group.position.copy(basePosition);

  // Cabos internos curvos com conectores amarelos (pertencem ao pcRoot e ocultam na vista explodida)
  const cablesGroup = new THREE.Group();
  cablesGroup.name = 'InternalPowerCables';

  function makeCable(points, radius, plugSize, plugPos, plugRot) {
    const curve = new THREE.CatmullRomCurve3(points);
    const tube = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 28, radius, 8, false),
      materials.darkPlastic
    );
    tube.castShadow = true;
    cablesGroup.add(tube);

    const plug = new THREE.Mesh(
      new THREE.BoxGeometry(plugSize[0], plugSize[1], plugSize[2]),
      materials.cableYellow
    );
    plug.position.set(plugPos[0], plugPos[1], plugPos[2]);
    if (plugRot) plug.rotation.set(plugRot[0], plugRot[1], plugRot[2]);
    plug.castShadow = true;
    cablesGroup.add(plug);
  }

  // 1. Cabo 24 pinos -> borda direita da placa-mãe
  makeCable(
    [
      new THREE.Vector3(-0.34, 0.36, 0.08),
      new THREE.Vector3(0.32, 0.42, 0.24),
      new THREE.Vector3(0.46, 0.92, 0.18),
      new THREE.Vector3(0.18, 1.44, -0.04),
      new THREE.Vector3(0.05, 1.50, -0.18)
    ],
    0.026,
    [0.07, 0.22, 0.075],
    [0.045, 1.50, -0.18],
    [0, 0, -0.2]
  );

  // 2. Cabo 8 pinos (CPU) -> topo esquerdo da placa-mãe
  makeCable(
    [
      new THREE.Vector3(-0.88, 0.54, -0.22),
      new THREE.Vector3(-0.96, 1.15, -0.12),
      new THREE.Vector3(-0.92, 1.75, -0.12),
      new THREE.Vector3(-0.87, 1.94, -0.17)
    ],
    0.018,
    [0.10, 0.065, 0.07],
    [-0.87, 1.95, -0.18],
    null
  );

  // 3. Cabo PCIe (GPU) -> lateral frontal da GPU
  makeCable(
    [
      new THREE.Vector3(-0.34, 0.34, 0.14),
      new THREE.Vector3(0.12, 0.46, 0.32),
      new THREE.Vector3(0.14, 0.85, 0.36),
      new THREE.Vector3(0.0, 1.10, 0.27)
    ],
    0.020,
    [0.11, 0.055, 0.055],
    [0.0, 1.11, 0.265],
    null
  );

  return {
    group,
    cablesGroup,
    basePosition,
    labelAnchor: new THREE.Vector3(-0.14, 0.25, 0.25)
  };
}
