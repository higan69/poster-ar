// three.js shim for MindAR 1.2.5.
// MindAR imports "sRGBEncoding" from three, but that name was removed
// from three after r160. Without it the module fails to load and the
// AR viewer never starts (black screen, no camera prompt).
// This file re-exports three 0.185 and adds the missing name back.
// MindAR only assigns it to renderer.outputEncoding, which no longer
// exists in modern three (outputColorSpace defaults to 'srgb'), so
// the value only needs to exist.
export * from 'https://cdn.jsdelivr.net/npm/three@0.185.0/build/three.module.js';
import { SRGBColorSpace } from 'https://cdn.jsdelivr.net/npm/three@0.185.0/build/three.module.js';
export const sRGBEncoding = SRGBColorSpace;
