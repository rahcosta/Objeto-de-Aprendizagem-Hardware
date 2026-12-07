import * as THREE from 'three';
import {
  PARTS_BY_ID,
  SPECIAL_CAMERA_PRESETS
} from './data/hardwareContent.js';
import { setupScene } from './scene/setupScene.js';
import { buildEnvironment } from './scene/environment.js';
import { createCameraRig } from './scene/cameraRig.js';
import { createSharedMaterials } from './hardware/materials.js';
import { buildPcCase } from './hardware/pcCase.js';
import { buildMotherboard } from './hardware/motherboard.js';
import { buildCpu } from './hardware/cpu.js';
import { buildCooler } from './hardware/cooler.js';
import { buildRam } from './hardware/ram.js';
import { buildSsd } from './hardware/ssd.js';
import { buildGpu } from './hardware/gpu.js';
import { buildPsu } from './hardware/psu.js';
import { buildPeripherals } from './hardware/peripherals.js';
import { createRgbController } from './effects/rgbController.js';
import { createAirflowSystem } from './effects/airflowSystem.js';
import { createLabels3D } from './ui/labels3D.js';
import { createInfoPanel } from './ui/infoPanel.js';
import { createToolbar } from './ui/toolbar.js';

const canvasContainer = document.getElementById('canvas-container');
const labelsContainer = document.getElementById('labels-container');
const srAnnouncer = document.getElementById('sr-announcer');

const { scene, camera, renderer, labelRenderer, rgbInteriorLight, resize } = setupScene(
  canvasContainer,
  labelsContainer
);

const environment = buildEnvironment(scene);
const materials = createSharedMaterials();

// Raiz do computador sobre a mesa (deslocado para a direita, deixando o monitor à esquerda)
const pcRoot = new THREE.Group();
pcRoot.name = 'PCRoot';
pcRoot.position.set(1.10, 0.0, 0.0);
scene.add(pcRoot);

const pcCase = buildPcCase(materials);
const motherboard = buildMotherboard(materials);
const cpu = buildCpu(materials);
const cooler = buildCooler(materials);
const ram = buildRam(materials);
const ssd = buildSsd(materials);
const gpu = buildGpu(materials);
const psu = buildPsu(materials);

pcRoot.add(
  pcCase.root,
  motherboard.group,
  cpu.group,
  cooler.group,
  ram.group,
  ram.dualChannelGroup,
  ssd.group,
  gpu.group,
  psu.group,
  psu.cablesGroup
);

const peripherals = buildPeripherals(scene, materials);
const airflowSystem = createAirflowSystem(pcRoot);

const rgbController = createRgbController({
  caseRgbMaterials: pcCase.rgbMaterials,
  coolerRgbMaterial: cooler.rgbMaterial,
  ramRgbMaterials: ram.rgbMaterials,
  gpuRgbMaterial: gpu.rgbMaterial,
  powerRingMat: pcCase.powerRingMat,
  rgbInteriorLight,
  fanRotors: [...pcCase.fanRotors, cooler.rotor, ...gpu.fanRotors]
});

// Estado global do Objeto de Aprendizagem
const state = {
  selectedPartId: null,
  hoveredPartId: null,
  airflowOn: false,
  pcOn: true,
  labelsVisible: true,
  largeFont: false,
  monitorDemo: 'hidden' // 'hidden' | 'wrong' | 'correct'
};

const partNodes = {
  gabinete: pcCase.chassis,
  'placa-mae': motherboard.group,
  cpu: cpu.group,
  cooler: cooler.group,
  ram: ram.group,
  ssd: ssd.group,
  gpu: gpu.group,
  fonte: psu.group
};

const pickableObjects = Object.values(partNodes);

let labels3D;
let infoPanel;
let toolbar;

const cameraRig = createCameraRig({
  camera,
  domElement: renderer.domElement,
  pickableObjects,
  onSelectPart: (partId) => selectPart(partId),
  onHoverPart: (partId) => {
    state.hoveredPartId = partId;
    labels3D?.setHovered(partId);
  }
});

