# NexaBot (site)

Site statique de NexaBot : accueil + dashboard.

- `site-config.js` : adresse de l'API et ID du bot (seul fichier a modifier selon l'hebergement).
- Mise en ligne complète : voir le [guide de déploiement](../../bot_v26/DEPLOY.md).

## Démarrage local

Ouvre `Sakura.code-workspace`, puis appuie sur `Ctrl+Shift+B` (ou lance la tâche **NexaBot : démarrer site + bot + API (Docker)** via `Terminal > Run Task`). Elle démarre Docker Desktop si nécessaire, construit et lance le bot et son API, puis ouvre le dashboard sur `http://localhost:5500/dashboard.html`. Si aucun serveur de site n'est déjà actif sur le port 5500, elle en démarre un. L'API est disponible sur `http://localhost:3001` ; le tunnel Tailscale n'est pas démarré.

Docker Desktop et le fichier `config.json` local du dossier `bot_v26` doivent être configurés. Le fichier de configuration reste local et est monté en lecture seule dans le conteneur.

## Hébergement sur GitHub Pages

Oui, le site peut être hébergé sur GitHub Pages, mais **GitHub Pages n'héberge que les fichiers statiques**. Le bot Discord et son API Node doivent rester démarrés sur une machine ou un serveur séparé, avec une adresse HTTPS publique (le guide utilise Docker et Tailscale Funnel).

Avant de publier le site :

1. Dans `site-config.js`, remplace `https://sakura.<ton-tailnet>.ts.net` par l'adresse HTTPS réelle de l'API. En local (`localhost` ou `127.0.0.1`), le site continue automatiquement d'utiliser `http://localhost:3001`.
2. Dans le `.env` du bot hébergé, configure `CORS_ORIGIN` avec l'origine GitHub Pages, par exemple `https://xyolir.github.io` (sans le chemin du dépôt).
3. Configure `DASHBOARD_REDIRECT` avec l'URL réelle de la page, par exemple `https://xyolir.github.io/Bot_Sakura/dashboard.html` si le dépôt s'appelle `Bot_Sakura`.
4. Configure `REDIRECT_URI` avec l'adresse API suivie de `/api/auth/callback`, puis ajoute exactement cette URL dans les redirections OAuth2 du portail développeur Discord.

Le nom du dépôt détermine le chemin GitHub Pages (`/Bot_Sakura/`, `/sakura/`, etc.) : vérifie l'URL exacte dans **Settings > Pages**. Ne publie jamais `config.json` ni `.env`; seuls les paramètres publics du site vont dans `site-config.js`.

Le nom affiché par le bot sur Discord se change séparément dans le Discord Developer Portal, section **Bot**.
