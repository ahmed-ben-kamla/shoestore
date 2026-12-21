# ShoeStore 👟

Application mobile de vente de chaussures, réalisée en **React Native (Expo)** dans le cadre des TP de développement mobile (L3 GLSI, ISIMA).

## Fonctionnalités

- **Liste des produits** affichée en grille de 2 colonnes
- **Détail d'un produit** : carrousel d'images, nom, prix et description
- **Panier** géré avec Redux :
  - ajout d'un produit depuis l'écran de détail
  - boutons + / − pour changer la quantité (le produit est retiré à 0)
  - sous-total, livraison et total calculés automatiquement
  - nombre d'articles affiché sur l'icône panier
  - bouton Checkout qui confirme la commande et vide le panier
- **Navigation** entre les 3 écrans (Products → Product Detail → Cart)

## Technologies

| Rôle | Outil |
|---|---|
| Framework | React Native + Expo |
| Navigation | React Navigation (native-stack) |
| État global | Redux Toolkit + React Redux |
| Icônes | @expo/vector-icons |

## Structure

```
src/
├── components/CartListItem.js     # une ligne du panier
├── data/products.js               # données des produits
├── navigation.js                  # navigation + icône panier
├── screens/
│   ├── ProductScreen.js           # liste des produits
│   ├── ProductDetailsScreen.js    # détail + "Add to cart"
│   └── ShoppingCart.js            # panier + totaux
└── store/
    ├── index.js                   # configureStore
    ├── productsSlice.js           # produits + produit sélectionné
    └── cartSlice.js               # panier (ajout, quantité, totaux)
```

## Lancer le projet

```bash
npm install
npx expo start
```

Puis scanner le QR code avec **Expo Go** (Android / iOS) ou appuyer sur `a` pour l'émulateur Android.

## Auteur

Ahmed Ben Kamla — étudiant en L3 Génie Logiciel et Systèmes d'Information, ISIMA (Mahdia)
