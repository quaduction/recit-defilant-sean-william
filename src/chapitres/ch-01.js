// Chapitre 1 : responsable, Felippe
export const createMedia = () => `
  <h1 class="titre-survol">Les Colons de<br>Catane</h1>
  <p class="texte-survol">Bienvenu sur l’île de Catan, un paysage inhabité qui vous appartient. Foncez pour
    établir votre colonie en rassemblant des ressources à proximité du terrain, en construisant vos
    infrastructures et en créant des accords commerciaux avec vos rivaux! </p>
`;

export const animate = (section) => {
    gsap.set(".titre-survol", {
        autoAlpha: 0
    });

    const tl = gsap.timeline();

    tl.to(".titre-survol", { autoAlpha: 1, duration: 3.5 })

    gsap.from(".texte-survol", {
        opacity: 0,
        y: 50,
        duration: 1,
        scrollTrigger: {
            trigger: ".texte-survol",
            start: "top bottom",
            once: true
        }
    });

    gsap.from(".texte-voleur", {
        opacity: 0,
        y: 50,
        duration: 1,
        scrollTrigger: {
            trigger: ".texte-voleur",
            start: "top bottom",
            once: true
        }
    });

    gsap.from(".texte-objectif", {
        opacity: 0,
        y: 50,
        duration: 1,
        scrollTrigger: {
            trigger: ".texte-objectif",
            start: "top bottom",
            once: true
        }
    });

    gsap.from(".voleur svg path", {
        drawSVG: 0,
        duration: 2,
        scrollTrigger: {
            trigger: ".voleur",
            start: "top bottom",
            once: true
        }
    });
};
