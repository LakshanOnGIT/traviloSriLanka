// src/types/gtag.d.ts  (or just types/gtag.d.ts if src/ doesn’t exist)
export {};

declare global {
  interface Window {
    gtag: (...args: any[]) => void;
  }
}