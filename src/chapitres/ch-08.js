// Chapitre 8 : responsable, Sean
export const createMedia = (chapitre) => `
<div class="pinned-container">
    <div class="echanges-contenu">
        <h2 class="titre-echanges">${chapitre.titre}</h2>
        <div class="container-texte-anim">
            <p class="texte-anim">${chapitre.texte[0]}</p>
            <p class="texte-anim">${chapitre.texte[1]}</p>
            <p class="texte-anim">${chapitre.texte[2]}</p>
            <p class="texte-anim">${chapitre.texte[3]}</p>
        </div>
        <div class="scene-echange">
            <div class="container-phase">
                <p class="phase-echange">${chapitre.phases[0]}</p>
                <p class="phase-echange">${chapitre.phases[1]}</p>
                <p class="phase-echange">${chapitre.phases[2]}</p>
                <p class="phase-echange">${chapitre.phases[3]}</p>
                <p class="phase-echange">${chapitre.phases[4]}</p>
            </div>
            <div class="echange-acteurs">
                <div class="joueur joueur-gauche">
                    <span class="port-joueur port-3">Port 3:1</span>
                    <span class="port-joueur port-2">Port laine 2:1</span>
                    <img src="./assets/images/person.svg" alt="Joueur de gauche" class="personne">
                </div>
                <div class="banque">
                    <img src="./assets/images/bank.svg" alt="Banque" class="bank">
                </div>
                <div class="joueur joueur-droite">
                    <img src="./assets/images/person.svg" alt="Joueur de droite" class="personne">
                </div>
            </div>
            <div class="piste-cartes">
                <img class="carte-volante depart-gauche" src="./assets/images/cardbrick.svg" alt="Carte brique">
                <img class="carte-volante depart-droite" src="./assets/images/cardsheep.svg" alt="Carte laine">

                <img class="carte-volante depart-gauche" src="./assets/images/cardwheat.svg" alt="Carte blé">
                <img class="carte-volante depart-gauche" src="./assets/images/cardwheat.svg" alt="Carte blé">
                <img class="carte-volante depart-droite" src="./assets/images/cardrock.svg" alt="Carte minerai">

                <img class="carte-volante depart-gauche" src="./assets/images/cardbrick.svg" alt="Carte brique">
                <img class="carte-volante depart-gauche" src="./assets/images/cardbrick.svg" alt="Carte brique">
                <img class="carte-volante depart-gauche" src="./assets/images/cardbrick.svg" alt="Carte brique">
                <img class="carte-volante depart-gauche" src="./assets/images/cardbrick.svg" alt="Carte brique">
                <img class="carte-volante depart-banque" src="./assets/images/cardsheep.svg" alt="Carte laine">

                <img class="carte-volante depart-gauche" src="./assets/images/cardwheat.svg" alt="Carte blé">
                <img class="carte-volante depart-gauche" src="./assets/images/cardwheat.svg" alt="Carte blé">
                <img class="carte-volante depart-gauche" src="./assets/images/cardwheat.svg" alt="Carte blé">
                <img class="carte-volante depart-banque" src="./assets/images/cardrock.svg" alt="Carte minerai">

                <img class="carte-volante depart-gauche" src="./assets/images/cardsheep.svg" alt="Carte laine">
                <img class="carte-volante depart-gauche" src="./assets/images/cardsheep.svg" alt="Carte laine">
                <img class="carte-volante depart-banque" src="./assets/images/cardtree.svg" alt="Carte bois">
            </div>
        </div>
    </div>
</div>
`;

const mm = gsap.matchMedia();

