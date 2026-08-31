/**
 * LES RÔLES ET LES RÈGLES DE DROIT — la seule autorité, front comme API.
 *
 * Ce fichier est le cœur du socle : l'interface l'appelle pour afficher, l'API
 * pour autoriser. Réécrire une de ces règles dans un composant, c'est se
 * condamner à la voir diverger du serveur — et à découvrir l'écart en recette.
 *
 * À REMPLACER par les rôles du projet. Les deux échelles ci-dessous sont un
 * point de départ délibéré, pas une contrainte : la plupart des applications
 * du groupe ont fini par avoir besoin des deux.
 */

/** Rôles portés par le COMPTE : ils valent partout. */
export const ROLES = ['direction', 'membre'] as const;
export type Role = (typeof ROLES)[number];

export const ROLE_LABELS: Record<Role, string> = {
  direction: 'Direction',
  membre: 'Membre',
};

export function isRole(value: unknown): value is Role {
  return typeof value === 'string' && (ROLES as readonly string[]).includes(value);
}

const has = (roles: readonly Role[], ...allowed: Role[]): boolean =>
  roles.some((r) => allowed.includes(r));

/**
 * Rôles ATTRIBUABLES depuis l'écran d'administration.
 *
 * Y faire figurer un rôle qui se donne ailleurs (par désignation sur un objet)
 * revient à recréer par la fenêtre le rôle global qu'on voulait éviter.
 */
export const ASSIGNABLE_ROLES: Role[] = ['direction', 'membre'];

/** Administre l'outil : référentiels, comptes, réglages. */
export function canAdminister(roles: readonly Role[]): boolean {
  return has(roles, 'direction');
}

/* ------------------------------------------------------------------ */
/* Droits À L'ÉCHELLE D'UN OBJET                                       */
/* ------------------------------------------------------------------ */

/**
 * Ce qu'une personne est SUR UN OBJET donné (un dossier, un projet, un
 * client…) : ce qu'elle y tient, si elle en fait partie, et ses rôles globaux
 * — qui priment partout.
 *
 * Le nom volontairement neutre : renommer `Objet` par le nom métier réel.
 */
export interface Standing {
  /** Rôles tenus sur CET objet (responsable, contributeur…). */
  objectRoles: string[];
  /** Fait partie de l'objet. */
  isMember: boolean;
  /** Rôles globaux du compte. */
  globalRoles: Role[];
}

/** PILOTER : fixer les dates, les affectations, clôturer. */
export function canPilot(standing: Standing): boolean {
  if (standing.globalRoles.includes('direction')) return true;
  return standing.objectRoles.includes('responsable');
}

/** CONTRIBUER : faire avancer le travail, sans le redéfinir. */
export function canContribute(standing: Standing): boolean {
  return canPilot(standing) || standing.isMember;
}

/** VOIR. */
export function canView(standing: Standing): boolean {
  return canContribute(standing) || standing.globalRoles.includes('direction');
}
