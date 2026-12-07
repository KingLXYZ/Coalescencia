export function isValidPercentage(value) {
  return Number.isFinite(value) && value >= 0 && value <= 100;
}
