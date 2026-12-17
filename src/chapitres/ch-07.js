// Chapitre 7 : responsable, Sean
export const createMedia = (chapitre) => `
<div class="pinned-container">
    <div class="speciales-contenu">
        <h2 class="titre-cartes-speciales">${chapitre.titre}</h2>
        <div class="container-texte-anim">
            <p class="texte-anim">${chapitre.texte[0]}</p>
            <p class="texte-anim">${chapitre.texte[1]}</p>
            <p class="texte-anim">${chapitre.texte[2]}</p>
            <p class="texte-anim">${chapitre.texte[3]}</p>
        </div>
        <div class="container-texte-carte">
            <p class="texte-carte texte-chevalier">${chapitre.texte[4]}</p>
            <p class="texte-carte texte-monopole">${chapitre.texte[5]}</p>
            <p class="texte-carte texte-deuxpoints">${chapitre.texte[6]}</p>
            <p class="texte-carte texte-routes">${chapitre.texte[7]}</p>
            <p class="texte-carte texte-victoire">${chapitre.texte[8]}</p>
        </div>
        <div class="pile-cartes">
            <div class="container-carte-chevalier">
                <div class="carte">
                    <div class="carte-interieur">
                        <img class="dos" src="./assets/images/cardunknown.svg" alt="Dos de la carte spéciale">
                        <img class="carte-chevalier" src="./assets/images/knight.svg" alt="Carte chevalier">
                    </div>
                </div>
            </div>
            <div class="container-carte-monopole">
                <div class="carte">
                    <div class="carte-interieur">
                        <img class="dos" src="./assets/images/cardunknown.svg" alt="Dos de la carte spéciale">
                        <img class="carte-monopole" src="./assets/images/monopolycard.svg" alt="Carte monopole">
                    </div>
                </div>
                <img class="effet-carte" src="./assets/images/cardwheat.svg" alt="Carte blé">
                <img class="effet-carte" src="./assets/images/cardrock.svg" alt="Carte minerai">
            </div>
            <div class="container-carte-deuxpoints">
                <div class="carte">
                    <div class="carte-interieur">
                        <img class="dos" src="./assets/images/cardunknown.svg" alt="Dos de la carte spéciale">
                        <img class="carte-deuxpoints" src="./assets/images/plustwocard.svg" alt="Carte deuxpoints">
                    </div>
                </div>
                <img class="effet-carte" src="./assets/images/cardtree.svg" alt="Carte bois">
                <img class="effet-carte" src="./assets/images/cardsheep.svg" alt="Carte laine">
            </div>
            <div class="container-carte-routes">
                <div class="carte">
                    <div class="carte-interieur">
                        <img class="dos" src="./assets/images/cardunknown.svg" alt="Dos de la carte spéciale">
                        <img class="carte-routes" src="./assets/images/plustworoad.svg" alt="Carte construction de routes">
                    </div>
                </div>
                <div class="effet-route effet-route-1"></div>
                <div class="effet-route effet-route-2"></div>
            </div>
            <div class="container-carte-victoire">
                <div class="carte">
                    <div class="carte-interieur">
                        <img class="dos" src="./assets/images/cardunknown.svg" alt="Dos de la carte spéciale">
                        <img class="carte-victoire" src="./assets/images/pointcard.svg" alt="Carte point de victoire">
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>
`;

const mm = gsap.matchMedia();

