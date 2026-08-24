import { soundEngine } from "../audio/soundEngine.js";
import { collagenRetained, uvDefense } from "../utils/metrics.js";

export function initSkinSimulator() {
  const slider = document.getElementById("sim-range");
  const divider = document.querySelector(".sim-divider-line");
  const knob = document.querySelector(".sim-handle-knob");
  const unprotectedImg = document.querySelector(".sim-img-unprotected");
  const timelineLabel = document.getElementById("sim-year-label");
  const collagenVal = document.getElementById("sim-collagen-val");
  const UVProtectionVal = document.getElementById("sim-uv-val");

  if (!slider || !unprotectedImg) return;

  const updateSimulator = (val) => {
    // val is 0 (Day 1) to 10 (Year 10)
    const percentage = (val / 10) * 100;

    // Update clip path on unprotected image
    unprotectedImg.style.clipPath = `polygon(0 0, ${percentage}% 0, ${percentage}% 100%, 0 100%)`;
    if (divider) divider.style.left = `${percentage}%`;
    if (knob) knob.style.left = `${percentage}%`;

    // Dynamic metrics computation
    if (timelineLabel) {
      timelineLabel.textContent =
        val === "0" ? "Day 1 (Baseline)" : `Year ${val} Exposure`;
    }

    // Photoaging degradation simulation factor
    const retained = collagenRetained(Number(val));
    const defense = uvDefense(Number(val));

    if (collagenVal) collagenVal.textContent = `${retained}%`;
    if (UVProtectionVal) UVProtectionVal.textContent = `${defense}%`;

    // Filter shift on unprotected view as years advance
    const sepiaVal = (val / 10) * 0.45;
    const contrastVal = 1 + (val / 10) * 0.35;
    unprotectedImg.style.filter = `contrast(${contrastVal}) saturate(${1 - val * 0.04}) brightness(${1 - val * 0.02}) sepia(${sepiaVal})`;
  };

  slider.addEventListener("input", (e) => {
    updateSimulator(e.target.value);
    soundEngine.playClick();
  });

  // Enable dragging on the knob directly
  let isDragging = false;
  const viewer = document.querySelector(".sim-viewer");

  if (viewer) {
    const handleMove = (clientX) => {
      const rect = viewer.getBoundingClientRect();
      let pos = (clientX - rect.left) / rect.width;
      pos = Math.max(0, Math.min(1, pos));
      const yearVal = Math.round(pos * 10);
      slider.value = yearVal;
      updateSimulator(yearVal);
    };

    viewer.addEventListener("mousedown", (e) => {
      isDragging = true;
      handleMove(e.clientX);
    });

    window.addEventListener("mousemove", (e) => {
      if (isDragging) handleMove(e.clientX);
    });

    window.addEventListener("mouseup", () => {
      isDragging = false;
    });

    // Touch support
    viewer.addEventListener("touchstart", (e) => {
      if (e.touches.length > 0) handleMove(e.touches[0].clientX);
    });

    viewer.addEventListener("touchmove", (e) => {
      if (e.touches.length > 0) handleMove(e.touches[0].clientX);
    });
  }
}
