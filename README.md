# Renfo maison escalade

Renfo à la maison pour grimper plus fort : 15 minutes par soir pendant huit semaines. Mobilité les jours d'escalade, renfo tous les autres soirs.

**Ouvrir le site : https://justdorith.github.io/prepa-escalade/**

## Ce que le site sait
Rien sur personne. Les jours d'escalade, les séances faites, les notes et les réglages restent dans le téléphone qui ouvre le site (stockage local du navigateur). Rien n'est envoyé, sauf si on active le rappel du soir. Il n'y a ni compte, ni statistiques, et la police est servie par le site lui-même.

Le rappel du soir est une notification envoyée par un petit service hébergé chez Cloudflare (`rappel/worker.js`). Quand on l'active, il garde pour cet appareil : l'adresse d'envoi créée par le navigateur, l'heure choisie, le fuseau horaire et les dates, à partir du jour même, où il ne faut rien envoyer (séance cochée ou repos). Ni nom, ni suivi, ni adresse IP. Tout est effacé quand on arrête le rappel. Le nom de la séance est ajouté à la notification dans le téléphone, le service ne le connaît pas.

« Voir en vidéo » ouvre un autre site (démonstration du mouvement), seulement quand on touche le lien.

Le bouton « Sauvegarder » met ce suivi dans un lien, à garder pour soi. Tout y est écrit après le `#`, la partie d'une adresse que le navigateur n'envoie pas au site.

Ce dépôt et le site sont publics : ne rien y écrire de personnel.

## Fichiers
| Fichier | Rôle |
|---|---|
| `index.html` | La page et ses styles |
| `app.js` | Programme, calendrier et suivi, progression, schémas animés, minuteur vocal |
| `sw.js` | Copie hors connexion : la page s'ouvre sans réseau, et se met à jour dès que le réseau répond. Affiche aussi le rappel du soir |
| `rappel/worker.js` | Service qui envoie le rappel à l'heure choisie (Cloudflare Workers, `renfo-escalade-notifs`). Un changement ici est à déployer chez Cloudflare, GitHub ne le fait pas |
| `manifest.webmanifest`, `icone*.png` | Icône et plein écran quand la page est ajoutée à l'écran d'accueil |
| `badge.png` | Petite icône de la notification |
| `polices/` | Police |

GitHub Pages met le site à jour à chaque envoi sur `main`.
