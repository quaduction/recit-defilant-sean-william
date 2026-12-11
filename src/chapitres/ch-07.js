// Chapitre 7 : responsable, Sean
export const createMedia = () => `
  <h2 class="titre-cartes-speciales">Cartes spéciales</h2>
  <p class="texte-cartes-speciales">Certaines cartes spéciales existent. Ces cartes sont acquéris en échangeant un
    mouton, un blé et un bois pour une carte spéciale, tant qu'il y en a de disponible. Parmi les cartes spéciales
    sont
    le +2, qui donne deux nouvelles cartes au joueur qui l'utilise et ce dernier décide de quelle carte resource il
    s'agit.</p>
  <div class="carte">
    <div class="carte-interieur">
      <img class="dos" src="./assets/images/cardunknown.svg" alt="Dos de la carte">
      <img class="carte-speciale" src="./assets/images/cardplustwo.svg" alt="Carte bois">
    </div>
  </div>
`;

const mm = gsap.matchMedia();

export const animate = (section) => {
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    gsap.set(".carte-speciale", {
      x: 0,
      y: 0,
      rotation: 0
    });

    const t7 = gsap.timeline();

    t7.to(".carte-speciale", { rotation: -45, duration: 0.75 })
    t7.to(".carte-speciale", { rotation: 45, duration: 0.75 })
    t7.to(".carte-speciale", { rotation: -45, duration: 0.75 })
  })
}