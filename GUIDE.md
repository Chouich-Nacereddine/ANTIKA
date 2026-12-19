# Saffra – Guide d'utilisation

Deux livrables, même design (inspiré de la structure de la capture : bandeau d'annonce, menu avec logo centré,
fiche produit avec galerie, suggestions en arches, pied de page). Marque, textes, produits et images sont **originaux / à remplacer par les vôtres**.

---------------------------------------------------------------
## 1. Thème WooCommerce  →  `saffra-theme.zip`
---------------------------------------------------------------
### Installation
1. Installez WordPress puis le plugin **WooCommerce** (Extensions > Ajouter).
2. Apparence > Thèmes > Ajouter > **Téléverser un thème** > choisissez `saffra-theme.zip` > Installer > **Activer**.
3. Langue du site : Réglages > Général > Langue (Français par défaut).

### Produits de démonstration
Produits > **Importer** > choisissez `demo-products.csv` (nom, prix, prix promo, catégorie, description).
Ajoutez ensuite vos photos produit (format portrait 4:5 conseillé, ≥ 900 px) et une galerie par produit.

### Pages et menus
1. Pages > Ajouter : **Accueil**, **Contact**. Réglages > Lecture > « Une page statique » → page d'accueil = Accueil.
2. Apparence > Menus : créez un menu, affectez-le à « Menu principal » (Accueil, Catégories → sous-menu, Contact, Tous nos produits).
   Un second menu peut être affecté à « Menu pied de page ».
3. WooCommerce > Réglages > Paiements : activez **Paiement à la livraison** (le bouton noir « Passer au paiement (À la livraison) » envoie directement à la caisse).
4. WooCommerce > Réglages > Produits : activez les avis (étoiles).

