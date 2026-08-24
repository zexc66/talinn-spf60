import { describe, it, expect } from "vitest";
import { collagenRetained, uvDefense } from "../src/utils/metrics.js";
import { boutiqueStatus } from "../src/utils/boutique.js";
import { monogramPreview } from "../src/utils/monogram.js";

describe("Exposure Timeline metrics", () => {
  it("Day 1 baseline preserves 99% collagen", () => {
    expect(collagenRetained(0)).toBe(99);
  });

  it("Year 5 retains 75% collagen", () => {
    expect(collagenRetained(5)).toBe(75);
  });

  it("collagen never drops below the 45% floor", () => {
    expect(collagenRetained(20)).toBe(45);
  });

  it("UV defense starts at the Shield Complex claim of 98.3%", () => {
    expect(uvDefense(0)).toBe("98.3");
  });

  it("UV defense decays to 96.8% by Year 10", () => {
    expect(uvDefense(10)).toBe("96.8");
  });
});

describe("Boutique Hours", () => {
  it("opens at 10:00 sharp", () => {
    expect(boutiqueStatus(10)).toEqual({ text: "OPEN BOUTIQUE", open: true });
  });

  it("is open through 18:00", () => {
    expect(boutiqueStatus(18).open).toBe(true);
  });

  it("is after hours at 09:00", () => {
    expect(boutiqueStatus(9)).toEqual({ text: "AFTER HOURS", open: false });
  });

  it("closes at 19:00 sharp", () => {
    expect(boutiqueStatus(19)).toEqual({ text: "AFTER HOURS", open: false });
  });
});

describe("Monogram preview", () => {
  it("uppercases trimmed input", () => {
    expect(monogramPreview("  t.s. ")).toBe("T.S.");
  });

  it("falls back to the T.S. sample when empty", () => {
    expect(monogramPreview("")).toBe("T.S.");
    expect(monogramPreview("   ")).toBe("T.S.");
  });

  it("passes through uppercase input unchanged", () => {
    expect(monogramPreview("AB")).toBe("AB");
  });
});
