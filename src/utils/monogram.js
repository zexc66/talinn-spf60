export function monogramPreview(input) {
  const val = input.trim().toUpperCase();
  return val.length > 0 ? val : "T.S.";
}
