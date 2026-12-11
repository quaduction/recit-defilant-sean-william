// Chapitre 6 : responsable, Felipe
export const createMedia = () => `
  <div class="voleur">
    <h2 class="titre-voleur">Voleur</h2>
    <p class="texte-voleur">Le voleur est une pièce de jeu qui commence dans l’hexagone du désert. Cependant, chaque
      fois qu’un 7 est lancé sur les dés, le joueur qui a roulé le nombre prend le voleur et le déplace vers un
      hexagone
      de son choix. Ce joueur peut alors voler les ressources ou les marchandises de l’adversaire occupant cet
      hexagone.
      Jusqu’à ce qu’un autre 7 soit lancé et que le voleur se déplace, aucune ressource ne peut être produite à partir
      de cet hexagone. </p>
      <p id="resultat-des">
        <button id="bouton-des">Lancer les dés</button>
      </p>
    <svg width="108" height="250" viewBox="0 0 108 250" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M56.5 248.5C22.9 249.7 5.5 242.333 1 238.5V213.5L11 197.5C5.5 186 1 155.4 1 131C1 106.6 14 77.8334 20.5 66.5001C14.5 44.5 14 1 56.5 1C91 4.5 91.8333 48.0001 85 66.5001C92 73.5 107 107 107 134.5C107 192 95.5 195.5 96 197.5C96.4 199.1 103.5 208.833 107 213.5V238.5C104.167 241.333 90.1 247.3 56.5 248.5Z"
        fill="black" stroke-width="2" stroke="white" />
    </svg>
  </div>
`;

export const animate = (section) => {
  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    // Toutes les animations GSAP du chapitre, ici
    gsap.from(".texte-voleur", {
      opacity: 0,
      y: 50,
      duration: 1,
      scrollTrigger: {
        trigger: ".texte-voleur",
        start: "top bottom",
        once: true,
      },
    });

    gsap.from(".voleur svg path", {
      drawSVG: 0,
      duration: 2,
      scrollTrigger: {
        trigger: ".voleur",
        start: "top bottom",
        once: true,
      },
    });
  });

  const resultat = section.querySelector("#resultat-des");
  async function lancerDes() {
    try {
      const reponse = await fetch("https://pixeltable.net/api/roll?dice=2d6", {
        signal: AbortSignal.timeout(1000)
      });
      const lancer = await reponse.json();
      console.log(lancer.total);
      resultat.textContent = "Résultat du lancer : " + lancer.total;
    } catch {
      const de1 = Math.floor(Math.random() * 6) + 1;
      const de2 = Math.floor(Math.random() * 6) + 1;
      console.log(de1 + de2);
      resultat.textContent = "Résultat du lancer : " + (de1 + de2);
    }
  }

  const bouton = section.querySelector("#bouton-des");
  bouton.addEventListener("click", lancerDes);
};
