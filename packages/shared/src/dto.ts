/**
 * Les formes échangées entre l'API et l'interface.
 *
 * Elles vivent ici, et non de chaque côté : c'est ce qui rend impossible qu'un
 * écran attende un champ que le serveur n'envoie plus.
 */
import type { Role } from './roles.js';

/** L'identité résolue par l'API à partir de la session. */
export interface Identity {
  userId: string;
  email: string;
  displayName: string;
  roles: Role[];
  /** Le MÉTIER, distinct du rôle : il porte le coût, parfois un écran. */
  jobFunctionCode: string | null;
}

/** Référence courte d'une personne, telle que l'API la rend. */
export interface UserRef {
  id: string;
  displayName: string;
  /** Ne jamais fabriquer un UserRef à la main : l'indicateur serait perdu. */
  hasAvatar: boolean;
}

export interface HealthDTO {
  status: 'ok';
  service: string;
  db: 'connected' | 'disabled';
  time: string;
}
