import { soundEngine } from '../audio/soundEngine.js';

export function initFormulaSwatches() {
  const swatchBtns = document.querySelectorAll('.swatch-btn');
  const heroImgContainer = document.querySelector('.hero-img-container');
  const activeSwatchTitle = document.getElementById('active-swatch-name');
  const activeSwatchDesc = document.getElementById('active-swatch-desc');

  const swatchData = {
    dewy: {
      name: 'Dewy Glow Finish',
      desc: 'Infused with botanical squalane & hyaluronic micro-spheres for radiant, light-reflective hydration.',
      class: 'swatch-dewy'
    },
    matte: {
      name: 'Matte Dry-Touch',
      desc: 'Silica-microbead matrix absorbs excess sebum instantly, leaving a velvety zero-shine poreless veil.',
      class: 'swatch-matte'
    },
    sensitive: {
      name: 'Sensitive Calming Shield',
      desc: 'Formulated with 5% colloidal oat & bisabolol to neutralize redness while blocking 98.3% of solar radiation.',
      class: 'swatch-sensitive'
    }
  };

  swatchBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const type = btn.getAttribute('data-swatch');
      if (!swatchData[type]) return;

      soundEngine.playClick();

      swatchBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      if (heroImgContainer) {
        heroImgContainer.classList.remove('swatch-dewy', 'swatch-matte', 'swatch-sensitive');
        heroImgContainer.classList.add(swatchData[type].class);
      }

      if (activeSwatchTitle) activeSwatchTitle.textContent = swatchData[type].name;
      if (activeSwatchDesc) activeSwatchDesc.textContent = swatchData[type].desc;
    });

    btn.addEventListener('mouseenter', () => soundEngine.playClick());
  });
}