### Personnalisation centralisée
Apparence > Personnaliser > **Saffra – Options** : messages du bandeau, couleurs, texte/image d'accueil,
libellés du bouton de paiement, nombre de produits par ligne, réseaux sociaux, WhatsApp, moyens de paiement, copyright.
Logo : Apparence > Personnaliser > Identité du site (sinon le nom du site s'affiche en lettres espacées).

### Traduction FR / EN / AR
- Les textes du thème sont traduits (fichiers dans `languages/` : `saffra-en_US.po/.mo`, `saffra-ar.po/.mo`).
- **Recommandé** : installez le plugin gratuit **Polylang** → ajoutez Français, English, العربية. Le sélecteur de langue du thème l'utilise automatiquement,
  et vous pouvez traduire produits, pages et menus. Le mode RTL de l'arabe est automatique.
- Sans plugin : le sélecteur traduit uniquement les textes du thème (pas vos produits).
- Pour modifier une traduction : ouvrez le `.po` avec **Poedit**, enregistrez (génère le `.mo`).

### Page produit
Le titre, le prix barré, la pastille « Promotion », les étoiles, les tailles (produit variable, attribut « Taille »),
la quantité, « Ajouter au panier », « Passer au paiement » et les sections de description sont repris de la fiche produit WooCommerce
(la description longue est affichée sous les boutons ; utilisez des titres H2/H3 et des listes).
Les produits liés s'affichent sous le titre « Nos suggestions ».

---------------------------------------------------------------
## 2. Version Angular  →  `saffra-angular.zip`
---------------------------------------------------------------
### Lancer
```bash
cd saffra-angular
npm install
npm start          # http://localhost:4200
npm run build      # dossier dist/saffra-angular/browser à déployer
```
(Voir « SEO et mise en ligne » plus bas avant de publier.)

### Où modifier quoi
| Besoin                                   | Fichier |
|------------------------------------------|---------|
| Nom, logo, couleurs, polices, devise     | `src/app/config/site.config.ts` |
| Langues disponibles / langue par défaut  | `src/app/config/site.config.ts` |
| Menu, bandeau d'annonce, réseaux, paiements | `src/app/config/site.config.ts` |
| Mode de commande (WhatsApp / e-mail / API) + numéro | `site.config.ts` → `checkout` |
| Produits, catégories, prix, promos, images | `src/app/data/products.data.ts` |
| Textes de l'interface FR / EN / AR       | `public/i18n/fr.json`, `en.json`, `ar.json` |
| Images                                   | `public/img/` |
| Styles globaux                           | `src/styles.scss` |

### SEO et mise en ligne
1. `site.config.ts` → `siteUrl` : mettez l'adresse du site en ligne (ex. `https://www.antika.ma`). Tant qu'il est vide, le site demande à Google de ne pas le référencer et il n'y a pas de sitemap.
2. Lancez `npm run build` (pas `ng build` seul : le script `scripts/postbuild.mjs` ajoute `sitemap.xml`, `robots.txt`, `404.html` et la page d'accueil qui choisit la langue).
3. Mettez en ligne le dossier `dist/saffra-angular/browser`. L'hébergeur doit servir `404.html` pour les pages inconnues. Ne redirigez pas toutes les adresses vers `index.html`.
4. Envoyez `sitemap.xml` dans Google Search Console.

- Chaque ajout ou modification de produit demande un nouveau `npm run build` et une mise en ligne.
- Adresses des pages : `src/app/core/pages.ts`. Adresse d'un produit ou d'une catégorie : `slug` dans `products.data.ts`. Ne les changez plus une fois le site en ligne.
- Titres et descriptions pour Google : `seo` dans `public/i18n/*.json` ; pour les catégories, `seoTitle` et `description` dans `products.data.ts`.
- Une catégorie sans produit n'est pas proposée à Google. `soldOut: true` sur un produit l'affiche « Épuisé ».
- Pour un bon aperçu sur WhatsApp, préférez des photos produit en JPG de moins de 300 Ko.

### Pages légales et cookies
- Informations de la société (nom, RC, ICE, adresse, hébergeur…) : `site.config.ts` → `legal`. Un champ vide s'affiche « [à compléter] » sur le site.
- Délai de livraison : `site.config.ts` → `shipping.delay`.
- Textes des CGV, retours, confidentialité et mentions légales : `src/app/data/legal/` (`fr.ts`, `en.ts`, `ar.ts`). Après une modification, changez la date `legal.updated`.
- Pixel Meta : `site.config.ts` → `metaPixelId`. Il n'est chargé que si le visiteur accepte les cookies. Vide = ni pixel, ni bandeau.

### Animations
Ajoutez `appReveal` sur un élément pour le faire apparaître au défilement. Une deuxième photo dans `images` s'affiche au survol de la carte produit.
Les animations sont désactivées pour les personnes qui réduisent les mouvements sur leur appareil.

### Données centralisées
Les pages ne lisent jamais les fichiers de données : elles passent par `CatalogService` et `OrderService`,
qui utilisent `StoreRepository` (`src/app/core/data/`). Les formats (produit, commande, avis, abonné) sont dans `src/app/models/`.
Pour passer à Supabase ou Firebase (V2) : créer une classe qui étend `StoreRepository`, puis la déclarer dans `app.config.ts`.

### Ajouter un produit
Dans `products.data.ts`, copiez un objet de `PRODUCTS`, changez `id`, `slug`, les textes `L('français','english','العربية')`,
`price` (+ `salePrice` pour une promo) et `images`.

### Ajouter une langue (ex. espagnol)
1. `Lang` dans `site.config.ts` : ajoutez `'es'` ; ajoutez `{ code: 'es', label: 'Español', dir: 'ltr' }` à `languages`.
2. Créez `public/i18n/es.json` (copie de `en.json`).
3. Dans `products.data.ts`, ajoutez la clé `es` dans les `L(...)` (ou étendez la fonction `L`).

### Notes
- L'arabe passe automatiquement en RTL (`<html dir="rtl">`), la langue choisie est mémorisée.
- Le panier est stocké dans le navigateur ; la commande part vers WhatsApp (par défaut) avec le détail du panier.
