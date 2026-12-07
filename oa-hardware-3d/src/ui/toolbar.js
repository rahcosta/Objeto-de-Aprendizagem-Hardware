import { HARDWARE_PARTS } from '../data/hardwareContent.js';

export function createToolbar({
  onResetCamera,
  onSelectPart,
  onToggleAirflow,
  onTogglePower,
  onToggleLabels,
  onToggleFontScale
}) {
  const btnResetCam = document.getElementById('btn-reset-cam');
  const btnPartsMenu = document.getElementById('btn-parts-menu');
  const partsDrawer = document.getElementById('parts-drawer');
  const partsList = document.getElementById('parts-list');
  const btnFontScale = document.getElementById('btn-font-scale');
  const btnHelp = document.getElementById('btn-help');
  const helpModal = document.getElementById('help-modal');
  const btnCloseHelp = document.getElementById('btn-close-help');
  const sceneToast = document.getElementById('scene-toast');

  const btnAirflow = document.getElementById('btn-airflow');
  const btnPower = document.getElementById('btn-power');
  const powerLabel = document.getElementById('power-label');
  const btnLabels = document.getElementById('btn-labels');

  let toastTimer = null;
  const listButtons = new Map();

  // Povoa menu acessível com os 8 componentes na ordem didática
  for (const part of HARDWARE_PARTS) {
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'parts-list-btn';
    btn.dataset.partId = part.id;

    const num = document.createElement('span');
    num.className = 'parts-num';
    num.textContent = String(part.order);

    const name = document.createElement('span');
    name.textContent = part.name;

    btn.append(num, name);
    btn.addEventListener('click', () => {
      partsDrawer.hidden = true;
      btnPartsMenu.setAttribute('aria-expanded', 'false');
      onSelectPart(part.id);
    });

    li.appendChild(btn);
    partsList.appendChild(li);
    listButtons.set(part.id, btn);
  }

  btnResetCam.addEventListener('click', onResetCamera);

  btnPartsMenu.addEventListener('click', () => {
    const opening = partsDrawer.hidden;
    partsDrawer.hidden = !opening;
    btnPartsMenu.setAttribute('aria-expanded', String(opening));
  });

  btnFontScale.addEventListener('click', onToggleFontScale);

  function setHelpOpen(open) {
    helpModal.hidden = !open;
    btnHelp.setAttribute('aria-expanded', String(open));
  }
  btnHelp.addEventListener('click', () => setHelpOpen(helpModal.hidden));
  btnCloseHelp.addEventListener('click', () => setHelpOpen(false));
  helpModal.addEventListener('click', (e) => {
    if (e.target === helpModal) setHelpOpen(false);
  });

  btnAirflow.addEventListener('click', onToggleAirflow);
  btnPower.addEventListener('click', onTogglePower);
  btnLabels.addEventListener('click', onToggleLabels);

  // Atalhos de teclado (1-8, A, P, L, Esc)
  window.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    if (!helpModal.hidden && e.key === 'Escape') {
      setHelpOpen(false);
      return;
    }

    const numKey = Number(e.key);
    if (numKey >= 1 && numKey <= HARDWARE_PARTS.length) {
      onSelectPart(HARDWARE_PARTS[numKey - 1].id);
      return;
    }

    const k = e.key.toLowerCase();
    if (k === 'a') onToggleAirflow();
    else if (k === 'p') onTogglePower();
    else if (k === 'l') onToggleLabels();
    else if (e.key === 'Escape') onResetCamera();
  });

  function showToast(message, durationMs = 3600) {
    if (toastTimer) clearTimeout(toastTimer);
    sceneToast.textContent = message;
    sceneToast.hidden = false;
    toastTimer = setTimeout(() => {
      sceneToast.hidden = true;
    }, durationMs);
  }

  function syncState(state) {
    btnAirflow.classList.toggle('is-active', state.airflowOn);
    btnAirflow.setAttribute('aria-pressed', String(state.airflowOn));

    btnPower.classList.toggle('is-active', state.pcOn);
    btnPower.setAttribute('aria-pressed', String(state.pcOn));
    powerLabel.textContent = state.pcOn ? 'PC ligado' : 'PC desligado';

    btnLabels.classList.toggle('is-active', state.labelsVisible);
    btnLabels.setAttribute('aria-pressed', String(state.labelsVisible));

    btnFontScale.setAttribute('aria-pressed', String(state.largeFont));

    for (const [id, btn] of listButtons.entries()) {
      btn.classList.toggle('is-selected', id === state.selectedPartId);
    }
  }

  return { syncState, showToast };
}
