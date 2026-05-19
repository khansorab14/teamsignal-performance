// global.d.ts
declare module "*.scss";

import type Lenis from "lenis";

declare global {
  interface Window {
    lenis?: Lenis;
  }
}

export {};
