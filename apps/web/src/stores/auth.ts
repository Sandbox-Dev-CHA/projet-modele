import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { Identity, Role } from '@its/shared';
import { api, ApiError } from '@/lib/api';

/**
 * L'identité de l'utilisateur courant.
 *
 * Un magasin par domaine métier : celui-ci est le premier, et le seul dont tous
 * les autres dépendent. Noter que l'écran de chargement (`ready`) ne vaut QUE
 * pour le premier chargement — une mutation met l'état à jour sur place, sans
 * repasser par un état de chargement qui ferait clignoter l'écran.
 */
export const useAuthStore = defineStore('auth', () => {
  const identity = ref<Identity | null>(null);
  const ready = ref(false);

  const isAuthenticated = computed(() => identity.value !== null);
  const roles = computed<Role[]>(() => identity.value?.roles ?? []);

  /** Porte-t-on AU MOINS UN des rôles demandés ? */
  function hasRole(...attendus: Role[]): boolean {
    return roles.value.some((r) => attendus.includes(r));
  }

  async function charger(): Promise<void> {
    try {
      identity.value = await api.get<Identity>('/me');
    } catch (err) {
      // 401 n'est pas une panne : c'est l'état « pas encore connecté ».
      if (err instanceof ApiError && err.status === 401) identity.value = null;
      else throw err;
    } finally {
      ready.value = true;
    }
  }

  return { identity, ready, isAuthenticated, roles, hasRole, charger };
});
