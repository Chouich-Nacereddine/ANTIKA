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
(Pour un hébergement statique, activez la redirection de toutes les URLs vers `index.html`.)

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
