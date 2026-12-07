import * as THREE from 'three';
import { CSS2DRenderer } from 'three/addons/renderers/CSS2DRenderer.js';
import { PALETTE, createSkyGradientTexture } from '../hardware/materials.js';

export function setupScene(canvasContainer, labelsContainer) {
  const width = canvasContainer.clientWidth || window.innerWidth;
  const height = canvasContainer.clientHeight || window.innerHeight;

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: 'high-performance'
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(width, height);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  canvasContainer.appendChild(renderer.domElement);

  const labelRenderer = new CSS2DRenderer();
  labelRenderer.setSize(width, height);
  labelRenderer.domElement.style.position = 'absolute';
  labelRenderer.domElement.style.top = '0';
  labelRenderer.domElement.style.left = '0';
  labelRenderer.domElement.style.pointerEvents = 'none';
  labelsContainer.appendChild(labelRenderer.domElement);

  const scene = new THREE.Scene();
  scene.background = createSkyGradientTexture();
  scene.fog = new THREE.Fog(PALETTE.skyHorizon, 32, 85);

  const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 140);

  // Luz ambiente hemisférica (céu azul em cima + rebote quente da mesa embaixo)
  const hemiLight = new THREE.HemisphereLight(0xb9d3ec, 0x895935, 1.08);
  scene.add(hemiLight);

  // Sol principal (diagonal frontal-superior-direita)
  const sunLight = new THREE.DirectionalLight(0xfff7e8, 2.05);
  sunLight.position.set(7, 13, 9);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(2048, 2048);
  sunLight.shadow.camera.near = 1;
  sunLight.shadow.camera.far = 36;
  sunLight.shadow.camera.left = -8;
  sunLight.shadow.camera.right = 8;
  sunLight.shadow.camera.top = 8;
  sunLight.shadow.camera.bottom = -8;
  sunLight.shadow.bias = -0.0005;
  sunLight.shadow.normalBias = 0.02;
  scene.add(sunLight);

  // Preenchimento frontal-esquerdo suave para manter peças escuras internas legíveis
  const fillLight = new THREE.DirectionalLight(0xdbeafe, 0.72);
  fillLight.position.set(-6, 5, 8);
  scene.add(fillLight);

  // Preenchimento traseiro suave para deixar portas I/O e saída de vídeo traseiras legíveis
  const rearFillLight = new THREE.DirectionalLight(0xe0f2fe, 0.9);
  rearFillLight.position.set(-8, 5, -6);
  scene.add(rearFillLight);

  // Luz interna RGB reativa ao estado Ligado/Desligado (centrada em pcRoot)
  const rgbInteriorLight = new THREE.PointLight(0x00e5ff, 1.4, 3.2, 2);
  rgbInteriorLight.position.set(1.1, 1.15, 0.18);
  scene.add(rgbInteriorLight);

  function resize() {
    const w = canvasContainer.clientWidth || window.innerWidth;
    const h = canvasContainer.clientHeight || window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    labelRenderer.setSize(w, h);
  }

  return {
    scene,
    camera,
    renderer,
    labelRenderer,
    rgbInteriorLight,
    resize
  };
}
