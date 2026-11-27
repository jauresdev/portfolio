# Portfolio — Jaurès Dambadé

Portfolio personnel développé avec React et Vite.

## Lancer le projet

```bash
npm install
npm run dev
```

## Construire pour la production

```bash
npm run build
npm run preview
```

## Personnaliser le contenu

- `src/data.js` : profil, présentation, compétences et descriptions des projets.
- `src/composant/` : composants de chaque section.
- `src/index.css` : styles et responsive design.
- `public/ma-photo.jpg` : photo de profil.

## Projets présentés

- IRSBAC : https://irsbac-gestion.free.je
- IliAuto : https://iliauto.site.je/
- Biz&Troc : https://bizztroc.pythonanywhere.com
- MecannoConnect : projet en développement, non encore déployé.

## Projets à venir

La section « Projets à venir » (feuille de route) est alimentée par `projetsAVenir` dans `src/data.js`. Pour faire avancer un projet, modifiez simplement son champ `etape` (0 = Idée … 4 = Lancement) ; quand il est en ligne, déplacez-le dans `projets`.
