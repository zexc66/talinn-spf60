export function boutiqueStatus(hour) {
  if (hour >= 10 && hour < 19) {
    return { text: "OPEN BOUTIQUE", open: true };
  }
  return { text: "AFTER HOURS", open: false };
}
