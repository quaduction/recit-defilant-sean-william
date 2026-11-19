// Chapitre 1 : responsable, Felippe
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
