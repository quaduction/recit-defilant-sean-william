// Chapitre 9 : responsable, Felipe
export const createMedia = () => `
  <div class="objectifs">
    <h2 class="titre-objectifs">Objectif</h2>
    <p class="texte-objectif">Soyez le premier joueur à atteindre 10 points de victoire. Gagnez-les en utilisant les
      ressources que vous collectez et échangez. Vous pouvez obtenir 2 points bonus en obtenant des cartes spéciales.
    </p>
    <p class="texte-objectif">La première est la carte de route la plus longue, vous pouvez réclamer celle-ci en
      devenant
      le premier joueur à avoir 5 segments de route continus ou plus.</p>
    <div class="cartes">
      <div class="carte">
        <div class="carte-interieur">
          <img class="dos" src="./assets/images/dos_carte_bonus.svg" alt="Dos de la carte">
          <img class="faceroute" src="./assets/images/longestroad.svg" alt="Route la plus longue">
        </div>
      </div>
      <div class="carte">
        <div class="carte-interieur">
          <img class="dos" src="./assets/images/dos_carte_bonus.svg" alt="Dos de la carte">
          <img class="facearmy" src="./assets/images/largestarmy.svg" alt="Plus grande armée">
        </div>
      </div>
    </div>
    <p class="texte-objectif">La deuxième est la plus grande carte de l’armée, vous pouvez réclamer celle-ci en étant
      le
      premier joueur à jouer 3 cartes chevaliers. Cependant, faites attention ! Un autre joueur peut réclamer cette
      carte s’il joue plus de chevaliers que vous. </p>
  </div>
`;

export const animate = (section) => {
  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    // Toutes les animations GSAP du chapitre, ici
    gsap.from(".texte-objectif", {
      opacity: 0,
      y: 50,
      duration: 1,
      scrollTrigger: {
        trigger: ".texte-objectif",
        start: "top bottom",
        once: true,
      },
    });
  });
};
