import { soundEngine } from '../audio/soundEngine.js';

export function initHotspots() {
  const hotspots = document.querySelectorAll('.hotspot');

  hotspots.forEach(hotspot => {
    const pin = hotspot.querySelector('.hotspot-pin');
    
    if (pin) {
      pin.addEventListener('click', (e) => {
        e.stopPropagation();
        soundEngine.playClick();
        
        const isActive = hotspot.classList.contains('active');
        hotspots.forEach(h => h.classList.remove('active'));
        
        if (!isActive) {
          hotspot.classList.add('active');
        }
      });

      pin.addEventListener('mouseenter', () => {
        soundEngine.playClick();
      });

      pin.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          pin.click();
        }
      });
    }
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.hotspot')) {
      hotspots.forEach(h => h.classList.remove('active'));
    }
  });
}
