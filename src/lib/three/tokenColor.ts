import * as THREE from "three";

/** Read an HSL design token ("210 82% 55%") from :root into a THREE.Color. */
export function tokenColor(token: string): THREE.Color {
  const raw = getComputedStyle(document.documentElement).getPropertyValue(token).trim();
  const match = /^([\d.]+)\s+([\d.]+)%\s+([\d.]+)%$/.exec(raw);
  const color = new THREE.Color();
  if (!match) return color.setHSL(0.58, 0.8, 0.55);
  return color.setHSL(Number(match[1]) / 360, Number(match[2]) / 100, Number(match[3]) / 100);
}