function announce(text) {
  srAnnouncer.textContent = '';
  requestAnimationFrame(() => {
    srAnnouncer.textContent = text;
  });
}

function focusPartCamera(partId) {
  const part = PARTS_BY_ID[partId];
  if (!part) return;
  cameraRig.flyTo(part.camera.position, part.camera.target, 0.85);
}

function selectPart(partId) {
  const part = PARTS_BY_ID[partId];
  if (!part) return;

  state.selectedPartId = partId;
  state.monitorDemo = 'hidden';
  peripherals.setMonitorPortDemo('hidden');

  ram.setDualChannelVisible(partId === 'ram');

  if (partId === 'cpu') {
    toolbar.showToast('Cooler elevado temporariamente para revelar o soquete e o triângulo dourado.');
  } else if (partId === 'ram') {
    toolbar.showToast('Dual Channel ativo: os 2 pentes ocupam os slots 2 e 4.');
  }

  labels3D.setSelected(partId);
  infoPanel.open(partId);
  focusPartCamera(partId);
  toolbar.syncState(state);
  announce(`Componente selecionado: ${part.name}. ${part.whatIs}`);
}

function clearSelectionAndResetCamera() {
  state.selectedPartId = null;
  state.monitorDemo = 'hidden';
  peripherals.setMonitorPortDemo('hidden');
  ram.setDualChannelVisible(false);
  infoPanel.close();
  labels3D.setSelected(null);
  cameraRig.reset();
  toolbar.syncState(state);
}

labels3D = createLabels3D({
  anchorsByPartId: {
    gabinete: { parent: pcCase.root, offset: pcCase.labelAnchor },
    'placa-mae': { parent: motherboard.group, offset: motherboard.labelAnchor },
    cpu: { parent: cpu.group, offset: cpu.labelAnchor },
    cooler: { parent: cooler.group, offset: cooler.labelAnchor },
    ram: { parent: ram.group, offset: ram.labelAnchor },
    ssd: { parent: ssd.group, offset: ssd.labelAnchor },
    gpu: { parent: gpu.group, offset: gpu.labelAnchor },
    fonte: { parent: psu.group, offset: psu.labelAnchor }
  },
  onSelectPart: (partId) => selectPart(partId)
});

infoPanel = createInfoPanel({
  onClose: () => {
    state.selectedPartId = null;
    state.monitorDemo = 'hidden';
    peripherals.setMonitorPortDemo('hidden');
    ram.setDualChannelVisible(false);
    labels3D.setSelected(null);
    toolbar.syncState(state);
  },
  onSelectPart: (partId) => selectPart(partId),
  onInteractiveAction: (actionType) => {
    if (actionType === 'toggleAirflow') {
      state.airflowOn = true;
      airflowSystem.setVisible(true);
      cameraRig.flyTo(
        PARTS_BY_ID.gabinete.camera.position,
        PARTS_BY_ID.gabinete.camera.target,
        0.85
      );
      toolbar.showToast('Airflow: ar frio entra pela frente e ar quente sai atrás e por cima.');
      toolbar.syncState(state);
    } else if (actionType === 'showBiosXmp') {
      if (!state.pcOn) {
        state.pcOn = true;
      }
      peripherals.screenController.render('bios');
      cameraRig.flyTo(
        SPECIAL_CAMERA_PRESETS.biosScreen.position,
        SPECIAL_CAMERA_PRESETS.biosScreen.target,
        0.9
      );
      toolbar.showToast('BIOS: Perfil XMP/EXPO ativado eleva a memória para 6000 MT/s.');
      toolbar.syncState(state);
    } else if (actionType === 'demoMonitorWrong') {
      state.monitorDemo = 'wrong';
      peripherals.setMonitorPortDemo('wrong');
      cameraRig.flyTo(
        SPECIAL_CAMERA_PRESETS.rearIo.position,
        SPECIAL_CAMERA_PRESETS.rearIo.target,
        0.9
      );
      toolbar.showToast('Erro clássico: monitor ligado na placa-mãe ignora a placa de vídeo dedicada!');
      toolbar.syncState(state);
    } else if (actionType === 'demoMonitorCorrect') {
      state.monitorDemo = 'correct';
      if (!state.pcOn) state.pcOn = true;
      peripherals.setMonitorPortDemo('correct');
      cameraRig.flyTo(
        SPECIAL_CAMERA_PRESETS.rearIo.position,
        SPECIAL_CAMERA_PRESETS.rearIo.target,
        0.9
      );
      toolbar.showToast('Saída certa: cabo conectado diretamente na placa de vídeo!');
      toolbar.syncState(state);
    }
  }
});

