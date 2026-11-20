// Chapitre 7 : responsable, Sean
export const animate = (section) => {
    gsap.set(".carte-speciale", {
        x: 0,
        y: 0,
        rotation: 0
    });

    const t7 = gsap.timeline();

    t7.to(".carte-speciale", { rotation: -45, duration: 0.75 })
    t7.to(".carte-speciale", { rotation: 45, duration: 0.75 })
    t7.to(".carte-speciale", { rotation: -45, duration: 0.75 })
}