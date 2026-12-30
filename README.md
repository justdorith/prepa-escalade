# Renfo maison escalade

Renfo à la maison pour grimper plus fort : 15 minutes par soir, huit semaines, calées autour des jours de grimpe.

## Ce que le site sait
Rien sur personne. Les jours de grimpe, les séances faites et les réglages restent dans le téléphone qui ouvre le site (stockage local du navigateur). Rien n'est envoyé, il n'y a ni compte, ni statistiques, ni service extérieur : la police est servie par le site lui-même.

Ne rien écrire de personnel dans ce dépôt ni sur la page : toute personne qui a l'adresse du site peut l'ouvrir. Les moteurs de recherche ont la consigne de ne pas l'afficher (`public/_headers`).

## Fichiers
| Fichier | Rôle |
|---|---|
| `public/index.html` | La page et ses styles |
| `public/app.js` | Programme, agenda, schémas animés, minuteur vocal |
| `public/_headers` | Hors des moteurs de recherche, aucun échange avec l'extérieur |
| `wrangler.jsonc` | Réglages de mise en ligne |

## Mettre en ligne
Cloudflare Workers, à chaque envoi sur `main` ou avec `npm run deploy`.
