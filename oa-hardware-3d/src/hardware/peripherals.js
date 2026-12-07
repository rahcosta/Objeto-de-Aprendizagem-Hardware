import * as THREE from 'three';
import { CSS2DObject } from 'three/addons/renderers/CSS2DRenderer.js';
import { createMonitorScreenController, PALETTE } from './materials.js';

export function buildPeripherals(scene, materials) {
  const group = new THREE.Group();
  group.name = 'Peripherals';

  // 1. Monitor Widescreen à esquerda sobre a mesa
  const monitorGroup = new THREE.Group();
  monitorGroup.position.set(-1.75, 0, -0.35);
  monitorGroup.rotation.y = 0.12;

  const standBase = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.04, 0.46), materials.darkPlastic);
  standBase.position.y = 0.02;
  standBase.castShadow = true;
  standBase.receiveShadow = true;
  monitorGroup.add(standBase);

  const standNeck = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.56, 0.08), materials.darkPlastic);
  standNeck.position.set(0, 0.30, -0.06);
  standNeck.castShadow = true;
  monitorGroup.add(standNeck);

  const frame = new THREE.Mesh(new THREE.BoxGeometry(2.16, 1.24, 0.07), materials.darkPlastic);
  frame.position.set(0, 1.06, 0);
  frame.castShadow = true;
  frame.receiveShadow = true;
  monitorGroup.add(frame);

  const screenController = createMonitorScreenController();
  const screenMat = new THREE.MeshBasicMaterial({ map: screenController.texture });
  const screenPlane = new THREE.Mesh(new THREE.PlaneGeometry(2.04, 1.14), screenMat);
  screenPlane.position.set(0, 1.06, 0.038);
  monitorGroup.add(screenPlane);

  group.add(monitorGroup);

  // 2. Teclado mecânico low-poly com InstancedMesh de teclas
  const kbGroup = new THREE.Group();
  kbGroup.position.set(-1.75, 0, 0.62);
  kbGroup.rotation.y = 0.06;

  const kbBase = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.045, 0.48), materials.darkPlastic);
  kbBase.position.y = 0.0225;
  kbBase.castShadow = true;
  kbBase.receiveShadow = true;
  kbGroup.add(kbBase);

  const keycapMat = new THREE.MeshStandardMaterial({
    color: PALETTE.keycap,
    roughness: 0.6,
    metalness: 0.05
  });
  const keyGeo = new THREE.BoxGeometry(0.068, 0.028, 0.068);
  const cols = 15;
  const rows = 5;
  const keys = new THREE.InstancedMesh(keyGeo, keycapMat, cols * rows);
  keys.castShadow = true;
  const dummy = new THREE.Object3D();
  let idx = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      dummy.position.set(-0.59 + c * 0.084, 0.054, -0.15 + r * 0.076);
      dummy.scale.set(r === 4 && c >= 4 && c <= 8 ? 1.15 : 1, 1, 1);
      dummy.updateMatrix();
      keys.setMatrixAt(idx++, dummy.matrix);
    }
  }
  keys.instanceMatrix.needsUpdate = true;
  kbGroup.add(keys);
  group.add(kbGroup);

  // 3. Mousepad + Mouse branco low-poly
  const pad = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.012, 0.44), materials.darkPlastic);
  pad.position.set(-0.48, 0.006, 0.64);
  pad.receiveShadow = true;
  group.add(pad);

  const mouseMat = new THREE.MeshStandardMaterial({
    color: PALETTE.mouseWhite,
    roughness: 0.4,
    metalness: 0.05
  });
  const mouse = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 10), mouseMat);
  mouse.scale.set(0.78, 0.52, 1.25);
  mouse.position.set(-0.48, 0.052, 0.64);
  mouse.castShadow = true;
  group.add(mouse);

  // 4. Cabo do Monitor -> GPU (Saída Certa) ou Placa-Mãe (Saída Errada demonstrativa)
  const cableMat = new THREE.MeshStandardMaterial({
    color: 0x181a1c,
    roughness: 0.65,
    metalness: 0.1
  });

  // Coordenadas world considerando pcRoot em (1.10, 0, 0)
  const gpuPortWorld = new THREE.Vector3(-0.04, 1.07, -0.02);
  const moboPortWorld = new THREE.Vector3(-0.01, 1.50, -0.165);

  const curveOk = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-1.72, 0.78, -0.44),
    new THREE.Vector3(-1.35, 0.05, -0.52),
    new THREE.Vector3(-0.55, 0.04, -0.30),
    new THREE.Vector3(-0.22, 0.55, -0.06),
    gpuPortWorld
  ]);
  const cableOk = new THREE.Mesh(new THREE.TubeGeometry(curveOk, 36, 0.02, 8, false), cableMat);
  cableOk.castShadow = true;

  const plugOk = new THREE.Mesh(
    new THREE.BoxGeometry(0.08, 0.048, 0.056),
    new THREE.MeshStandardMaterial({
      color: 0x4ade80,
      emissive: 0x22c55e,
      emissiveIntensity: 0.85
    })
  );
  plugOk.position.copy(gpuPortWorld).add(new THREE.Vector3(-0.02, 0, 0));

  const curveErr = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-1.72, 0.78, -0.44),
    new THREE.Vector3(-1.35, 0.05, -0.52),
    new THREE.Vector3(-0.58, 0.04, -0.36),
    new THREE.Vector3(-0.22, 0.88, -0.22),
    moboPortWorld
  ]);
  const cableErr = new THREE.Mesh(new THREE.TubeGeometry(curveErr, 36, 0.02, 8, false), cableMat);
  cableErr.castShadow = true;
  cableErr.visible = false;

  const plugErr = new THREE.Mesh(
    new THREE.BoxGeometry(0.08, 0.048, 0.056),
    new THREE.MeshStandardMaterial({
      color: 0xf87171,
      emissive: 0xef4444,
      emissiveIntensity: 0.9
    })
  );
  plugErr.position.copy(moboPortWorld).add(new THREE.Vector3(-0.02, 0, 0));
  plugErr.visible = false;

  // Badges de demonstração na traseira
  const okEl = document.createElement('div');
  okEl.className = 'scene-badge scene-badge--ok';
  okEl.textContent = '✓ SAÍDA CERTA (PLACA DE VÍDEO)';
  const okLabel = new CSS2DObject(okEl);
  okLabel.position.copy(gpuPortWorld).add(new THREE.Vector3(-0.14, 0.16, 0));
  okLabel.visible = false;

  const errEl = document.createElement('div');
  errEl.className = 'scene-badge scene-badge--err';
  errEl.textContent = '✕ SAÍDA ERRADA (PLACA-MÃE)';
  const errLabel = new CSS2DObject(errEl);
  errLabel.position.copy(moboPortWorld).add(new THREE.Vector3(-0.14, 0.16, 0));
  errLabel.visible = false;

  group.add(cableOk, plugOk, cableErr, plugErr, okLabel, errLabel);
  scene.add(group);

  function setMonitorPortDemo(mode) {
    // mode: 'hidden' | 'correct' | 'wrong'
    if (mode === 'wrong') {
      cableOk.visible = false;
      plugOk.visible = false;
      okLabel.visible = false;
      cableErr.visible = true;
      plugErr.visible = true;
      errLabel.visible = true;
      screenController.render('no-signal');
    } else if (mode === 'correct') {
      cableOk.visible = true;
      plugOk.visible = true;
      okLabel.visible = true;
      cableErr.visible = false;
      plugErr.visible = false;
      errLabel.visible = false;
      screenController.render('bios');
    } else {
      cableOk.visible = true;
      plugOk.visible = false;
      okLabel.visible = false;
      cableErr.visible = false;
      plugErr.visible = false;
      errLabel.visible = false;
    }
  }

  return {
    group,
    screenController,
    setMonitorPortDemo
  };
}
