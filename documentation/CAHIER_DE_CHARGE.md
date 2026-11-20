# Cahier de charges : [Titre du récit]

**Équipe** : Sean Larry Driesen, William Briand, Luiz Felippe Avelino Sousa
**Thème** : Explicatif: manuel interactif immersif de *Les Colons de Catane*
**Brainstorm** : [Lien](https://www.figma.com/board/YLZS1cN6LlvTg4sB6ls1qt/Defilant)
**Storyboard Figma** : [Lien](https://www.figma.com/design/ueF9syOlZ9z3m5ZBAqPIHB/Defilant)
**Storyboard PDF** : [Lien](./Defilant.pdf)

## 1. Le concept

Un défilant explicatif et immersif qui plonge dans le monde du jeu de société: *Les Colons de Catane*. Notre expérience a pour but de faire découvrir et expliquer les règles et l'univers de ce dernier. Le récit s'adresse à ceux qui désirent apprendre le jeu ou découvrir une nouvelle expérience.

**En une phrase** : Un défilant explicatif et immersif du jeu de société: *Les Colons de Catane*.

## 2. Le storyboard

[Lien](https://www.figma.com/design/ueF9syOlZ9z3m5ZBAqPIHB/Defilant)

Le récit explique globalement ce qu'est le jeu de société *Les Colons de Catane* avant de rentrer dans les détails. En premier, l'on explique le plateau et les tuiles différentes, transionnant aux cartes de resources et aux batiments. Les méchaniques plus complexes mais plus excitentes sont ensuite expliqués.

## 3. Les chapitres

| # | Titre            | Racontage                                                                        | Animation signature                    | Médias                      | Responsable |
| - | ---------------- | -------------------------------------------------------------------------------- | -------------------------------------- | --------------------------- | ----------- |
| 1 | Survol           | Raconter Catan en 30 secondes                                                    | Parallax                               | Carton titre                | Felipe      |
| 2 | Plateau          | Expliquer les tuiles différentes                                                 | Tableau qui s'assemble                 | 5 Tuiles et 4 ports         | William     |
| 3 | Resources        | Expliquer les resources différentes                                              | GSAP + ScrollTrigger, piger les cartes | 4 Cartes                    | Sean        |
| 4 | Bâtiments        | Expliquer les bâtiments différents.                                              | Morph entre les types                  | 4 bâtiments                 | William     |
| 5 | Dés              | Expliquer le role du dé.                                                         | Rouler les dés 3D                      | Dés 3D                      | William     |
| 6 | Voleur           | Expliquer le role du voleur.                                                     | CSS au defilement                      | Voleur et dés               | Felipe      |
| 7 | Cartes spéciales | Expliquer les cartes spéciales.                                                  | GSAP + ScrollTrigger, piger les cartes | 5 Cartes                    | Sean        |
| 8 | Échanges         | Expliquer les échanges entre joueurs, la banque et les ports.                    | IntersectionObserver                   | Banque                      | Sean        |
| 9 | Objectifs        | Expliquer 10 point pour gagner, route la plus longue, plus grande armée et carte | CSS au defilement                      | Bâtiments et 2 cartes bonus | Felipe      |

## 4. La matrice de responsabilités

| Élément            | Responsable | Ce que cela comprend      |
| ------------------ | ----------- | ------------------------- |
| Chapitres 1, 6, 9  | Felipe      | Médias, texte, animations |
| Chapitres 2, 4 ,5  | William     | Médias, texte, animations |
| Chapitres 3, 7, 8  | Sean        | Médias, animations        |
| Composant Vue      | William     | Navigateur de chapitres   |
| Composant Vue      | Sean        | Barre de progression      |
| Composant Vue      | Felipe      | Crédits                   |
| Fetch externe      | Felipe      |                           |
| Chargement données | Sean        |                           |
| Structure commune  | Sean        |                           |
| SVGMorph           | William     |                           |

## 5. Le modèle de données

Un exemple d'objet chapitre, tel qu'il sera dans votre fichier JSON :

```json
{
  "id": 1,
  "titre": "La forêt s'éveille",
  "texte": "...",
  "medias": [
    { "type": "image", "src": "assets/images/foret-fond.webp", "alt": "..." }
  ]
}
```

[Ajoutez ou retirez des propriétés selon vos besoins, et expliquez en 1 ou 2 phrases vos choix.]

## 6. La dataviz

L'API sera choisie au cours du mer. 11 nov. Pour l'instant, décrivez l'idée.

- **Chapitre** : 5
- **La question** à laquelle le moment répond : distribution moyenne des jets de 2 dés
- **Genre de données souhaitées** : distribution moyenne des jets de 2 dés
- **La forme imaginée** : diagrame à barres montrant la distribution
- **Ce qu'elles racontent dans le récit** : explication des chances de resources, transition vers voleur
- **Pistes d'API, si vous en avez trouvé** : [facultatif]

## 7. L'inventaire des médias

| Média              | Chapitre         | Source  | Format | Responsable |
| ------------------ | ---------------- | ------- | ------ | ----------- |
| Carton titre       | 1                | Produit | SVG    | Felipe      |
| 5 tuiles           | 2, 3, 4, 5, 6, 8 | Produit | SVG    | William     |
| 4 ports            | 2, 8             | Produit | SVG    | William     |
| 4 cartes resources | 3, 4, 5, 6, 7, 8 | Produit | SVG    | Sean        |
| 4 bâtiments        | 4, 5, 6, 7, 8, 9 | Produit | SVG    | William     |
| Dés 3D             | 5, 6             | Produit | SVG    | William     |
| Voleur             | 6                | Produit | SVG    | Felipe      |
| 5 Cartes spéciales | 7, 9             | Produit | SVG    | Felipe      |
| Banque             | 8                | Produit | SVG    | Sean        |
| Figure joueur      | 8, 9             | Produit | SVG    | Sean        |

## 9. Le calendrier de l'équipe (jusqu'au prototype du 13 nov.)

| Semaine    | Sean                                                               | William                             | Felipe                              |
| ---------- | ------------------------------------------------------------------ | ----------------------------------- | ----------------------------------- |
| 26 octobre | Structure commune, chargement données, création médias, Chapitre 3 | Styles, Création médias, chapitre 2 | Styles, Création médias, chapitre 1 |
| 2 novembre | Chapitre 3, 7                                                      | Chapitre 2, 4, Vue                  | Chapitre 1, 6, Fetch externe        |
| 9 novembre | Chapitre 7, 8, finalisations                                       | Chapitre 4, 5, finalisations        | Chapitre 6, 9, finalisations        |

## 10. Les risques et le plan B

1. le 3D CSS pourrait afficher des problèmes sur mobile. Le plan B serait de remplacer les médias.
2. Il pourrait y avoir des complexités au niveau de l'usage GSAP, on pourrait diminuer son utilisation, réduire leur complexité et prioriser le CSS plus simple.
3. Il pourrait y avoir des problèmes de performances, dans ce cas on va optimiser nos images et peut etre réduire le nombre d'éléments animés