toolbar = createToolbar({
  onResetCamera: () => clearSelectionAndResetCamera(),
  onSelectPart: (partId) => selectPart(partId),
  onToggleAirflow: () => {
    state.airflowOn = !state.airflowOn;
    airflowSystem.setVisible(state.airflowOn);
    if (state.airflowOn) {
      toolbar.showToast('Fluxo de ar (Airflow): setas azuis entram pela frente; laranjas saem atrás e em cima.');
    }
    toolbar.syncState(state);
  },
  onTogglePower: () => {
    state.pcOn = !state.pcOn;
    if (!state.pcOn) {
      peripherals.screenController.render('off');
      toolbar.showToast('Computador desligado: ventoinhas, LEDs RGB e sinal de vídeo desativados.');
    } else {
      peripherals.screenController.render(state.monitorDemo === 'wrong' ? 'no-signal' : 'bios');
      toolbar.showToast('Computador ligado: alimentação distribuída e tela inicializada na BIOS.');
    }
    toolbar.syncState(state);
  },
  onToggleLabels: () => {
    state.labelsVisible = !state.labelsVisible;
    labels3D.setVisible(state.labelsVisible);
    toolbar.syncState(state);
  },
  onToggleFontScale: () => {
    state.largeFont = !state.largeFont;
    document.body.classList.toggle('large-font', state.largeFont);
    toolbar.syncState(state);
  }
});

toolbar.syncState(state);

window.addEventListener('resize', resize);

// Loop principal usando THREE.Timer (padrão Three.js r186)
const timer = new THREE.Timer();
timer.connect(document);

function animate() {
  timer.update();
  const rawDelta = timer.getDelta();
  const dt = Math.min(rawDelta, 0.05);
  const dtAnim = Math.min(rawDelta, 0.25);
  const elapsed = timer.getElapsed();
  const lerpAlpha = 1 - Math.exp(-7.5 * dtAnim);

  // Eleva o cooler suavemente apenas ao inspecionar a CPU
  const targetCoolerPos =
    state.selectedPartId === 'cpu' ? cooler.inspectCpuPosition : cooler.basePosition;
  cooler.group.position.lerp(targetCoolerPos, lerpAlpha);

  // Atenua suavemente a visibilidade do vidro temperado ao inspecionar peças internas
  const inspectingInternal = Boolean(state.selectedPartId && state.selectedPartId !== 'gabinete');
  const targetGlassOpacity = inspectingInternal ? 0.0 : 0.16;
  pcCase.glassMaterial.opacity += (targetGlassOpacity - pcCase.glassMaterial.opacity) * lerpAlpha;
  pcCase.glassGroup.visible = pcCase.glassMaterial.opacity > 0.015;

  // Pulso sutil dos arcos de Dual Channel quando RAM está selecionada
  if (ram.dualChannelGroup.visible) {
    ram.arcMat.emissiveIntensity = 1.0 + Math.sin(elapsed * 5.0) * 0.45;
  }

  // Atualização dos sistemas da cena
  environment.update(elapsed);
  rgbController.update(dt, elapsed, {
    pcOn: state.pcOn,
    airflowOn: state.airflowOn
  });
  airflowSystem.update(elapsed);
  cameraRig.update(dtAnim);

  renderer.render(scene, camera);
  labelRenderer.render(scene, camera);
}

renderer.setAnimationLoop(animate);