export const animate = (section) => {

    mm.add("(prefers-reduced-motion: no-preference)", () => {

        const banque = section.querySelector(".banque");
        const phases = section.querySelectorAll(".phase-echange");
        const texte = section.querySelectorAll(".texte-anim");
        const port3 = section.querySelector(".port-3");
        const port2 = section.querySelector(".port-2");
        const cartes = section.querySelectorAll(".carte-volante");

        gsap.set(phases, { autoAlpha: 0 });
        gsap.set(texte, { autoAlpha: 0 });
        gsap.set([port3, port2], { autoAlpha: 0, scale: 0.6 });
        gsap.set(cartes, { xPercent: -50, yPercent: -50, autoAlpha: 0 });

        const t8 = gsap.timeline({
            scrollTrigger: {
                trigger: "#echanges",
                start: "top top",
                end: "bottom bottom",
                scrub: 1
            }
        });

        t8.to(texte[0], { autoAlpha: 1, duration: 1 }, 0.2)
            .to(texte[1], { autoAlpha: 1, duration: 1 }, "+=0.6")
            .to(texte[0], { autoAlpha: 0, duration: 0.6 }, "<")
            .to(texte[2], { autoAlpha: 1, duration: 1 }, "+=0.6")
            .to(texte[1], { autoAlpha: 0, duration: 0.6 }, "<")
            .to(texte[3], { autoAlpha: 1, duration: 1 }, "+=0.6")
            .to(texte[2], { autoAlpha: 0, duration: 0.6 }, "<")
            .to(texte[3], { autoAlpha: 0, duration: 0.6 }, "+=1");

        // Échange entre joueurs, 1 brique contre 1 laine
        t8.to(phases[0], { autoAlpha: 1, duration: 0.6 }, "+=0.8");
        t8.to(cartes[0], {
            keyframes: [
                { autoAlpha: 1, duration: 0.1 },
                { left: "50%", top: "25%", rotation: -14, duration: 0.9, ease: "power1.inOut" },
                { left: "68%", top: "55%", rotation: 0, duration: 0.9, ease: "power1.inOut" }
            ]
        }, "+=0.8");
        t8.to(cartes[1], {
            keyframes: [
                { autoAlpha: 1, duration: 0.1 },
                { left: "50%", top: "25%", rotation: 14, duration: 0.9, ease: "power1.inOut" },
                { left: "32%", top: "55%", rotation: 0, duration: 0.9, ease: "power1.inOut" }
            ]
        }, "<0.7");
        t8.to([cartes[0], cartes[1]], { autoAlpha: 0, y: "+=40", duration: 0.6, stagger: 0.1 }, "+=1.8");

        // Échange entre joueurs, 2 blés contre 1 minerai
        t8.to(phases[1], { autoAlpha: 1, duration: 0.6 }, "+=0.4")
            .to(phases[0], { autoAlpha: 0, duration: 0.6 }, "<");
        t8.to(cartes[2], {
            keyframes: [
                { autoAlpha: 1, duration: 0.1 },
                { left: "50%", top: "25%", rotation: -14, duration: 0.9, ease: "power1.inOut" },
                { left: "68%", top: "55%", rotation: 0, duration: 0.9, ease: "power1.inOut" }
            ]
        }, "+=0.8");
        t8.to(cartes[3], {
            keyframes: [
                { autoAlpha: 1, duration: 0.1 },
                { left: "50%", top: "25%", rotation: 14, duration: 0.9, ease: "power1.inOut" },
                { left: "68%", top: "55%", rotation: 0, duration: 0.9, ease: "power1.inOut" }
            ]
        }, "<0.7");
        t8.to(cartes[4], {
            keyframes: [
                { autoAlpha: 1, duration: 0.1 },
                { left: "50%", top: "25%", rotation: 14, duration: 0.9, ease: "power1.inOut" },
                { left: "32%", top: "55%", rotation: 0, duration: 0.9, ease: "power1.inOut" }
            ]
        }, "<0.7");
        t8.to([cartes[2], cartes[3], cartes[4]], { autoAlpha: 0, y: "+=40", duration: 0.6, stagger: 0.1 }, "+=1.8");

        // Banque 4:1, 4 briques contre 1 laine
        t8.to(phases[2], { autoAlpha: 1, duration: 0.6 }, "+=0.4")
            .to(phases[1], { autoAlpha: 0, duration: 0.6 }, "<")
            .to(banque, { scale: 1.15, duration: 0.6, yoyo: true, repeat: 1, ease: "power1.inOut" }, "+=0.4");
        t8.to(cartes[5], {
            keyframes: [
                { autoAlpha: 1, duration: 0.1 },
                { left: "41%", top: "25%", rotation: -14, duration: 0.9, ease: "power1.inOut" },
                { left: "50%", top: "55%", rotation: 0, duration: 0.9, ease: "power1.inOut" }
            ]
        }, "+=0.8");
        t8.to(cartes[6], {
            keyframes: [
                { autoAlpha: 1, duration: 0.1 },
                { left: "41%", top: "25%", rotation: 14, duration: 0.9, ease: "power1.inOut" },
                { left: "50%", top: "55%", rotation: 0, duration: 0.9, ease: "power1.inOut" }
            ]
        }, "<0.7");
        t8.to(cartes[7], {
            keyframes: [
                { autoAlpha: 1, duration: 0.1 },
                { left: "41%", top: "25%", rotation: -14, duration: 0.9, ease: "power1.inOut" },
                { left: "50%", top: "55%", rotation: 0, duration: 0.9, ease: "power1.inOut" }
            ]
        }, "<0.7");
        t8.to(cartes[8], {
            keyframes: [
                { autoAlpha: 1, duration: 0.1 },
                { left: "41%", top: "25%", rotation: 14, duration: 0.9, ease: "power1.inOut" },
                { left: "50%", top: "55%", rotation: 0, duration: 0.9, ease: "power1.inOut" }
            ]
        }, "<0.7");
        t8.to(cartes[9], {
            keyframes: [
                { autoAlpha: 1, duration: 0.1 },
                { left: "41%", top: "25%", rotation: -14, duration: 0.9, ease: "power1.inOut" },
                { left: "32%", top: "55%", rotation: 0, duration: 0.9, ease: "power1.inOut" }
            ]
        }, "+=2.2");
        t8.to([cartes[5], cartes[6], cartes[7], cartes[8], cartes[9]], { autoAlpha: 0, y: "+=40", duration: 0.6, stagger: 0.1 }, "+=1.8");

        // Port 3:1, 3 blés contre 1 minerai
        t8.to(phases[3], { autoAlpha: 1, duration: 0.6 }, "+=0.4")
            .to(phases[2], { autoAlpha: 0, duration: 0.6 }, "<")
            .to(port3, { autoAlpha: 1, scale: 1, duration: 0.8, ease: "back.out(1.7)" }, "+=0.4")
            .to(banque, { scale: 1.15, duration: 0.6, yoyo: true, repeat: 1, ease: "power1.inOut" }, "+=0.4");
        t8.to(cartes[10], {
            keyframes: [
                { autoAlpha: 1, duration: 0.1 },
                { left: "41%", top: "25%", rotation: -14, duration: 0.9, ease: "power1.inOut" },
                { left: "50%", top: "55%", rotation: 0, duration: 0.9, ease: "power1.inOut" }
            ]
        }, "+=0.8");
        t8.to(cartes[11], {
            keyframes: [
                { autoAlpha: 1, duration: 0.1 },
                { left: "41%", top: "25%", rotation: 14, duration: 0.9, ease: "power1.inOut" },
                { left: "50%", top: "55%", rotation: 0, duration: 0.9, ease: "power1.inOut" }
            ]
        }, "<0.7");
        t8.to(cartes[12], {
            keyframes: [
                { autoAlpha: 1, duration: 0.1 },
                { left: "41%", top: "25%", rotation: -14, duration: 0.9, ease: "power1.inOut" },
                { left: "50%", top: "55%", rotation: 0, duration: 0.9, ease: "power1.inOut" }
            ]
        }, "<0.7");
        t8.to(cartes[13], {
            keyframes: [
                { autoAlpha: 1, duration: 0.1 },
                { left: "41%", top: "25%", rotation: 14, duration: 0.9, ease: "power1.inOut" },
                { left: "32%", top: "55%", rotation: 0, duration: 0.9, ease: "power1.inOut" }
            ]
        }, "+=2.2");
        t8.to([cartes[10], cartes[11], cartes[12], cartes[13]], { autoAlpha: 0, y: "+=40", duration: 0.6, stagger: 0.1 }, "+=1.8");

        // Port laine 2:1, 2 laines contre 1 bois
        t8.to(phases[4], { autoAlpha: 1, duration: 0.6 }, "+=0.4")
            .to(phases[3], { autoAlpha: 0, duration: 0.6 }, "<")
            .to(port3, { autoAlpha: 0, scale: 0.6, duration: 0.4 }, "+=0.4")
            .to(port2, { autoAlpha: 1, scale: 1, duration: 0.8, ease: "back.out(1.7)" }, "<")
            .to(banque, { scale: 1.15, duration: 0.6, yoyo: true, repeat: 1, ease: "power1.inOut" }, "+=0.4");
        t8.to(cartes[14], {
            keyframes: [
                { autoAlpha: 1, duration: 0.1 },
                { left: "41%", top: "25%", rotation: -14, duration: 0.9, ease: "power1.inOut" },
                { left: "50%", top: "55%", rotation: 0, duration: 0.9, ease: "power1.inOut" }
            ]
        }, "+=0.8");
        t8.to(cartes[15], {
            keyframes: [
                { autoAlpha: 1, duration: 0.1 },
                { left: "41%", top: "25%", rotation: 14, duration: 0.9, ease: "power1.inOut" },
                { left: "50%", top: "55%", rotation: 0, duration: 0.9, ease: "power1.inOut" }
            ]
        }, "<0.7");
        t8.to(cartes[16], {
            keyframes: [
                { autoAlpha: 1, duration: 0.1 },
                { left: "41%", top: "25%", rotation: -14, duration: 0.9, ease: "power1.inOut" },
                { left: "32%", top: "55%", rotation: 0, duration: 0.9, ease: "power1.inOut" }
            ]
        }, "+=2.2");
        t8.to([cartes[14], cartes[15], cartes[16]], { autoAlpha: 0, y: "+=40", duration: 0.6, stagger: 0.1 }, "+=1.8");
    });
};
