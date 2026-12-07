import { CSS2DObject } from 'three/addons/renderers/CSS2DRenderer.js';
import { HARDWARE_PARTS } from '../data/hardwareContent.js';

export function createLabels3D({ anchorsByPartId, onSelectPart }) {
  const pills = new Map();

  for (const part of HARDWARE_PARTS) {
    const anchorInfo = anchorsByPartId[part.id];
    if (!anchorInfo) continue;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'part-pill';
    btn.dataset.partId = part.id;
    btn.setAttribute('aria-label', `Selecionar ${part.name}`);

    const dot = document.createElement('span');
    dot.className = 'part-pill-dot';

    const text = document.createElement('span');
    text.textContent = part.pillLabel;

    btn.append(dot, text);
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      onSelectPart(part.id);
    });

    const obj = new CSS2DObject(btn);
    obj.position.copy(anchorInfo.offset);
    anchorInfo.parent.add(obj);

    pills.set(part.id, { obj, el: btn });
  }

  function setVisible(visible) {
    for (const { obj, el } of pills.values()) {
      obj.visible = visible;
      el.classList.toggle('is-hidden', !visible);
    }
  }

  function setSelected(selectedId) {
    for (const [id, { el }] of pills.entries()) {
      el.classList.toggle('is-selected', id === selectedId);
    }
  }

  function setHovered(hoveredId) {
    for (const [id, { el }] of pills.entries()) {
      el.classList.toggle('is-hovered', id === hoveredId);
    }
  }

  return { setVisible, setSelected, setHovered };
}
