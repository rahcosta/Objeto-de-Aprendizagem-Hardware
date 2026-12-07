import { HARDWARE_PARTS, PARTS_BY_ID } from '../data/hardwareContent.js';

export function createInfoPanel({ onClose, onSelectPart, onInteractiveAction }) {
  const panelEl = document.getElementById('info-panel');
  const categoryEl = document.getElementById('panel-category');
  const titleEl = document.getElementById('panel-title');
  const whatEl = document.getElementById('panel-what');
  const purposeEl = document.getElementById('panel-purpose');
  const analogyEl = document.getElementById('panel-analogy');
  const tipsEl = document.getElementById('panel-tips');
  const actionsEl = document.getElementById('panel-interactive-actions');
  const quizQuestionEl = document.getElementById('quiz-question');
  const quizOptionsEl = document.getElementById('quiz-options');
  const quizFeedbackEl = document.getElementById('quiz-feedback');
  const counterEl = document.getElementById('part-counter');
  const btnClose = document.getElementById('btn-close-panel');
  const btnPrev = document.getElementById('btn-prev-part');
  const btnNext = document.getElementById('btn-next-part');
  const panelBody = document.getElementById('panel-body');

  let currentId = null;

  function renderQuiz(part) {
    quizQuestionEl.textContent = part.quiz.question;
    quizOptionsEl.innerHTML = '';
    quizFeedbackEl.hidden = true;
    quizFeedbackEl.className = 'quiz-feedback';
    quizFeedbackEl.textContent = '';

    part.quiz.options.forEach((optText, index) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-option-btn';
      btn.textContent = optText;
      btn.addEventListener('click', () => {
        const isCorrect = index === part.quiz.correctIndex;
        const allBtns = quizOptionsEl.querySelectorAll('button');
        allBtns.forEach((b, bIdx) => {
          b.disabled = true;
          if (bIdx === part.quiz.correctIndex) {
            b.classList.add('is-correct');
          } else if (bIdx === index && !isCorrect) {
            b.classList.add('is-wrong');
          }
        });
        quizFeedbackEl.hidden = false;
        quizFeedbackEl.className = `quiz-feedback ${isCorrect ? 'is-correct' : 'is-wrong'}`;
        quizFeedbackEl.textContent = isCorrect
          ? part.quiz.feedbackCorrect
          : part.quiz.feedbackWrong;
      });
      quizOptionsEl.appendChild(btn);
    });
  }

  function renderActions(part) {
    actionsEl.innerHTML = '';
    if (!part.interactiveAction) return;

    if (part.interactiveAction.type === 'demoMonitorPort') {
      const btnWrong = document.createElement('button');
      btnWrong.type = 'button';
      btnWrong.className = 'action-cta';
      btnWrong.textContent = '1. Simular erro clássico: ligar monitor na placa-mãe';
      btnWrong.addEventListener('click', () => onInteractiveAction('demoMonitorWrong'));

      const btnCorrect = document.createElement('button');
      btnCorrect.type = 'button';
      btnCorrect.className = 'action-cta';
      btnCorrect.textContent = '2. Corrigir: conectar monitor na placa de vídeo';
      btnCorrect.addEventListener('click', () => onInteractiveAction('demoMonitorCorrect'));

      actionsEl.append(btnWrong, btnCorrect);
      return;
    }

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'action-cta';
    btn.textContent = part.interactiveAction.label;
    btn.addEventListener('click', () => onInteractiveAction(part.interactiveAction.type));
    actionsEl.appendChild(btn);
  }

  function open(partId) {
    const part = PARTS_BY_ID[partId];
    if (!part) return;
    currentId = partId;

    categoryEl.textContent = `${part.order}/8 · ${part.category}`;
    titleEl.textContent = part.name;
    whatEl.textContent = part.whatIs;
    purposeEl.textContent = part.purpose;
    analogyEl.textContent = part.analogy;

    tipsEl.innerHTML = '';
    for (const tip of part.tips) {
      const li = document.createElement('li');
      li.textContent = tip;
      tipsEl.appendChild(li);
    }

    renderActions(part);
    renderQuiz(part);

    counterEl.textContent = `${part.order} / ${HARDWARE_PARTS.length}`;
    panelEl.classList.add('is-open');
    panelEl.setAttribute('aria-hidden', 'false');
    document.body.classList.add('panel-open');
    panelBody.scrollTop = 0;
  }

  function close() {
    currentId = null;
    panelEl.classList.remove('is-open');
    panelEl.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('panel-open');
  }

  btnClose.addEventListener('click', () => {
    close();
    onClose?.();
  });

  btnPrev.addEventListener('click', () => {
    if (!currentId) return;
    const idx = HARDWARE_PARTS.findIndex((p) => p.id === currentId);
    const prevIdx = (idx - 1 + HARDWARE_PARTS.length) % HARDWARE_PARTS.length;
    onSelectPart(HARDWARE_PARTS[prevIdx].id);
  });

  btnNext.addEventListener('click', () => {
    if (!currentId) return;
    const idx = HARDWARE_PARTS.findIndex((p) => p.id === currentId);
    const nextIdx = (idx + 1) % HARDWARE_PARTS.length;
    onSelectPart(HARDWARE_PARTS[nextIdx].id);
  });

  return { open, close };
}
