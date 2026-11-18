// Chapitre 8 : responsable, Sean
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