// Chapitre 1 : responsable, Felippe
gsap.set(".titre-survol", {
    scale: 0
});

const tl = gsap.timeline();

tl.to(".titre-survol", { scale: 1, duration: 1 })
