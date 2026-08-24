export function collagenRetained(years) {
  return Math.max(45, 99 - Math.round(years * 4.8));
}

export function uvDefense(years) {
  return (98.3 - years * 0.15).toFixed(1);
}
