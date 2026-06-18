# Mathieu Kuhnapfel — Portfolio infrastructure & cybersécurité

Portfolio public de Mathieu Kuhnapfel, orienté systèmes, réseaux, infrastructure et cybersécurité opérationnelle.

Site live : [mathieu-kuhnapfel-portfolio.pages.dev](https://mathieu-kuhnapfel-portfolio.pages.dev/)

## Objectif

Ce portfolio présente une candidature en alternance cybersécurité / infrastructure à partir de septembre 2026. Il met l’accent sur des preuves concrètes : architecture, segmentation, exploitation, documentation, sauvegardes, supervision, audit et continuité de service.

Le concept éditorial s’appelle **Architecture Evidence Atlas** : chaque projet est présenté comme un dossier de preuves, avec problème, décision, résultat, livrables et limites honnêtes.

## Stack

- Vite
- React
- TypeScript
- CSS natif
- Lucide React
- Fontsource avec Inter et Space Grotesk
- Build statique compatible Cloudflare Pages

## Pages

- `/` : portfolio, positionnement, preuves rapides, projets, compétences et cadre d’alternance.
- `/projets/saveurs-gaston` : dossier SI complet, exploitation, sécurité et continuité.
- `/projets/cisco-multivlan` : segmentation VLAN, ACL, routage, durcissement et validation.
- `/projets/fitpick` : produit livré, CI/CD, adoption et passage de relais.

## Scripts

```bash
npm ci
npm run lint
npm run build
npm run preview
```

## Architecture

```text
src/
  App.tsx
  App.css
  data/
    evidenceData.ts
public/
  favicon.svg
  og-image.png
  robots.txt
  sitemap.xml
```

Le projet ne contient pas de backend, pas de base de données et pas de secret attendu côté dépôt.

## Sécurité et anonymisation

Les projets présentés sont reformulés et redessinés pour éviter toute exposition sensible :

- aucune adresse privée complète ;
- aucun identifiant ;
- aucune clé ou jeton ;
- aucune configuration VPN ou firewall exploitable ;
- aucune capture brute sensible.

Les schémas publics sont abstraits ou anonymisés.

## Accessibilité et performance

Le site vise une lecture claire sur mobile et desktop :

- titres hiérarchisés ;
- contraste élevé ;
- navigation clavier native ;
- routes statiques ;
- assets limités ;
- pas d’animation lourde.

## Licence

Le code source est publié sous licence MIT. Les textes, l’identité visuelle, les captures, les schémas, le branding personnel et les contenus liés au parcours de Mathieu Kuhnapfel restent protégés. Voir `LICENSE` et `NOTICE.md`.

## Contact

- Email : [mathieukuhnapfel@gmail.com](mailto:mathieukuhnapfel@gmail.com)
- LinkedIn : [linkedin.com/in/mathieu-kuhnapfel](https://linkedin.com/in/mathieu-kuhnapfel)
