import { soundEngine } from '../audio/soundEngine.js';

export function initExplodedLayers() {
  const stack = document.getElementById('exploded-stack');
  const layers = document.querySelectorAll('.exploded-layer');
  const cards = document.querySelectorAll('.exploded-card');
  const toggleBtn = document.getElementById('btn-explode-toggle');

  if (!stack) return;

  let isExpanded = false;

  const setLayerState = (expanded) => {
    isExpanded = expanded;
    if (isExpanded) {
      stack.classList.add('expanded');
      if (toggleBtn) toggleBtn.textContent = 'Collapse Formula Stack';
    } else {
      stack.classList.remove('expanded');
      if (toggleBtn) toggleBtn.textContent = 'Explode 3D Formula Stack';
    }
  };

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      soundEngine.playChime();
      setLayerState(!isExpanded);
    });
  }

  // Mouse Move Tilt Depth Effect
  const stage = document.querySelector('.exploded-stage');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (stage && !prefersReducedMotion) {
    stage.addEventListener('mousemove', (e) => {
      const rect = stage.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      
      stack.style.transform = `rotateX(${25 - y * 30}deg) rotateY(${-15 + x * 30}deg)`;
    });

    stage.addEventListener('mouseleave', () => {
      stack.style.transform = `rotateX(25deg) rotateY(-15deg)`;
    });
  }

  // Interactive Layer Hover/Selection
  layers.forEach((layer, idx) => {
    layer.addEventListener('click', () => {
      soundEngine.playClick();
      cards.forEach(c => c.classList.remove('active'));
      if (cards[idx]) cards[idx].classList.add('active');
    });

    layer.addEventListener('mouseenter', () => soundEngine.playClick());
  });

  cards.forEach((card, idx) => {
    card.addEventListener('mouseenter', () => {
      soundEngine.playClick();
      cards.forEach(c => c.classList.remove('active'));
      card.classList.add('active');
    });
  });
}
