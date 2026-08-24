import { soundEngine } from "../audio/soundEngine.js";
import { monogramPreview } from "../utils/monogram.js";

export function initCheckoutDrawer() {
  const backdrop = document.getElementById("drawer-backdrop");
  const openBtns = document.querySelectorAll(".js-open-drawer");
  const closeBtn = document.getElementById("drawer-close");
  const sizeOptions = document.querySelectorAll(".size-option");
  const engraveInput = document.getElementById("engrave-input");
  const engraverText = document.getElementById("engraver-text");
  const priceDisplay = document.getElementById("drawer-price-val");
  const btnAddToCart = document.getElementById("btn-add-to-cart");

  const prices = {
    "50ml": "$68",
    "100ml": "$112",
    "15ml": "$28",
  };

  const openDrawer = () => {
    soundEngine.playChime();
    if (backdrop) backdrop.classList.add("active");
    document.body.style.overflow = "hidden";
  };

  const closeDrawer = () => {
    soundEngine.playClick();
    if (backdrop) backdrop.classList.remove("active");
    document.body.style.overflow = "";
  };

  openBtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      openDrawer();
    });
  });

  if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
  if (backdrop) {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeDrawer();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (
      e.key === "Escape" &&
      backdrop &&
      backdrop.classList.contains("active")
    ) {
      closeDrawer();
    }
  });

  // Size Picker
  sizeOptions.forEach((opt) => {
    opt.addEventListener("click", () => {
      soundEngine.playClick();
      sizeOptions.forEach((o) => o.classList.remove("active"));
      opt.classList.add("active");

      const size = opt.getAttribute("data-size");
      if (priceDisplay && prices[size]) {
        priceDisplay.textContent = prices[size];
      }
    });
  });

  // Monogram Engraver Live Label Preview
  if (engraveInput && engraverText) {
    engraveInput.addEventListener("input", (e) => {
      engraverText.textContent = monogramPreview(e.target.value);
    });
  }

  // Add to Bag CTA
  if (btnAddToCart) {
    btnAddToCart.addEventListener("click", () => {
      soundEngine.playChime();
      btnAddToCart.textContent = "ADDED TO BAG ✓";
      btnAddToCart.style.backgroundColor = "#b96b45";
      setTimeout(() => {
        btnAddToCart.textContent = "ADD TO BAG";
        btnAddToCart.style.backgroundColor = "";
        closeDrawer();
      }, 1500);
    });
  }
}
