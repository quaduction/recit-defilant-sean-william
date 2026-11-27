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
        <div class="carte">
          <div class="carte-interieur">
            <img class="dos" src="./assets/images/cardunknown.svg" alt="Dos de la carte">
            <img class="carte-echange-brique" src="./assets/images/cardbrick.svg" alt="Carte bois">
          </div>
        </div>
      </div>
      <div class="echanges-container-center">
        <img src="./assets/images/bank.svg" alt="banque" class="bank">
      </div>
      <div class="echanges-container-right">
        <img src="./assets/images/person.svg" alt="joueur" class="personne">
        <div class="carte">
          <div class="carte-interieur">
            <img class="dos" src="./assets/images/cardunknown.svg" alt="Dos de la carte">
            <img class="carte-echange-sheep" src="./assets/images/cardsheep.svg" alt="Carte bois">
          </div>
        </div>
      </div>
    </div>
  </div>
`;

export const animate = (section) => {
    gsap.set(".carte-echange-brique", {
        x: 0,
        y: 0
    });
    gsap.set(".carte-echange-sheep", {
        x: 0,
        y: 0
    });

    const t8 = gsap.timeline(
        {
            scrollTrigger: {
                trigger: ".echanges",
                start: "top",
                end: "+=300%",
                scrub: true,
                pin: true
            },
        }
    );

    t8.to(".carte-echange-brique", { x: -200, y: 0, duration: 1 })
    t8.to(".carte-echange-sheep", { x: 200, y: 0, duration: 1 })
}