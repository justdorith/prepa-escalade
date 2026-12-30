# Renfo maison escalade

Renfo à la maison pour grimper plus fort : 15 minutes par soir pendant huit semaines. Mobilité les jours d'escalade, renfo tous les autres soirs.

**Ouvrir le site : https://justdorith.github.io/prepa-escalade/**

## Ce que le site sait
Rien sur personne. Les jours d'escalade, les séances faites, les notes et les réglages restent dans le téléphone qui ouvre le site (stockage local du navigateur). Rien n'est envoyé, il n'y a ni compte, ni statistiques, ni service extérieur : la police est servie par le site lui-même.

Deux liens ouvrent un autre site, seulement quand on les touche : « Voir en vidéo » (démonstration du mouvement) et « Rappel du soir » (Google Agenda, qui reçoit l'heure choisie, le fuseau horaire, le titre « Séance du soir, 15 min » et l'adresse du site).

Le bouton « Sauvegarder » met ce suivi dans un lien, à garder pour soi. Tout y est écrit après le `#`, la partie d'une adresse que le navigateur n'envoie pas au site.

Ce dépôt et le site sont publics : ne rien y écrire de personnel.

## Fichiers
| Fichier | Rôle |
|---|---|
| `index.html` | La page et ses styles |
| `app.js` | Programme, calendrier et suivi, progression, schémas animés, minuteur vocal |
| `sw.js` | Copie hors connexion : la page s'ouvre sans réseau, et se met à jour dès que le réseau répond |
| `manifest.webmanifest`, `icone*.png` | Icône et plein écran quand la page est ajoutée à l'écran d'accueil |
| `polices/` | Police |

GitHub Pages met le site à jour à chaque envoi sur `main`.
