// Chapitre 8 : responsable, Sean
export const createMedia = () => `
  <div class="echanges">
    <div class="echanges-container-top">
      <h2 class="titre-echanges">Échanges</h2>
      <p class="texte-echanges">Les joueurs peuvent s'échanger librement n'importe quelle carte entre eux. Un joueur
        peut
        également demander une de n'importe quelle carte de la banque pour quatre cartes de la même resource ou trois
        cartes de la même resource si le port correspondant est acquis ou deux cartes d'une resource spécifique d'un
        port
        correspondant.</p>
    </div>
    <div class="echanges-container-bottom">
      <div class="echanges-container-left">
        <img src="./assets/images/person.svg" alt="joueur" class="personne">
        <img class="carte-echange-brique" src="./assets/images/cardbrick.svg" alt="Carte bois">
      </div>
      <div class="echanges-container-center">
        <img src="./assets/images/bank.svg" alt="banque" class="bank">
      </div>
      <div class="echanges-container-right">
        <img src="./assets/images/person.svg" alt="joueur" class="personne">
        <img class="carte-echange-sheep" src="./assets/images/cardsheep.svg" alt="Carte bois">
      </div>
    </div>
  </div>
`;
const mm = gsap.matchMedia();

export const animate = (section) => {
  mm.add("(prefers-reduced-motion: no-preference)", () => {
  gsap.set(".carte-echange-brique", {
    x: 0,
    y: 0
  });
  gsap.set(".carte-echange-sheep", {
    x: 0,
    y: 0
  });


  const t8 = gsap.timeline({

    scrollTrigger: {
      trigger: "#echanges",
      start: "top top",
      end: "+=300%",
      scrub: true,
      pin: true // Besoin de 300vh bottom-margin pour la section au complet
    },
  });

  t8.to(".carte-echange-brique", { x: 250, y: 0, duration: 1 })
    .to(".carte-echange-sheep", { x: -250, y: 0, duration: 1 }, "<"); // < pour Jouer en même temps
  })
}