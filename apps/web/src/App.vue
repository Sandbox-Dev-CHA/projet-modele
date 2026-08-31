<template>
  <!--
    L'ENVELOPPE de l'application.

    L'écran de chargement ne s'affiche QU'AU PREMIER chargement : une mutation
    met le magasin à jour sur place, sans repasser par cet état. C'est la
    convention d'ergonomie de la maison — pas de clignotement.
  -->
  <div v-if="!auth.ready" class="flex h-full items-center justify-center">
    <p class="text-sm text-slate-600 dark:text-alt-dark-muted">Chargement…</p>
  </div>

  <div v-else class="flex h-full flex-col">
    <header
      class="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-3 dark:border-alt-dark-border dark:bg-alt-dark-surface"
    >
      <h1 class="text-lg font-semibold text-space-indigo dark:text-altoneo-50">
        « Nom de l'application »
      </h1>
      <!--
        Texte secondaire : slate-600 en clair, le jeton `alt-dark-muted` du
        design system en sombre. slate-400 sur fond blanc ne donne que 2,6:1 —
        sous le minimum de 4,5:1, et la passe axe le refuse.
      -->
      <p class="text-xs text-slate-600 dark:text-alt-dark-muted">
        {{ auth.identity?.displayName ?? 'Non connecté' }}
      </p>
    </header>

    <main class="flex-1 overflow-y-auto p-6">
      <RouterView />
    </main>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { useAuthStore } from '@/stores/auth';

const auth = useAuthStore();

onMounted(() => {
  void auth.charger();
});
</script>
