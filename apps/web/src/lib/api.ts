import { config } from './config';

/**
 * LE CLIENT API — un seul point d'appel, une seule gestion d'erreur.
 *
 * Une page ne parle jamais directement au réseau : elle passe par un magasin,
 * qui passe par ici. C'est ce qui rend possible de changer l'authentification
 * ou la gestion des erreurs à un seul endroit.
 */
export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
    public details?: Array<{ path: string; message: string }>,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

/**
 * En développement, on peut s'annoncer par un en-tête plutôt que de dérouler
 * le SSO. L'API ne l'accepte que si elle y est explicitement autorisée, ce qui
 * n'est jamais le cas en production.
 */
function enTetesDeMiseAuPoint(): Record<string, string> {
  const debug = localStorage.getItem('debug-user');
  return debug ? { 'X-Debug-User': debug } : {};
}

async function parse<T>(res: Response): Promise<T> {
  const text = await res.text();
  const data = text ? JSON.parse(text) : null;

  if (!res.ok) {
    // Le message du serveur d'abord : c'est lui qui dit ce qu'il faut corriger.
    throw new ApiError(res.status, data?.error ?? `Erreur ${res.status}`, data?.details);
  }
  return data as T;
}

async function request<T>(method: string, path: string, body?: unknown): Promise<T> {
  const res = await fetch(`${config.API_BASE_URL}${path}`, {
    method,
    credentials: 'include',
    headers: {
      ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
      ...enTetesDeMiseAuPoint(),
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
  return parse<T>(res);
}

export const api = {
  get: <T>(path: string): Promise<T> => request<T>('GET', path),
  post: <T>(path: string, body?: unknown): Promise<T> => request<T>('POST', path, body),
  patch: <T>(path: string, body?: unknown): Promise<T> => request<T>('PATCH', path, body),
  delete: <T>(path: string): Promise<T> => request<T>('DELETE', path),
};
