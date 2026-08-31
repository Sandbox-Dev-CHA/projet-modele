/// <reference types="vite/client" />

declare module '*.vue' {
  import type { DefineComponent } from 'vue';
  const component: DefineComponent<{}, {}, any>;
  export default component;
}

declare module 'altoneo-charting';

/** Configuration runtime, injectée par le conteneur dans /config.js. */
interface AppRuntimeConfig {
  API_BASE_URL?: string;
  ENVIRONNEMENT?: string;
}
interface Window {
  __APP_CONFIG__?: AppRuntimeConfig;
}
