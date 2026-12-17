// Chapitre 3 : responsable, Sean
export const createMedia = (chapitre) => `
<div class="pinned-container">
    <div class="resources-contenu">
        <h2 class="titre-resources">${chapitre.titre}</h2>
        <div class="container-texte-anim">
            <p class="texte-anim">${chapitre.texte[0]}</p>
            <p class="texte-anim">${chapitre.texte[1]}</p>
            <p class="texte-anim">${chapitre.texte[2]}</p>
            <p class="texte-anim">${chapitre.texte[3]}</p>
        </div>
        <div class="container-texte-carte">
            <p class="texte-carte texte-bois">${chapitre.texte[4]}</p>
            <p class="texte-carte texte-mouton">${chapitre.texte[5]}</p>
            <p class="texte-carte texte-ble">${chapitre.texte[6]}</p>
            <p class="texte-carte texte-brique">${chapitre.texte[7]}</p>
            <p class="texte-carte texte-roche">${chapitre.texte[8]}</p>
        </div>
        <div class="pile-cartes">
            <div class="container-carte-bois">
                <div class="carte">
                    <div class="carte-interieur">
                        <img class="dos" src="./assets/images/cardunknown.svg" alt="Dos de la carte">
                        <img class="carte-bois" src="./assets/images/cardtree.svg" alt="Carte bois">
                    </div>
                </div>
            </div>
            <div class="container-carte-mouton">
                <div class="carte">
                    <div class="carte-interieur">
                        <img class="dos" src="./assets/images/cardunknown.svg" alt="Dos de la carte">
                        <img class="carte-mouton" src="./assets/images/cardsheep.svg" alt="Carte mouton">
                    </div>
                </div>
            </div>
            <div class="container-carte-ble">
                <div class="carte">
                    <div class="carte-interieur">
                        <img class="dos" src="./assets/images/cardunknown.svg" alt="Dos de la carte">
                        <img class="carte-ble" src="./assets/images/cardwheat.svg" alt="Carte blé">
                    </div>
                </div>
            </div>
            <div class="container-carte-roche">
                <div class="carte">
                    <div class="carte-interieur">
                        <img class="dos" src="./assets/images/cardunknown.svg" alt="Dos de la carte">
                        <img class="carte-roche" src="./assets/images/cardrock.svg" alt="Carte roche">
                    </div>
                </div>
            </div>
            <div class="container-carte-brique">
                <div class="carte">
                    <div class="carte-interieur">
                        <img class="dos" src="./assets/images/cardunknown.svg" alt="Dos de la carte">
                        <img class="carte-brique" src="./assets/images/cardbrick.svg" alt="Carte brique">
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

        gsap.set(".container-carte-bois", { x: -36, y: -16, rotation: -10, zIndex: 1 });
        gsap.set(".container-carte-mouton", { x: -18, y: -8, rotation: -5, zIndex: 2 });
        gsap.set(".container-carte-ble", { x: 0, y: 0, rotation: 0, zIndex: 3 });
        gsap.set(".container-carte-roche", { x: 18, y: 8, rotation: 5, zIndex: 4 });
        gsap.set(".container-carte-brique", { x: 36, y: 16, rotation: 10, zIndex: 5 });
        gsap.set(section.querySelectorAll(".texte-carte"), { autoAlpha: 0 });
        gsap.set(texte, { autoAlpha: 0 });

        const t3 = gsap.timeline({
            scrollTrigger: {
                trigger: "#resources",
                start: "top top",
                end: "bottom bottom",
                scrub: 1
            }
        });

        t3.to(texte[0], { autoAlpha: 1, duration: 1 }, 0.2)
            .to(texte[1], { autoAlpha: 1, duration: 1 }, "+=0.6")
            .to(texte[0], { autoAlpha: 0, duration: 0.6 }, "<")
            .to(texte[2], { autoAlpha: 1, duration: 1 }, "+=0.6")
            .to(texte[1], { autoAlpha: 0, duration: 0.6 }, "<")
            .to(texte[3], { autoAlpha: 1, duration: 1 }, "+=0.6")
            .to(texte[2], { autoAlpha: 0, duration: 0.6 }, "<")
            .to(texte[3], { autoAlpha: 0, duration: 0.6 }, "+=1");

        t3.to(".container-carte-bois", { x: 0, y: 0, rotation: 0, scale: 1.25, zIndex: 20, duration: 2, ease: "power2.inOut" })
            .to(".container-carte-bois .carte-interieur", { rotationY: 180, duration: 1.2, ease: "power2.inOut" }, "<0.8")
            .to(".texte-bois", { autoAlpha: 1, duration: 0.8 }, "<0.4")
            .to(".container-carte-bois", { x: -36, y: -16, rotation: -10, scale: 1, zIndex: 1, duration: 2, ease: "power2.inOut" }, "+=1.6");

        t3.to(".container-carte-mouton", { x: 0, y: 0, rotation: 0, scale: 1.25, zIndex: 21, duration: 2, ease: "power2.inOut" })
            .to(".container-carte-mouton .carte-interieur", { rotationY: 180, duration: 1.2, ease: "power2.inOut" }, "<0.8")
            .to(".texte-mouton", { autoAlpha: 1, duration: 0.8 }, "<0.4")
            .to(".texte-bois", { autoAlpha: 0, duration: 0.6 }, "<0.8")
            .to(".container-carte-mouton", { x: -18, y: -8, rotation: -5, scale: 1, zIndex: 2, duration: 2, ease: "power2.inOut" }, "+=1.6");

        t3.to(".container-carte-ble", { x: 0, y: 0, rotation: 0, scale: 1.25, zIndex: 22, duration: 2, ease: "power2.inOut" })
            .to(".container-carte-ble .carte-interieur", { rotationY: 180, duration: 1.2, ease: "power2.inOut" }, "<0.8")
            .to(".texte-ble", { autoAlpha: 1, duration: 0.8 }, "<0.4")
            .to(".texte-mouton", { autoAlpha: 0, duration: 0.6 }, "<0.8")
            .to(".container-carte-ble", { x: 0, y: 0, rotation: 0, scale: 1, zIndex: 3, duration: 2, ease: "power2.inOut" }, "+=1.6");

        t3.to(".container-carte-roche", { x: 0, y: 0, rotation: 0, scale: 1.25, zIndex: 23, duration: 2, ease: "power2.inOut" })
            .to(".container-carte-roche .carte-interieur", { rotationY: 180, duration: 1.2, ease: "power2.inOut" }, "<0.8")
            .to(".texte-roche", { autoAlpha: 1, duration: 0.8 }, "<0.4")
            .to(".texte-ble", { autoAlpha: 0, duration: 0.6 }, "<0.8")
            .to(".container-carte-roche", { x: 18, y: 8, rotation: 5, scale: 1, zIndex: 4, duration: 2, ease: "power2.inOut" }, "+=1.6");

        t3.to(".container-carte-brique", { x: 0, y: 0, rotation: 0, scale: 1.25, zIndex: 24, duration: 2, ease: "power2.inOut" })
            .to(".container-carte-brique .carte-interieur", { rotationY: 180, duration: 1.2, ease: "power2.inOut" }, "<0.8")
            .to(".texte-brique", { autoAlpha: 1, duration: 0.8 }, "<0.4")
            .to(".texte-roche", { autoAlpha: 0, duration: 0.6 }, "<0.8")
            .to(".container-carte-brique", { x: 36, y: 16, rotation: 10, scale: 1, zIndex: 5, duration: 2, ease: "power2.inOut" }, "+=1.6");
    });
};
