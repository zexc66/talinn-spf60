import { gsap } from 'gsap';

export function initPreloader(onCompleteCallback) {
  const preloader = document.getElementById('preloader');
  const counterEl = document.getElementById('preloader-counter');
  if (!preloader || !counterEl) return;

  let count = { val: 0 };

  gsap.to(count, {
    val: 100,
    duration: 2.2,
    ease: 'power2.inOut',
    onUpdate: () => {
      counterEl.textContent = String(Math.min(99, Math.floor(count.val))).padStart(2, '0');
    },
    onComplete: () => {
      // Slide up curtain reveal
      gsap.to(preloader, {
        yPercent: -100,
        duration: 1.1,
        ease: 'power4.inOut',
        onComplete: () => {
          preloader.style.display = 'none';
          if (onCompleteCallback) onCompleteCallback();
        }
      });

      // Animate Hero Content Entrance
      gsap.from('.hero-title span', {
        y: 60,
        opacity: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: 'power3.out',
        delay: 0.2
      });

      gsap.from('.hero-img-container', {
        scale: 0.9,
        opacity: 0,
        duration: 1.4,
        ease: 'power3.out',
        delay: 0.3
      });
    }
  });
}
