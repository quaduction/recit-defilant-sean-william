// Chapitre 3 : responsable, Sean

gsap.set(".titre-resources", {
    autoAlpha: 0
});

const tl = gsap.timeline();

tl.to(".titre-resources", { autoAlpha: 1, duration: 1 })