import * as THREE from 'three';
import { CSS2DObject } from 'three/addons/renderers/CSS2DRenderer.js';

export function buildRam(materials) {
  const group = new THREE.Group();
  group.name = 'MemoriaRAM';
  group.userData.partId = 'ram';

  const rgbMaterials = [];

  function createRamStick(offsetX) {
    const stick = new THREE.Group();
    stick.position.set(offsetX, 0, 0);

    const body = new THREE.Mesh(
      new THREE.BoxGeometry(0.028, 0.42, 0.15),
      materials.ramHeatspreader
    );
    body.castShadow = true;
    body.receiveShadow = true;
    stick.add(body);

    const rgbMat = new THREE.MeshStandardMaterial({
      color: 0x00ff88,
      emissive: 0x00ff88,
      emissiveIntensity: 1.65,
      roughness: 0.2
    });
    rgbMaterials.push(rgbMat);

    // Barra LED difusora na face frontal (+Z) e topo
    const rgbBar = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.41, 0.026), rgbMat);
    rgbBar.position.set(0, 0, 0.082);
    stick.add(rgbBar);

    return stick;
  }

  // Slots 1, 2, 3, 4 estão em x = -0.18, -0.112, -0.044, +0.024 no pcRoot
  // Centro do grupo nos slots 2 e 4: centro em x = -0.044 -> slot 2 em -0.068 local, slot 4 em +0.068 local
  group.add(createRamStick(-0.068));
  group.add(createRamStick(0.068));

  const basePosition = new THREE.Vector3(-0.044, 1.62, -0.125);
  group.position.copy(basePosition);

  // Elementos didáticos de Dual Channel (visíveis quando RAM está selecionada)
  const dualChannelGroup = new THREE.Group();
  dualChannelGroup.name = 'DualChannelOverlay';
  dualChannelGroup.visible = false;

  // Arcos ciano conectando slots 2 e 4 até a CPU
  const arcMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x38bdf8,
    emissiveIntensity: 1.2,
    roughness: 0.2
  });

  const arcCurve1 = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.112, 1.48, -0.08),
    new THREE.Vector3(-0.28, 1.40, 0.05),
    new THREE.Vector3(-0.48, 1.56, -0.10)
  ]);
  const arcCurve2 = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.024, 1.42, -0.08),
    new THREE.Vector3(-0.22, 1.32, 0.08),
    new THREE.Vector3(-0.48, 1.52, -0.10)
  ]);
  const arc1 = new THREE.Mesh(new THREE.TubeGeometry(arcCurve1, 24, 0.012, 8, false), arcMat);
  const arc2 = new THREE.Mesh(new THREE.TubeGeometry(arcCurve2, 24, 0.012, 8, false), arcMat);
  dualChannelGroup.add(arc1, arc2);

  // Badges numéricos 1, 2, 3, 4 sobre os 4 slots DIMM
  const slotXs = [-0.18, -0.112, -0.044, 0.024];
  const slotLabels = slotXs.map((sx, idx) => {
    const el = document.createElement('div');
    el.className = idx === 1 || idx === 3 ? 'ram-slot-badge is-dual' : 'ram-slot-badge';
    el.textContent = String(idx + 1);
    const obj = new CSS2DObject(el);
    obj.position.set(sx, 1.37, -0.15);
    obj.visible = false;
    dualChannelGroup.add(obj);
    return obj;
  });

  const dcEl = document.createElement('div');
  dcEl.className = 'scene-badge scene-badge--cyan';
  dcEl.textContent = 'DUAL CHANNEL (SLOTS 2 E 4)';
  const dcLabel = new CSS2DObject(dcEl);
  dcLabel.position.set(-0.22, 1.30, 0.12);
  dcLabel.visible = false;
  dualChannelGroup.add(dcLabel);

  function setDualChannelVisible(show) {
    dualChannelGroup.visible = show;
    dcLabel.visible = show;
    for (const lbl of slotLabels) {
      lbl.visible = show;
    }
  }

  return {
    group,
    dualChannelGroup,
    arcMat,
    setDualChannelVisible,
    rgbMaterials,
    basePosition,
    labelAnchor: new THREE.Vector3(0.05, 0.25, 0.05)
  };
}
