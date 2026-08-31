<template>
  <div class="mx-auto max-w-md text-center">
    <p class="text-sm text-slate-600 dark:text-alt-dark-muted">Cette page n'existe pas.</p>
    <!--
      Le bleu de la charte passe le contraste sur fond clair, pas sur le fond
      sombre : le jeton `alt-dark-link` existe pour ça. Toute couleur nouvelle
      doit exister dans les DEUX thèmes.
    -->
    <RouterLink
      to="/"
      class="text-sm text-steel-azure hover:underline dark:text-alt-dark-link"
    >
      Revenir à l'accueil
    </RouterLink>
  </div>
</template>
