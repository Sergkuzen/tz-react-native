export function lightenColor(hex: string, value: number) {
  // amount от 0 до 1
  const num = parseInt(hex.replace("#", ""), 16);
  let r = (num >> 16) + Math.round((255 - (num >> 16)) * value);
  let g = ((num >> 8) & 0x00FF) + Math.round((255 - ((num >> 8) & 0x00FF)) * value);
  let b = (num & 0x0000FF) + Math.round((255 - (num & 0x0000FF)) * value);
  return `rgb(${r},${g},${b})`;
}