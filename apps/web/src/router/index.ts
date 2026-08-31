import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router';

/**
 * Les routes de l'interface.
 *
 * Une garde de routeur AMÉLIORE le confort — elle évite d'afficher un écran
 * vide — mais ne protège rien : c'est l'API qui refuse. Ne jamais compter sur
 * elle pour la sécurité.
 */
const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'accueil',
    component: () => import('@/pages/AccueilPage.vue'),
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'introuvable',
    component: () => import('@/pages/IntrouvablePage.vue'),
  },
];

export const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 }),
});
