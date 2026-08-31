import type { FastifyPluginAsync } from 'fastify';

/**
 * L'identité de l'appelant.
 *
 * C'est la première route que consomme l'interface, et le meilleur exemple de
 * la forme attendue d'une route : une garde, un appel, une réponse typée. Le
 * SQL, lui, vit dans un repo — il n'y en a pas ici parce qu'il n'y en a pas
 * besoin : l'identité est déjà résolue par le greffon d'authentification.
 */
const me: FastifyPluginAsync = async (app) => {
  app.get('/me', { preHandler: app.authenticate }, async (req) => req.identity);
};

export default me;
