import * as THREE from 'three';

// Shared physical palette: lead, bronze, ink, cream, oxblood. No neon.
export const PALETTE = {
  ink: new THREE.Color('#0b0a09'),
  cream: new THREE.Color('#efe6d2'),
  bronze: new THREE.Color('#b0793c'),
  brass: new THREE.Color('#c9a25a'),
  oxblood: new THREE.Color('#4a0f12'),
  warm: new THREE.Color('#ffcf9a'),
  day: new THREE.Color('#f4f1ea'),
};

const cache = new Map();
function once(key, make) {
  if (!cache.has(key)) cache.set(key, make());
  return cache.get(key);
}

export const M = {
  chrome: () => once('chrome', () => new THREE.MeshPhysicalMaterial({ color: '#d9d6d0', metalness: 1, roughness: 0.12 })),
  satin: () => once('satin', () => new THREE.MeshPhysicalMaterial({ color: '#b9b4ab', metalness: 1, roughness: 0.38 })),
  brass: () => once('brass', () => new THREE.MeshPhysicalMaterial({ color: PALETTE.brass, metalness: 1, roughness: 0.28 })),
  bronze: () => once('bronze', () => new THREE.MeshPhysicalMaterial({ color: PALETTE.bronze, metalness: 1, roughness: 0.34 })),
  lacquerBlack: () => once('lacquerBlack', () => new THREE.MeshPhysicalMaterial({ color: '#0d0c0c', metalness: 0, roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.06 })),
  oxblood: () => once('oxblood', () => new THREE.MeshPhysicalMaterial({ color: '#5a1216', metalness: 0.2, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.05, sheen: 0.4, sheenColor: new THREE.Color('#ff8a6a') })),
  ivory: () => once('ivory', () => new THREE.MeshPhysicalMaterial({ color: '#ece2cc', roughness: 0.35, clearcoat: 0.5, clearcoatRoughness: 0.2 })),
  ebony: () => once('ebony', () => new THREE.MeshPhysicalMaterial({ color: '#141210', roughness: 0.3, clearcoat: 0.8, clearcoatRoughness: 0.1 })),
  rubber: () => once('rubber', () => new THREE.MeshStandardMaterial({ color: '#151414', roughness: 0.85 })),
  head: () => once('head', () => new THREE.MeshStandardMaterial({ color: '#e7dcc4', roughness: 0.78 })),
  rosewood: () => once('rosewood', () => new THREE.MeshPhysicalMaterial({ color: '#2a1710', roughness: 0.55, clearcoat: 0.3 })),
  cream: () => once('creamMat', () => new THREE.MeshStandardMaterial({ color: PALETTE.cream, roughness: 0.6 })),
};

// Seeded RNG so every run (and every scrub) is identical.
export function rng(seed = 1) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function canvasTex(w, h, draw, { srgb = true, repeat = false } = {}) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}
