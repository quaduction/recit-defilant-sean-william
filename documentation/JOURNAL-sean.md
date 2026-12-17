# Inspiration
1. [Firewatch](https://www.firewatchgame.com/) - Parallax: images en calques qui défilent à des vitesses différentes.
2. [Shorthand](https://shorthand.com/the-craft/an-introduction-to-scrollytelling/index.html) - Images similaires avec léger changement qui changent avec le scroll. Le scroll est bloqué pendant que les images changent.
3. [Scroll-driven animations](https://scroll-driven-animations.style/) - Scroll shadows, montre qu'un élément est scrollable avec des ombres au haut et au bas de l'élément.

# Brainstorm
![Figjam](./figjam.png)

# Questions Blocs
Bloc 2
1. Qu'est-ce que j'ai accompli depuis le dernier bloc? (Vous pouvez faire référence à vos commits.)
    La structure [commune](https://github.com/quaduction/recit-defilant-sean-william/commit/d57c6848b74d399c8185a07b2d64c43f3da900dc) et une animation de test.
2. Quelle a été ma principale difficulté et comment je l'ai surmontée?
    Je n'ai pas rencontré de difficultés.
3. Qu'est-ce que j'ai appris que je ne savais pas avant?
    J'ai appris comment utiliser gsap.
4. Quelle est ma prochaine étape concrète?
    Créer et animer mes médias.
5. Si j'ai utilisé l'IA comme source pour un média : qu'est-ce que j'ai préparé moi-même, et qu'est-ce que ça m'a appris?
    Je n'ai pas utilisé l'IA.

Bloc 3
1. Qu'est-ce que j'ai accompli depuis le dernier bloc? (Vous pouvez faire référence à vos commits.)
    Le début de chaque chapitre (commits ch 3,7,8) et les assets.
2. Quelle a été ma principale difficulté et comment je l'ai surmontée?
    Je n'ai pas rencontré de difficultés.
3. Qu'est-ce que j'ai appris que je ne savais pas avant?
    Je n'ai pas appris quelque chose de nouveau, j'ai utilisé mes conaissances existentes.
4. Quelle est ma prochaine étape concrète?
    Finir d'animer et polir les chapitres.
5. Si j'ai utilisé l'IA comme source pour un média : qu'est-ce que j'ai préparé moi-même, et qu'est-ce que ça m'a appris?
    Je n'ai pas utilisé l'IA.

Bloc 4
1. Qu'est-ce que j'ai accompli depuis le dernier bloc? (Vous pouvez faire référence à vos commits.)
    Le style commun du texte et du [fond](https://github.com/quaduction/recit-defilant-sean-william/commit/1ca8e556bd3473701e960f6258de21fdb3cc0071), la [barre de progression](https://github.com/quaduction/recit-defilant-sean-william/commit/05ddd79b53c3af9fecb61eb0d31f8963c5495adf), exporter les chapitres et animations dans les nouvelles fonctions.
2. Quelle a été ma principale difficulté et comment je l'ai surmontée?
    Ma difficulté principale a été de devoir réaliser que personne avant moi n'avais importé vue, donc mes tests sur ma composante vue ne se manifestaient pas.
3. Qu'est-ce que j'ai appris que je ne savais pas avant?
    J'ai appris à utiliser vue.js pour implémenter une barre de progression.
4. Quelle est ma prochaine étape concrète?
    Finir d'animer et polir les chapitres.
5. Si j'ai utilisé l'IA comme source pour un média : qu'est-ce que j'ai préparé moi-même, et qu'est-ce que ça m'a appris?
    Je n'ai pas utilisé l'IA.

Bloc 5
1. Qu'est-ce que j'ai accompli depuis le dernier bloc? (Vous pouvez faire référence à vos commits.)
    La finalisation précise de mes animations et l'[optimisation](https://github.com/quaduction/recit-defilant-sean-william/commit/e5b8c836b709ab8a3786f6055bb2d705c7c35e89) des [medias](https://github.com/quaduction/recit-defilant-sean-william/commit/825cb8711e7b43312d304b77b8dbf596c126540a) de 1.2mb à 0.2mb.
2. Quelle a été ma principale difficulté et comment je l'ai surmontée?
    Ma difficulté principale a été de préparer une longue timeline gsap (ch. 8) que j'ai du diviser en phases et garder responsive.
3. Qu'est-ce que j'ai appris que je ne savais pas avant?
    J'ai appris que ajouter un chiffre après "<" dans les arguments d'un .to pour une animation gsap offre un delai avant de jouer l'animation qui devrait jouer en même temps.
4. Quelle est ma prochaine étape concrète?
    Présenter le projet.
5. Si j'ai utilisé l'IA comme source pour un média : qu'est-ce que j'ai préparé moi-même, et qu'est-ce que ça m'a appris?
    Je n'ai pas utilisé l'IA.

## QA croisée (QA que j'ai fait du récit d'une autre équipe)

- Dépôt testé (Dépot GitHub du récit de l'autre équipe) : https://github.com/Fatlys/recit-defilant-MohamedSadki-AdamBenFradj
- Récit testé (Site web live du récit de l'autre équipe) : https://fatlys.github.io/recit-defilant-MohamedSadki-AdamBenFradj/
- Mon rapport de tests croisés : https://github.com/Fatlys/recit-defilant-MohamedSadki-AdamBenFradj/issues/26

## Bilan final
1. Mon plus grand défi dans ce projet, et comment je l'ai surmonté.
    Mon plus grand défi était de penser aux animations et de planifier comment les animer avec Gsap. J'ai utilisé certaines idées et exemples de mes co-équipiers pour me débloquer lorsque je ne savais plus où je voulais avancer avec mes animations.
2. Ma plus grande fierté personnelle (un chapitre, une animation, un bout de code), et pourquoi.
    Ma plus grande fierté est la barre de progression vue.js qui fonctionne correctement. Malgré que nous avions vu comment faire cette barre de progression en classe durant le bac à sable, j'avais décidé de devancer le bac à sable et compléter la barre de progression en regardant sa section directement. J'ai été surpris que la barre de progression fonctionne du premier coup.
3. Notre collaboration : une chose qui a bien marché en équipe, et une chose que je ferais autrement.
    Malgré le fait que nous étions trois, nous avions éviter la majorité des merge conflicts possible avec notre organisation de fichier et le fait que nous fessions des git merge souvent. J'organiserais les chapitres non en fonction des éléments graphiques à créer. Cela a mené à des animations de cartes assez génériques comme une seule personne était en charge de presque tous les chapitres de cartes.
4. Ce que j'ai appris dans ce projet et que je vais réutiliser.
    J'ai aimé apprendre Gsap et Vue. Il est possible que je vais les réutiliser plus tard.