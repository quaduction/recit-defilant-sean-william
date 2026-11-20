// Chapitre 3 : responsable, Sean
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