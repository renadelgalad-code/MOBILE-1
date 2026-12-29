/**
 * Adaptive device performance profiling for smooth 60fps gameplay across
 * desktop browsers, tablets, and older / <= 4GB RAM Android phones (Xiaomi, Samsung).
 */

export interface PerfProfile {
  lowRam: boolean;
  isTouchDevice: boolean;
  maxDpr: number;
  fallbackDpr: number;
  bloomScale: number;
  dragonTexDim: number;
  dragonGridX: number;
  dragonGridY: number;
  maxLights: number;
  maxAmbientParticles: number;
  celebrationMaxDpr: number;
  celebrationSparkScale: number;
}

let cachedProfile: PerfProfile | null = null;

export function getPerfProfile(): PerfProfile {
  if (cachedProfile) return cachedProfile;

  if (typeof window === 'undefined' || typeof navigator === 'undefined') {
    cachedProfile = {
      lowRam: false,
      isTouchDevice: false,
      maxDpr: 1.5,
      fallbackDpr: 1.0,
      bloomScale: 0.5,
      dragonTexDim: 384,
      dragonGridX: 24,
      dragonGridY: 28,
      maxLights: 12,
      maxAmbientParticles: 95,
      celebrationMaxDpr: 2,
      celebrationSparkScale: 1,
    };
    return cachedProfile;
  }

  const nav = navigator as Navigator & { deviceMemory?: number };
  const mem = typeof nav.deviceMemory === 'number' ? nav.deviceMemory : undefined;
  const cores = typeof navigator.hardwareConcurrency === 'number' ? navigator.hardwareConcurrency : 6;
  const coarse = window.matchMedia?.('(pointer: coarse)').matches ?? false;
  const ua = navigator.userAgent || '';
  const isAndroidOrMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(ua) || coarse;

  // Treat <= 4GB RAM devices, <= 4-core devices, or mobile coarse devices cleanly
  const lowRam =
    (mem !== undefined && mem <= 4) ||
    cores <= 4 ||
    (isAndroidOrMobile && mem === undefined);

  const isTouchDevice = coarse || 'ontouchstart' in window || navigator.maxTouchPoints > 0;

  cachedProfile = lowRam
    ? {
        lowRam: true,
        isTouchDevice,
        maxDpr: 1.0,
        fallbackDpr: 0.82,
        bloomScale: 0.25,
        dragonTexDim: 256,
        dragonGridX: 16,
        dragonGridY: 20,
        maxLights: 6,
        maxAmbientParticles: 34,
        celebrationMaxDpr: 1.25,
        celebrationSparkScale: 0.65,
      }
    : isTouchDevice
      ? {
          lowRam: false,
          isTouchDevice: true,
          maxDpr: 1.2,
          fallbackDpr: 0.9,
          bloomScale: 0.35,
          dragonTexDim: 320,
          dragonGridX: 20,
          dragonGridY: 24,
          maxLights: 8,
          maxAmbientParticles: 56,
          celebrationMaxDpr: 1.5,
          celebrationSparkScale: 0.85,
        }
      : {
          lowRam: false,
          isTouchDevice: false,
          maxDpr: 1.5,
          fallbackDpr: 1.0,
          bloomScale: 0.5,
          dragonTexDim: 384,
          dragonGridX: 24,
          dragonGridY: 28,
          maxLights: 12,
          maxAmbientParticles: 95,
          celebrationMaxDpr: 2,
          celebrationSparkScale: 1,
        };

  return cachedProfile;
}
