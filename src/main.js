import "./styles/main.css";
import { soundEngine } from "./audio/soundEngine.js";
import { initPreloader } from "./components/preloader.js";
import { initFormulaSwatches } from "./components/formulaSwatches.js";
import { initHotspots } from "./components/hotspots.js";
import { initExplodedLayers } from "./components/explodedLayers.js";
import { initSkinSimulator } from "./components/skinSimulator.js";
import { initCheckoutDrawer } from "./components/checkoutDrawer.js";
import { initWorldClocks } from "./components/worldClocks.js";
import { initScroll } from "./utils/scroll.js";

document.addEventListener("DOMContentLoaded", () => {
  // Initialize Sound Control Header Button
  const soundToggleBtn = document.getElementById("btn-sound-toggle");
  const soundStatusText = document.getElementById("sound-status-text");
  const audioEq = document.querySelector(".audio-eq");

  if (soundToggleBtn) {
    soundToggleBtn.addEventListener("click", () => {
      const isSoundOn = soundEngine.toggleSound();
      if (soundStatusText)
        soundStatusText.textContent = isSoundOn ? "AUDIO ON" : "AUDIO OFF";
      if (audioEq) {
        if (isSoundOn) audioEq.classList.remove("paused");
        else audioEq.classList.add("paused");
      }
    });
  }

  // Initialize Components
  initFormulaSwatches();
  initHotspots();
  initExplodedLayers();
  initSkinSimulator();
  initCheckoutDrawer();
  initWorldClocks();
  initScroll();

  const headerNav = document.querySelector(".header-nav");
  if (headerNav) {
    const toggleScrim = () => {
      headerNav.classList.toggle(
        "scrolled",
        window.scrollY > window.innerHeight * 0.6
      );
    };
    window.addEventListener("scroll", toggleScrim, { passive: true });
    toggleScrim();
  }

  // Preloader reveal
  initPreloader(() => {
    console.log("Talinn Landing Page Initialized.");
  });
});
