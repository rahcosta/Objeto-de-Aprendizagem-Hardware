import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { DEFAULT_CAMERA_PRESET } from '../data/hardwareContent.js';

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

export function createCameraRig({
  camera,
  domElement,
  pickableObjects,
  onSelectPart,
  onHoverPart
}) {
  const controls = new OrbitControls(camera, domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.065;
  controls.minDistance = 0.9;
  controls.maxDistance = 12.0;
  controls.minPolarAngle = 0.12;
  controls.maxPolarAngle = Math.PI * 0.49;

  // Posição inicial (Frame 0 fiel ao vídeo)
  camera.position.set(...DEFAULT_CAMERA_PRESET.position);
  controls.target.set(...DEFAULT_CAMERA_PRESET.target);
  controls.update();

  let anim = null;
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const downPos = { x: 0, y: 0 };
  let lastHoveredId = null;

  function flyTo(positionArr, targetArr, duration = 0.85) {
    const destPos = new THREE.Vector3(...positionArr);
    const destTarget = new THREE.Vector3(...targetArr);

    if (duration <= 0) {
      camera.position.copy(destPos);
      controls.target.copy(destTarget);
      controls.update();
      anim = null;
      return;
    }

    anim = {
      startPos: camera.position.clone(),
      startTarget: controls.target.clone(),
      destPos,
      destTarget,
      startTimeMs: performance.now(),
      durationMs: duration * 1000
    };
  }

  function reset() {
    flyTo(DEFAULT_CAMERA_PRESET.position, DEFAULT_CAMERA_PRESET.target, 0.85);
  }

  function findPartId(object) {
    let curr = object;
    while (curr) {
      if (curr.userData && curr.userData.partId) {
        return curr.userData.partId;
      }
      curr = curr.parent;
    }
    return null;
  }

  function updatePointerNDC(event) {
    const rect = domElement.getBoundingClientRect();
    pointer.set(
      ((event.clientX - rect.left) / rect.width) * 2 - 1,
      -((event.clientY - rect.top) / rect.height) * 2 + 1
    );
  }

  function pickAt(event) {
    updatePointerNDC(event);
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(pickableObjects, true);
    for (const h of hits) {
      if (!h.object.visible) continue;
      const partId = findPartId(h.object);
      if (partId) return partId;
    }
    return null;
  }

  domElement.addEventListener('pointerdown', (e) => {
    downPos.x = e.clientX;
    downPos.y = e.clientY;
    // Se o usuário começar a girar manualmente, interrompe transição automática
    if (e.button === 0 || e.button === 2) {
      anim = null;
    }
  });

  domElement.addEventListener('pointermove', (e) => {
    // Enquanto arrasta para orbitar, não recalcula hover
    if (e.buttons !== 0) return;
    const hitId = pickAt(e);
    domElement.style.cursor = hitId ? 'pointer' : 'grab';
    if (hitId !== lastHoveredId) {
      lastHoveredId = hitId;
      onHoverPart?.(hitId);
    }
  });

  domElement.addEventListener('pointerup', (e) => {
    if (e.button !== 0) return;
    const moved = Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y);
    if (moved > 6) return; // foi arraste de órbita, não clique
    const hitId = pickAt(e);
    if (hitId) {
      onSelectPart(hitId);
    }
  });

  function update(dt) {
    if (anim) {
      const elapsedMs = performance.now() - anim.startTimeMs;
      const raw = Math.min(1, elapsedMs / anim.durationMs);
      const t = easeOutCubic(raw);
      camera.position.lerpVectors(anim.startPos, anim.destPos, t);
      controls.target.lerpVectors(anim.startTarget, anim.destTarget, t);
      if (raw >= 1) anim = null;
    }
    controls.update(dt);
  }

  return { controls, flyTo, reset, update };
}
