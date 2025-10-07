# Guide de contribution

Bienvenue sur le depot **Multi-Page Website for FONSIS**. Ce guide detaille le flux de travail recommande, les conventions de code et les verifications a effectuer avant toute fusion sur la branche principale.

## 1. Apercu rapide du depot
- Application React multi-pages construite avec **Vite** et **TypeScript**.
- Composants principaux : navigation avec mega-menu, pages thematiques, footer riche.
- Animations gerees avec `motion/react` et composants UI issus de Radix et Lucide.

## 2. Preparer l'environnement
1. **Prerequis**
   - Node.js 18.x (LTS) ou version superieure.
   - npm 9.x ou version superieure.
2. **Installation**
   ```bash
   npm install
   ```
3. **Demarrer le serveur de developpement**
   ```bash
   npm run dev
   ```
   Le serveur Vite est disponible par defaut sur `http://localhost:5173`.

## 3. Flux de travail Git
1. **Creer ou choisir une issue** decrivant clairement le besoin ou le bug.
2. **Creer une branche** a partir de `main` avec la convention suivante :
   - Fonctionnalite : `feature/description-courte`
   - Correction : `fix/issue-id-description`
   - Documentation : `docs/sujet`
3. **Commits** courts et explicites (utiliser l'infinitif en francais ou l'imperatif en anglais, ex. `Ajoute le composant Hero` ou `Add hero component`).
4. **Rebase** regulierement sur `main` pour eviter les conflits (preferer `git pull --rebase`).

## 4. Standards de code
- Preferer les **fonctions composant** React (pas de classes).
- Utiliser les **hooks** standards (`useState`, `useEffect`, etc.) et garder une logique simple dans chaque composant.
- Respecter le typage TypeScript (`PageType`, props typees, etc.).
- Classes utilitaires Tailwind + tokens definis dans `src/styles/globals.css`.
- Ajouter des commentaires uniquement lorsque la logique n'est pas evidente.

## 5. Tests et verifications
Avant de pousser une branche ou d'ouvrir une PR :
```bash
# Verifier la compilation
npm run build
```
- Assurez-vous que l'application demarre correctement (`npm run dev`) et que le parcours utilisateur concerne fonctionne.
- Inspecter les vues principales en mode clair/sombre et desktop/mobile si la modification impacte le style.

## 6. Checklist pull request
- [ ] Description claire de la feature/bugfix + lien vers l'issue.
- [ ] Capture d'ecran ou GIF si l'interface est modifiee.
- [ ] `npm run build` execute sans erreur.
- [ ] Nettoyage des logs `console` ou code mort.
- [ ] Traductions/textes revus (francais par defaut).

## 7. Revue de code
- Une autre personne doit valider la PR si possible.
- Repondre aux retours de review avec des commits supplementaires ou en ajustant les commits existants (`git commit --amend` + `git push --force-with-lease` lorsque necessaire).
- Confirmer que les conflits ont ete resolus avant la fusion.

## 8. Gestion des dependances
- Ajouter une dependance uniquement si elle est indispensable.
- Justifier l'ajout dans la PR et mettre a jour le README si l'installation change.

## 9. Publication
- La branche `main` doit toujours etre deployable.
- Utiliser `npm run build` pour preparer le bundle destine a l'hebergement statique (`dist/`).
- Suivre les process internes (CI/CD, Netlify, Vercel, etc.) si integres au depot.

## 10. Support
- En cas de doute, ouvrir une discussion via les issues GitHub ou contacter les mainteneurs du projet.
- Documenter toute decision d'architecture ou de design directement dans la PR ou dans le README.

Merci pour vos contributions !
