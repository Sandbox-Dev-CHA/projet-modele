# Runbook — mise en service et déploiement

<!--
  TRAME. Ce document s'écrit AVANT la première mise en service : c'est celui
  qu'on cherche en urgence, et personne ne l'écrit sereinement le jour où il
  manque. Emplacements balisés « … ».
-->

Ce document décrit **comment l'application arrive sur une VM**, et ce qu'il faut
faire quand ça se passe mal.

> **⚠ État du déploiement : « automatique | MANUEL ».**
> « Si le pipeline est bridé — variable d'activation absente, secrets non posés —
> le dire ICI, en tête. Sans cette ligne, on croit une correction livrée alors
> qu'elle ne l'est pas. »

---

## 1. Ce que fait la CI aujourd'hui

| Job | Condition | État |
|---|---|---|
| `build-test` | toujours | « ✅ actif — base de service, typecheck, tests, build » |
| `images` | « condition » | « ✅ / ⏸ » |
| `deploy-staging` | « condition » | « ✅ / ⏸ » |
| `deploy-prod` | « condition » | « ✅ / ⏸ » |

**Le vert de la CI garantit que le code compile et passe les tests, pas qu'il
tourne quelque part.**

---

## 2. Ce qui vit sur la VM

```
/opt/stacks/« projet »/
  compose.yml      # copie de infra/compose.staging.yml (ou compose.prod.yml)
  .env.staging     # ou .env.prod — tous les secrets, JAMAIS committé
```

Les deux environnements ont **le même chemin** et **la même forme**, mais des
valeurs différentes : ports alloués séparément, base propre à la VM, et
`ALLOW_DEBUG_AUTH` à `false` en production — sans exception.

| Conteneur | Port hôte | Port interne | Upstream nginx |
|---|---|---|---|
| `web` | `127.0.0.1:« port »` | 80 | `« upstream »` |
| `api` | `127.0.0.1:« port »` | « port » | `« upstream »` |

Les conteneurs sont bindés sur la **boucle locale uniquement** : le nginx de la
VM est le seul écouteur public.

« Réseaux externes rejoints, volumes montés, et pourquoi. »

---

## 3. Première mise en service

### 3.1 Le schéma de base

Source de vérité : `ITS-53/Azure-Infra` (`supabase/migrations/`). Appliquer les
migrations **avant** de démarrer l'API.

Vérifier que le schéma `« nom_du_schema »` et le rôle applicatif existent.

### 3.2 L'identité

« Inscription d'application, URI de redirection à déclarer à l'identique,
permissions à accorder — et lesquelles ne le sont pas encore. »

### 3.3 Le réseau et le TLS

« Réseau Docker externe requis, vhost, certificat, proxy_pass, contrôle d'accès
en amont. »

### 3.4 Le fichier d'environnement

Créer `/opt/stacks/« projet »/.env.« env »` à partir de `apps/api/.env.example`.

| Variable | Valeur attendue |
|---|---|
| `« nom »` | « valeur ou consigne » |
| `« nom »` | « valeur ou consigne » |

> **Ne jamais mettre de valeur de secret dans ce document.** On nomme les
> variables, on ne donne pas leur contenu.

### 3.5 Les secrets CI

« Secrets et variables d'environnement GitHub nécessaires au déploiement
automatique, par environnement. »

---

## 4. La procédure nominale

1. Fusionner la PR dans la branche de l'environnement visé.
2. La CI construit et publie les images, étiquetées par SHA **et** par canal.
3. Le déploiement se connecte et exécute, dans `/opt/stacks/« projet »` :

```bash
docker compose --env-file .env.« env » pull
docker compose --env-file .env.« env » up -d
docker image prune -f
```

4. Vérifier (§6).

---

## 5. La procédure manuelle

<!-- CONSIGNE : à garder tant que le déploiement automatique n'est pas actif.
     Deux variantes selon que la VM atteint ou non le registre. -->

### 5.1 La VM accède au registre

```bash
docker build -f apps/api/Dockerfile -t ghcr.io/its-53/« projet »-api:« canal » .
docker build -f apps/web/Dockerfile -t ghcr.io/its-53/« projet »-web:« canal » .
docker push ghcr.io/its-53/« projet »-api:« canal »
docker push ghcr.io/its-53/« projet »-web:« canal »
```

Puis les trois commandes du §4 sur la VM.

> Le **contexte de construction est la racine du dépôt**, pas le dossier de
> l'application : le monorepo a besoin de tous les manifestes pour résoudre le
> verrou de dépendances. D'où le `.` final et le `-f` explicite.

### 5.2 Sans accès au registre depuis la VM

```bash
docker save ghcr.io/its-53/« projet »-api:« canal » | gzip > api.tgz
docker save ghcr.io/its-53/« projet »-web:« canal » | gzip > web.tgz
scp api.tgz web.tgz « utilisateur »@« vm »:/tmp/

# sur la VM
gunzip -c /tmp/api.tgz | docker load
gunzip -c /tmp/web.tgz | docker load
cd /opt/stacks/« projet » && docker compose --env-file .env.« env » up -d
docker image prune -f && rm -f /tmp/api.tgz /tmp/web.tgz
```

> **Le nom des images doit correspondre exactement** à celui du `compose.yml`.
> Une archive chargée sous un autre nom laisse Docker relancer l'ancienne image
> **sans rien signaler** : on croit avoir déployé, et rien n'a bougé. C'est
> l'erreur la plus fréquente de cette procédure.

### 5.3 Si une migration accompagne la livraison

L'appliquer **avant** de redémarrer les conteneurs, et vérifier son idempotence
en la rejouant. Le miroir `db/local/` doit porter la même migration, sinon la CI
construira sur un schéma différent de celui de la VM.

---

## 6. Vérifier après un déploiement

```bash
docker compose ps                      # conteneurs "Up", api "healthy"
docker compose logs -f --tail=50 api   # démarrage sans erreur de configuration
curl -s http://127.0.0.1:« port api »/api/health
```

Puis dans le navigateur : « les trois vérifications qui prouvent que ça marche
vraiment — chargement, authentification, un écran qui lit la base ».

---

## 7. Revenir en arrière

Les images sont étiquetées par SHA : le retour arrière consiste à réépingler
l'étiquette du canal sur une image connue, puis à relancer.

> **Une migration ne se rejoue pas à l'envers.** Le retour arrière du code ne
> défait pas le schéma. Concevoir les migrations pour qu'une version N−1 du code
> tourne encore sur un schéma N : ajouter avant de retirer, et retirer dans une
> livraison ultérieure.

---

## 8. Sauvegarde et restauration

| Quoi | Où | Comment |
|---|---|---|
| Données applicatives | « schéma » | « procédure » |
| Fichiers déposés | « volume » | « procédure » |
| Configuration | `.env.« env »` | « coffre de secrets » |

> Si des fichiers vivent sur un volume et non en base, **une sauvegarde de la
> base seule ne les restaure pas**. Le dire ici, explicitement.

---

## 9. Dépannage

| Symptôme | Cause probable | Geste |
|---|---|---|
| L'API ne démarre pas, message sur un réglage | La configuration est validée au démarrage : une variable manque | Lire le message, corriger, relancer |
| `api` reste `unhealthy` | « … » | « … » |
| Authentification refusée au retour | URI de redirection différente de celle déclarée | Aligner les deux, au caractère près |
| Page blanche côté front | Configuration runtime non injectée | Lire les journaux du conteneur web |
| « … » | « … » | « … » |
