// Chapitre 3 : responsable, Sean

gsap.set(".titre-resources", {
    autoAlpha: 0
});
gsap.set(".carte-bois", {
    x: 0,
    y: 0
});

const tl = gsap.timeline();

tl.to(".titre-resources", { autoAlpha: 1, duration: 1 })
tl.to(".carte-bois", { x: 900, y: -175, duration: 1.25 })