export const animate = (section) => {

    mm.add("(prefers-reduced-motion: no-preference)", () => {

        const texte = section.querySelectorAll(".texte-anim");

        gsap.set(".container-carte-chevalier", { x: -36, y: -16, rotation: -10, zIndex: 1 });
        gsap.set(".container-carte-monopole", { x: -18, y: -8, rotation: -5, zIndex: 2 });
        gsap.set(".container-carte-deuxpoints", { x: 0, y: 0, rotation: 0, zIndex: 3 });
        gsap.set(".container-carte-routes", { x: 18, y: 8, rotation: 5, zIndex: 4 });
        gsap.set(".container-carte-victoire", { x: 36, y: 16, rotation: 10, zIndex: 5 });
        gsap.set(section.querySelectorAll(".texte-carte"), { autoAlpha: 0 });
        gsap.set(texte, { autoAlpha: 0 });

        const t7 = gsap.timeline({
            scrollTrigger: {
                trigger: "#cartes-speciales",
                start: "top top",
                end: "bottom bottom",
                scrub: 1
            }
        });

        t7.to(texte[0], { autoAlpha: 1, duration: 1 }, 0.2)
            .to(texte[1], { autoAlpha: 1, duration: 1 }, "+=0.6")
            .to(texte[0], { autoAlpha: 0, duration: 0.6 }, "<")
            .to(texte[2], { autoAlpha: 1, duration: 1 }, "+=0.6")
            .to(texte[1], { autoAlpha: 0, duration: 0.6 }, "<")
            .to(texte[3], { autoAlpha: 1, duration: 1 }, "+=0.6")
            .to(texte[2], { autoAlpha: 0, duration: 0.6 }, "<")
            .to(texte[3], { autoAlpha: 0, duration: 0.6 }, "+=1");

        t7.to(".container-carte-chevalier", { x: 0, y: 0, rotation: 0, scale: 1.25, zIndex: 20, duration: 2, ease: "power2.inOut" })
            .to(".container-carte-chevalier .carte-interieur", { rotationY: 180, duration: 1.2, ease: "power2.inOut" }, "<0.8")
            .to(".texte-chevalier", { autoAlpha: 1, duration: 0.8 }, "<0.4")
            .to(".container-carte-chevalier", { scale: 1.5, rotation: -10, duration: 0.5, yoyo: true, repeat: 1, ease: "power2.inOut" }, "+=0.6")
            .to(".container-carte-chevalier", { x: -36, y: -16, rotation: -10, scale: 1, zIndex: 1, duration: 2, ease: "power2.inOut" }, "+=3.2");

        gsap.set(".container-carte-monopole .effet-carte", { x: (i) => (i === 0 ? -220 : 220), y: 0, autoAlpha: 0 });
        t7.to(".container-carte-monopole", { x: 0, y: 0, rotation: 0, scale: 1.25, zIndex: 21, duration: 2, ease: "power2.inOut" })
            .to(".container-carte-monopole .carte-interieur", { rotationY: 180, duration: 1.2, ease: "power2.inOut" }, "<0.8")
            .to(".texte-monopole", { autoAlpha: 1, duration: 0.8 }, "<0.4")
            .to(".texte-chevalier", { autoAlpha: 0, duration: 0.6 }, "<0.8")
            .to(".container-carte-monopole .effet-carte", { x: 0, autoAlpha: 1, duration: 1.2, ease: "power2.out" }, "+=0.6")
            .to(".container-carte-monopole .effet-carte", { autoAlpha: 0, y: -40, duration: 0.8 }, "+=1.6")
            .to(".container-carte-monopole", { x: -18, y: -8, rotation: -5, scale: 1, zIndex: 2, duration: 2, ease: "power2.inOut" }, "+=3.2");

        gsap.set(".container-carte-deuxpoints .effet-carte", { x: 0, y: 0, scale: 0, autoAlpha: 1 });
        t7.to(".container-carte-deuxpoints", { x: 0, y: 0, rotation: 0, scale: 1.25, zIndex: 22, duration: 2, ease: "power2.inOut" })
            .to(".container-carte-deuxpoints .carte-interieur", { rotationY: 180, duration: 1.2, ease: "power2.inOut" }, "<0.8")
            .to(".texte-deuxpoints", { autoAlpha: 1, duration: 0.8 }, "<0.4")
            .to(".texte-monopole", { autoAlpha: 0, duration: 0.6 }, "<0.8")
            .to(".container-carte-deuxpoints .effet-carte", { x: (i) => (i === 0 ? -110 : 110), scale: 0.7, duration: 1, ease: "back.out(1.7)" }, "+=0.6")
            .to(".container-carte-deuxpoints .effet-carte", { x: 0, scale: 0, duration: 0.8, ease: "power2.in" }, "+=1.6")
            .to(".container-carte-deuxpoints", { x: 0, y: 0, rotation: 0, scale: 1, zIndex: 3, duration: 2, ease: "power2.inOut" }, "+=3.2");

        gsap.set(".container-carte-routes .effet-route", { scaleX: 0, autoAlpha: 1 });
        t7.to(".container-carte-routes", { x: 0, y: 0, rotation: 0, scale: 1.25, zIndex: 23, duration: 2, ease: "power2.inOut" })
            .to(".container-carte-routes .carte-interieur", { rotationY: 180, duration: 1.2, ease: "power2.inOut" }, "<0.8")
            .to(".texte-routes", { autoAlpha: 1, duration: 0.8 }, "<0.4")
            .to(".texte-deuxpoints", { autoAlpha: 0, duration: 0.6 }, "<0.8")
            .to(".container-carte-routes .effet-route", { scaleX: 1, duration: 1, ease: "power2.out", stagger: 0.3 }, "+=0.6")
            .to(".container-carte-routes .effet-route", { scaleX: 0, duration: 0.6 }, "+=1.6")
            .to(".container-carte-routes", { x: 18, y: 8, rotation: 5, scale: 1, zIndex: 4, duration: 2, ease: "power2.inOut" }, "+=3.2");

        t7.to(".container-carte-victoire", { x: 0, y: 0, rotation: 0, scale: 1.25, zIndex: 24, duration: 2, ease: "power2.inOut" })
            .to(".container-carte-victoire .carte-interieur", { rotationY: 180, duration: 1.2, ease: "power2.inOut" }, "<0.8")
            .to(".texte-victoire", { autoAlpha: 1, duration: 0.8 }, "<0.4")
            .to(".texte-routes", { autoAlpha: 0, duration: 0.6 }, "<0.8")
            .to(".container-carte-victoire", { scale: 1.45, duration: 0.5, yoyo: true, repeat: 1, ease: "power2.out" }, "<")
            .to(".container-carte-victoire", { x: 36, y: 16, rotation: 10, scale: 1, zIndex: 5, duration: 2, ease: "power2.inOut" }, "+=3.2");
    });
};
