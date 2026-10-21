# Cahier de charges : [Titre du récit]

**Équipe** : Sean Larry Driesen, William Briand, Luiz Felippe Avelino Sousa
**Thème** : Explicatif: manuel interactif immersif de Les Colons de Catane
**Brainstorm** : [Lien](https://www.figma.com/board/YLZS1cN6LlvTg4sB6ls1qt/Defilant?node-id=0-1&t=yLhdp3PkG0OwxT6A-1)
**Storyboard Figma** : [Lien](https://www.figma.com/design/ueF9syOlZ9z3m5ZBAqPIHB/Defilant?node-id=0-1&t=ODzZpHPQVHwLqQkq-1)
**Storyboard PDF** : INSERT HERE

## 1. Le concept

[En 3 à 5 phrases : de quoi parle votre récit, quelle émotion ou quelle idée le visiteur doit retenir, et à qui il s'adresse.]

**En une phrase** : [votre récit résumé en une seule phrase]

## 2. Le storyboard

[Le lien Figma, et 2 ou 3 phrases sur le déroulement général : comment le récit commence, où est le point culminant, comment il se termine.]

## 3. Les chapitres

| # | Titre            | Racontage                                                                        | Animation signature | Médias              | Responsable |
| - | ---------------- | -------------------------------------------------------------------------------- | ------------------- | ------------------- | ----------- |
| 1 | Survol           | Raconter Catan en 30 secondes                                                    | Parallax???         | CSS???              | Felipe      |
| 2 | Plateau          | Expliquer les tuiles différentes                                                 | ???                 | 5 Tuiles et 4 ports | William     |
| 3 | Resources        | Expliquer les resources différentes                                              | ???                 | 4 Cartes            | Sean        |
| 4 | Bâtiments        | Expliquer les bâtiments différents.                                              | ???                 | 4 bâtiments         | William     |
| 5 | Dés              | Expliquer le role du dé.                                                         | ???                 | Dés 3D              | William     |
| 6 | Voleur           | Expliquer le role du voleur.                                                     | ???                 | Voleur              | Felipe      |
| 7 | Cartes spéciales | Expliquer les cartes spéciales.                                                  | ???                 | 5 Cartes            | Sean        |
| 8 | Échanges         | Expliquer les échanges entre joueurs, la banque et les ports.                    | ???                 | ???                 | Sean        |
| 9 | Objectifs        | Expliquer 10 point pour gagner, route la plus longue, plus grande armée et carte | ???                 | ???                 | Felipe      |

Vérification : chaque technique (CSS au défilement, GSAP + ScrollTrigger, IntersectionObserver) apparaît au moins une fois.

## 4. La matrice de responsabilités

| Élément | Responsable | Ce que ça comprend |
|---|---|---|
| Chapitres [numéros] | [Prénom] | Contenu, intégration, animations |
| Chapitres [numéros] | [Prénom] | Contenu, intégration, animations |
| Média animable 1 : [format] | [Prénom] | Préparation et intégration |
| Média animable 2 : [format] | [Prénom] | Préparation et intégration |
| Composant Vue : [navigateur de chapitres ou barre de progression] | [Prénom] | |
| *Fetch* externe et dataviz | [Prénom] | |
| Chargement des chapitres (JSON) | [Prénom] | |
| Structure commune (HTML, CSS de base, mise en page) | [Ensemble ou Prénom] | |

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

- **Chapitre** : [numéro]
- **La question** à laquelle le moment répond : [ex. combien de fois la Terre a-t-elle tremblé cette semaine?]
- **Genre de données souhaitées** : [ex. la température heure par heure dans une ville]
- **La forme imaginée** : [chiffre géant / une unité par donnée / barres / échelle / ligne du temps / autre]
- **Ce qu'elles racontent dans le récit** : [1 ou 2 phrases : la chute]
- **Pistes d'API, si vous en avez trouvé** : [facultatif]

## 7. L'inventaire des médias

| Média | Chapitre | Source (produit, banque, IA) | Format | Responsable |
|---|---|---|---|---|
| | | | | |

Médias animables choisis :

- [Prénom] : [image en calques / spritesheet / SVG préparé pour GSAP], pour le chapitre [numéro]
- [Prénom] : [image en calques / spritesheet / SVG préparé pour GSAP], pour le chapitre [numéro]

## 8. Les choix technologiques

[Pour chaque outil, 1 ou 2 phrases : pourquoi lui, pour ce projet.]

- **GSAP + ScrollTrigger** : [...]
- **Vue.js (CDN)** : [...]
- **Hébergement** : [...]
- **Autres** (Anime.js, Chart.js, etc., s'il y a lieu) : [...]

## 9. Le calendrier de l'équipe (jusqu'au prototype du 13 nov.)

| Semaine | [Prénom] | [Prénom] |
|---|---|---|
| 23 oct. | | |
| 28 oct. | | |
| 4 nov. | | |
| 11 nov. | | |

## 10. Les risques et le plan B

[2 ou 3 risques, et ce que vous couperez ou simplifierez si le temps manque. Ex. « Si la spritesheet prend trop de temps, on réduit à 8 images. »]