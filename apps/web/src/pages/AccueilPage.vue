<template>
  <!--
    L'écran de contrôle du socle. Il n'a pas vocation à survivre : il sert à
    vérifier, au premier lancement, que la chaîne complète fonctionne —
    interface, client API, serveur, base.
  -->
  <div class="mx-auto max-w-2xl space-y-4">
    <h2 class="text-xl font-semibold text-space-indigo dark:text-altoneo-50">
      Le socle répond
    </h2>

    <dl class="rounded-lg border border-slate-200 bg-white p-4 text-sm dark:border-alt-dark-border dark:bg-alt-dark-surface">
      <div class="flex justify-between border-b border-slate-100 py-2 dark:border-alt-dark-border">
        <dt class="text-slate-600 dark:text-alt-dark-muted">Environnement</dt>
        <dd class="font-medium">{{ config.ENVIRONNEMENT }}</dd>
      </div>
      <div class="flex justify-between border-b border-slate-100 py-2 dark:border-alt-dark-border">
        <dt class="text-slate-600 dark:text-alt-dark-muted">API</dt>
        <dd class="font-medium">{{ etat }}</dd>
      </div>
      <div class="flex justify-between border-b border-slate-100 py-2 dark:border-alt-dark-border">
        <dt class="text-slate-600 dark:text-alt-dark-muted">Base de données</dt>
        <dd class="font-medium">{{ sante?.db ?? '—' }}</dd>
      </div>
      <div class="flex justify-between py-2">
        <dt class="text-slate-600 dark:text-alt-dark-muted">Identité</dt>
        <dd class="font-medium">
          {{ auth.identity ? `${auth.identity.displayName} (${auth.roles.join(', ') || 'aucun rôle'})` : 'non connectée' }}
        </dd>
      </div>
    </dl>

    <p class="text-xs text-slate-600 dark:text-alt-dark-muted">
      Remplacer cet écran par le premier écran réel du projet. Le reste du socle
      — greffons, magasins, client API — est fait pour être conservé.
    </p>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import type { HealthDTO } from '@its/shared';
import { api } from '@/lib/api';
import { config } from '@/lib/config';
import { useAuthStore } from '@/stores/auth';

const auth = useAuthStore();
const sante = ref<HealthDTO | null>(null);
const etat = ref('interrogation…');

onMounted(async () => {
  try {
    sante.value = await api.get<HealthDTO>('/health');
    etat.value = 'joignable';
  } catch {
    // Un échec ici est presque toujours le proxy de développement : l'API
    // n'écoute pas encore. On le dit, plutôt que de laisser un écran muet.
    etat.value = 'injoignable — l’API est-elle démarrée ?';
  }
});
</script>
