// Chapitre 2 : responsable, William
import { createBoardHTML, generateBoard } from "../buildCatanBoard.js"

export const createMedia = () => `
  <div class="info-panel left">Le plateau est composé de tuiles.<br>Les tuiles sont des hexagones.</div>
  <div class="info-panel right">Chaque tuile produit une ressource.</div>
  <div class="info-panel left">Chaque tuile se voit attribuer un chiffre qui la déclenche lorsque ce nombre est lancé dans le jet des dés.</div>
  ${createBoardHTML()}
`;

export const animate = (section) => {
    const { board, flightTiles, resourceCards, numberTokens } = generateBoard(section);
    const panels = Array.from(section.querySelectorAll(".info-panel"));

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(board, { "--rz": "0deg" });
        gsap.set(flightTiles, {
            "--x": "0px",
            "--y": "0px",
            "--z": "0px",
            "--rz": "0deg",
            "--opacity": 1
        });
        gsap.set(resourceCards, { "--opacity": 1 });
        gsap.set(numberTokens, { "--opacity": 1 });
        gsap.set(panels, { opacity: 1, y: 0 });
        return;
    }

    // État initial de l'animation fly-in
    flightTiles.forEach((tile) => {
        const scatterX = gsap.utils.random(-260, 260);
        const scatterY = gsap.utils.random(-300, 300);
        const scatterZ = gsap.utils.random(-300, 240);
        const scatterRotation = gsap.utils.random(-55, 55);

        gsap.set(tile, {
            "--x": `${scatterX}px`,
            "--y": `${scatterY}px`,
            "--z": `${scatterZ}px`,
            "--rz": `${scatterRotation}deg`,
            "--opacity": 0
        });
    });

    gsap.set(resourceCards, { "--opacity": 1 });
    gsap.set(numberTokens, { "--opacity": 0 });
    gsap.set(panels, { opacity: 0, y: 30 });

    // timeline
    const timeline = gsap.timeline({
        scrollTrigger: {
            trigger: "#plateau",
            start: "top top",
            end: "bottom bottom",
            scrub: 1.2
        }
    });

    timeline
        // tuiles fly-in
        .to(flightTiles, {
            "--x": "0px",
            "--y": "0px",
            "--z": "0px",
            "--rz": "0deg",
            "--opacity": 1,
            duration: 1.5,
            ease: "power2.out",
            stagger: { each: 0.035, from: "random" }
        })
        // panneau 1: hexagones (apparaît pendant le fly-in)
        .to(panels[0], {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power2.out"
        }, "-=1.0")
        .to(panels[0], {
            opacity: 0,
            y: -20,
            duration: 0.5,
            ease: "power2.in"
        }, "+=0.8")

        // rotation par scroll
        .to(board, {
            "--rz": "360deg",
            duration: 2.2,
            ease: "none"
        }, "+=0.15")
        
        // panneau 2: ressources (apparaît pendant la rotation)
        .to(panels[1], {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power2.out"
        }, "-=1.5")
        .to(panels[1], {
            opacity: 0,
            y: -20,
            duration: 0.5,
            ease: "power2.in"
        }, "+=0.8")

        // jetons de numéro
        .to(numberTokens, {
            "--opacity": 1,
            duration: 0.45,
            ease: "power2.out",
            stagger: 0.03
        }, "+=0.1")
        // fade out resource pendant l'apparition des jetons
        .to(resourceCards, {
            "--opacity": 0,
            duration: 0.45,
            ease: "power2.out",
            stagger: 0.03
        }, "<")
        
        // panneau 3: chiffres (apparaît avec les jetons)
        .to(panels[2], {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power2.out"
        }, "-=0.2")
        .to(panels[2], {
            opacity: 0,
            y: -20,
            duration: 0.5,
            ease: "power2.in"
        }, "+=1.2");
};