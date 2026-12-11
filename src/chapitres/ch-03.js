// Chapitre 3 : responsable, Sean
export const createMedia = () => `
<div class="container-resource-text">
    <p class="texte-bois">La carte bois est produite par les tuiles forêts.</p>
    <p class="texte-mouton">La carte mouton est produite par les tuiles champs de mouton.</p>
    <p class="texte-brique">La carte brique est produite par les carrières de briques.</p>
    <p class="texte-ble">La carte ble est produite par les champs de blé.</p>
    <p class="texte-roche">La carte roche est produite par les carrières de roche.</p>
</div>
<div class="container-resource-cartes">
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
                <img class="carte-ble" src="./assets/images/cardwheat.svg" alt="Carte ble">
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
`;

const mm = gsap.matchMedia();

export const animate = (section) => {
    mm.add("(prefers-reduced-motion: no-preference)", () => {

        gsap.set(".container-carte-ble", {
            x: -225,
            y: 25
        });
        gsap.set(".container-carte-mouton", {
            x: -175,
            y: 0
        });
        gsap.set(".container-carte-roche", {
            x: -295,
            y: 55
        });
        gsap.set(".container-carte-brique", {
            x: -345,
            y: 90
        });
        gsap.set(".container-carte-bois", {
            x: -115,
            y: -10
        });
        gsap.set(".texte-bois", {
            autoAlpha: 0
        });
        gsap.set(".texte-mouton", {
            autoAlpha: 0
        });
        gsap.set(".texte-ble", {
            autoAlpha: 0
        });
        gsap.set(".texte-roche", {
            autoAlpha: 0
        });
        gsap.set(".texte-brique", {
            autoAlpha: 0
        });

        // Trigger pour pauser et jouer la timeline à cause du CSS hover sur les cartes qui entre en conflit avec GSAP
        const trigger_ble = document.querySelector('.carte-ble');
        const trigger_roche = document.querySelector('.carte-roche');
        const trigger_brique = document.querySelector('.carte-brique');
        const trigger_mouton = document.querySelector('.carte-mouton');
        const trigger_bois = document.querySelector('.carte-bois');

        const t3_ble = gsap.timeline({ paused: true });
        t3_ble.to(".carte-ble", { x: 450, y: -195, duration: 2 })
            .to(".texte-ble", { autoAlpha: 1, duration: 2 }, "<");

        trigger_ble.addEventListener("mouseenter", () => t3_ble.play());
        trigger_ble.addEventListener("mouseleave", () => t3_ble.reverse());

        const t3_mouton = gsap.timeline({ paused: true });
        t3_mouton.to(".carte-mouton", { x: 450, y: -195, duration: 2 })
            .to(".texte-mouton", { autoAlpha: 1, duration: 2 }, "<");

        trigger_mouton.addEventListener("mouseenter", () => t3_mouton.play());
        trigger_mouton.addEventListener("mouseleave", () => t3_mouton.reverse());

        const t3_roche = gsap.timeline({ paused: true });
        t3_roche.to(".carte-roche", { x: 450, y: -205, duration: 2 })
            .to(".texte-roche", { autoAlpha: 1, duration: 2 }, "<");

        trigger_roche.addEventListener("mouseenter", () => t3_roche.play());
        trigger_roche.addEventListener("mouseleave", () => t3_roche.reverse());

        const t3_brique = gsap.timeline({ paused: true });
        t3_brique.to(".carte-brique", { x: 550, y: -205, duration: 2 })
            .to(".texte-brique", { autoAlpha: 1, duration: 2 }, "<");

        trigger_brique.addEventListener("mouseenter", () => t3_brique.play());
        trigger_brique.addEventListener("mouseleave", () => t3_brique.reverse());

        const t3_bois = gsap.timeline({ paused: true });
        t3_bois.to(".carte-bois", { x: 350, y: -175, duration: 2 })
            .to(".texte-bois", { autoAlpha: 1, duration: 2 }, "<");

        trigger_bois.addEventListener("mouseenter", () => t3_bois.play());
        trigger_bois.addEventListener("mouseleave", () => t3_bois.reverse());
    })
}