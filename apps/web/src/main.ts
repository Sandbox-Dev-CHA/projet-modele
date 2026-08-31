import { createApp } from 'vue';
import { createPinia } from 'pinia';
import AltoneoUI from 'altoneo-charting';

import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import './assets/main.css';

import App from './App.vue';
import { router } from './router';

createApp(App).use(createPinia()).use(router).use(AltoneoUI).mount('#app');
