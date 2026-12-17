Q1 Le thème sombre : où est son état ? Décrivez, étape par étape, ce qui se passe entre le clic sur le bouton et le changement de couleur de la page.
> Son état de base est claire. Quand on appui sur le boutton, cela appel la fonction basculerTheme qui inverse l'état de useState

Q2 Expliquez la ligne qui utilise plantes.map : que reçoit la fonction, que renvoie-t-elle, et que renvoie map au final ? À quoi sert key ?
> Elle reçoit la liste plantes et elle renvoi une div pour chaque qui contient la couleur de la plante, la difficulté, le nom, le nom latin, le prix et un boutton ajouter pour chaque plante. Key sert à identifié individuellement chaque plante.

Q3 Comment l’étiquette affiche-t-elle « Intermédiaire » alors que la donnée vaut "intermediaire" ? Comment chaque carte obtient-elle sa couleur ?
> Le paragraphe appel une constante LIBELLES qui envoi "Intermédiaire" quand elle reçoit la valeur intermediaire. Après qu'il prenne chaque plante, il récupère leurs couleurs qu'il insère dans le backgroundcolor de la div

Q4 Avant d’écrire du code : découpez la page en composants. Dessinez l’arbre de toute la page, de App jusqu’aux cartes (Hero et Footer compris), et indiquez pour chaque composant les props dont il a besoin. Justifiez : pourquoi l’état du thème doit-il rester dans App ?
App.jsx
|
|_>Footer.jsx
|
|_>Hero.jsx
|
|_>EnteteBoutique.jsx
|
|_>BarreRecherche.jsx
|
|_>Filtre.jsx
|
|_>Produits.jsx
|
|_>Panier.jsx

> Le theme reste dans App que on ne déplace pas le useState dans un composant.

> MARTHIN = N2 , N3 , N4

Nomel = N1, N5, N6
