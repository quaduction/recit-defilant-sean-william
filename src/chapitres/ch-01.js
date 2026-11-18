// Chapitre 1 : responsable, Felippe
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
    start: "top 80%",
    once: true
  }
});

gsap.from(".texte-voleur", {
  opacity: 0,
  y: 50,
  duration: 1,
  scrollTrigger: {
    trigger: ".texte-survol",
    start: "top 60%",
    once: true
  }
});

gsap.from(".texte-objectif", {
  opacity: 0,
  y: 50,
  duration: 1,
  scrollTrigger: {
    trigger: ".texte-survol",
    start: "top 10%",
    once: true
  }
});

gsap.from(".voleur svg path", {
  drawSVG: 0,
  duration: 2,
  scrollTrigger: {
    trigger: ".voleur",
    start: "top 70%",
    once: true
  }
});