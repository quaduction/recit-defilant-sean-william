// Chapitre 3 : responsable, Sean
export const createMedia = () => `
  <div class="resources-container-left">
    <p>La carte bois est produite par les tuiles forêts.</p>
  </div>
  <div class="resources-container-center">
    <h2 class="titre-resources">Resources</h2>
    <p class="texte-resources">Les cartes de resources sont les monnaies courrantes de Catane. Ce sont la carte
      mouton,
      la
      carte bois, la carte brique, la carte roche, et la carte blé. Chaque carte est produite par sa tuile
      spécifique
      sur
      la carte lorsque la somme des dés tombe sur le numéro de la tuile correspondante.</p>
  </div>
  <div class="resources-container-right">
    <div class="carte">
      <div class="carte-interieur">
        <img class="dos" src="./assets/images/cardunknown.svg" alt="Dos de la carte">
        <img class="carte-bois" src="./assets/images/cardtree.svg" alt="Carte bois">
      </div>
    </div>
    <div class="carte">
      <div class="carte-interieur">
        <img class="dos" src="./assets/images/cardunknown.svg" alt="Dos de la carte">
        <img class="carte-roche" src="./assets/images/cardrock.svg" alt="Carte bois">
      </div>
    </div>
    <div class="carte">
      <div class="carte-interieur">
        <img class="dos" src="./assets/images/cardunknown.svg" alt="Dos de la carte">
        <img class="carte-mouton" src="./assets/images/cardsheep.svg" alt="Carte bois">
      </div>
    </div>
    <div class="carte">
      <div class="carte-interieur">
        <img class="dos" src="./assets/images/cardunknown.svg" alt="Dos de la carte">
        <img class="carte-brique" src="./assets/images/cardbrick.svg" alt="Carte bois">
      </div>
    </div>
    <div class="carte">
      <div class="carte-interieur">
        <img class="dos" src="./assets/images/cardunknown.svg" alt="Dos de la carte">
        <img class="carte-ble" src="./assets/images/cardwheat.svg" alt="Carte bois">
      </div>
    </div>
  </div>
`;

export const animate = (section) => {
    gsap.set(".titre-resources", {
        autoAlpha: 0
    });
    gsap.set(".carte-bois", {
        x: 0,
        y: 0
    });

    const t3 = gsap.timeline();

    t3.to(".titre-resources", { autoAlpha: 1, duration: 1 })
    t3.to(".carte-bois", { x: 900, y: -175, duration: 1.25 })
}