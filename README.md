# Portfolio – Thiziri SAHEL

Portfolio de développeuse web, réalisé dans le cadre du **Titre Professionnel Développeur Web et Web Mobile** (GRETA du Limousin × OpenClassrooms).

🔗 **Site en ligne :** https://ton-site.netlify.app (à remplacer par la vraie adresse)

## Présentation

Site composé d'une page principale (profil, compétences, projets, parcours et contact) et de deux pages légales (mentions légales et politique de confidentialité).

- Design responsive (mobile, tablette, ordinateur)
- Accessibilité : contrastes suffisants, navigation au clavier, textes pour lecteurs d'écran
- SEO : balises sémantiques et meta description

## Technologies

- HTML5, CSS3 (variables CSS, Flexbox, Grid, media queries)
- JavaScript (menu mobile)
- Node.js (génération du site)
- Google Fonts, Font Awesome et Devicon (polices et icônes)
- Git / GitHub, Netlify

## Fonctionnement

Le contenu est séparé de la mise en page :

- `data/content.json` : le contenu principal (profil, compétences, projets, parcours)
- `index.html` : le modèle de la page
- `style.css` : les styles du site
- `build.js` : insère le contenu dans le modèle pour créer la page
- `icons.js` : les icônes SVG des cartes de bonnes pratiques
- `dist.js` : recrée le dossier `dist` et y copie les fichiers du site
- `assets/` : images, logo, CV et script du menu mobile
- `mentions-legales.html` et `politique-de-confidentialite.html` : les pages légales

Le dossier `dist` contient le site final. Il n'est pas sur GitHub : il est créé par `npm run build`.

## Installation

Prérequis : Node.js 20 ou plus. Aucune dépendance à installer.

```bash
git clone https://github.com/ThiziriCHEBILI/portfolio.git
cd portfolio
npm run build   # génère le site dans dist/
npm run dev     # régénère le site quand data/, index.html ou style.css change
```

Ouvrir ensuite `dist/index.html` dans le navigateur.

## Déploiement

Le site est hébergé sur Netlify (commande : `npm run build`, dossier publié : `dist`).

## Autrice

**Thiziri SAHEL** – Développeuse web à Limoges<br>
[LinkedIn](https://www.linkedin.com/in/thizirichebili) · [GitHub](https://github.com/ThiziriCHEBILI)
