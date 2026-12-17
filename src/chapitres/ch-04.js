// chapter4.js
import { createBoardHTML, generateBoard } from "../buildCatanBoard.js";

export const createMedia = () => `
  <div class="info-panel left">Les routes sont placées sur les arêtes entre les tuiles.</div>
  <div class="info-panel right">Les villagex sont construits sur les coins des tuiles, à au moins deux arêtes d'intervalle.</div>
  <div class="info-panel left">Lorsqu'un chiffre est lancé, les villagex sur ses coins reçoivent une carte ressource.</div>
  <div class="info-panel right">Les villagex peuvent être améliorés en villes, qui produisent le double de ressources.</div>
  ${createBoardHTML()}
`;

export const animate = (section) => {
    const { board, demoTile, flightTiles, resourceCards, numberTokens } = generateBoard(section);
    const panels = Array.from(section.querySelectorAll(".info-panel"));

    // création des bâtiments (enfants directs de board pour meilleure transformation)
    if (demoTile) {
        const baseX = demoTile.x;
        const baseY = demoTile.y;

        // route: côté en haut à droite
        const road = document.createElement("div");
        road.className = "fcd3-object fcd3-plane building road";
        road.innerHTML = `<svg viewBox="0 0 40 12"><rect x="0" y="0" width="40" height="12" fill="#8B5A2B" rx="2" stroke="#5C3A1E" stroke-width="1"/></svg>`;
        road.style.setProperty("--x", `${baseX + 24}px`);
        road.style.setProperty("--y", `${baseY - 41}px`);
        road.style.setProperty("--rz", "30deg");

        // coin du haut: village (c'est un village en français?)
        const settlement = document.createElement("div");
        settlement.className = "fcd3-object fcd3-plane fcd3-billboard building settlement";
        settlement.innerHTML = `<svg viewBox="0 0 24 24"><path d="M12 3L2 12h3v8h6v-6h2v6h6v-8h3L12 3z" fill="#D4A373" stroke="#8B5A2B" stroke-width="1.5"/></svg>`;
        settlement.style.setProperty("--x", `${baseX}px`);
        settlement.style.setProperty("--y", `${baseY - 55}px`);

        // ville: wonky, plus grande et grise
        const city = document.createElement("div");
        city.className = "fcd3-object fcd3-plane fcd3-billboard building city";
        city.innerHTML = `<svg viewBox="0 0 24 24"><path d="M2 22V10l5-5 5 5v12H2zm7 0V12l5-5 5 5v10H9zm7 0V10l5-5v17h-5z" fill="#9CA3AF" stroke="#4B5563" stroke-width="1.5"/></svg>`;
        city.style.setProperty("--x", `${baseX}px`);
        city.style.setProperty("--y", `${baseY - 55}px`);

        board.appendChild(road);
        board.appendChild(settlement);
        board.appendChild(city);
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(flightTiles, { "--opacity": 1, "--z": "0px" });
        gsap.set(resourceCards, { "--opacity": 1 });
        gsap.set(numberTokens, { "--opacity": 1 });
        gsap.set(section.querySelector(".building.road"), { "--opacity": 1, "--z": "8px" });
        gsap.set(section.querySelector(".building.settlement"), { "--opacity": 0 });
        gsap.set(section.querySelector(".building.city"), { "--opacity": 1, "--z": "12px" });
        gsap.set(panels, { opacity: 1, y: 0 });
        return;
    }

    // 1. rotation continue du plateau
    gsap.to(board, {
        "--rz": "+=360",
        duration: 30,
        repeat: -1,
        ease: "none"
    });

    // 3. états initiaux (avec vars de Facad3)
    gsap.set(flightTiles, { '--opacity': 0, '--z': '-200px' });
    gsap.set(resourceCards, { '--opacity': 0 });
    gsap.set(numberTokens, { '--opacity': 0 });
    
    // bâtiments commençent cachés en dessous
    gsap.set(".building", { 
        "--y": "+=40px", 
        "--z": "60px", 
        "--opacity": 0 
    });
    
    gsap.set(panels, { opacity: 0, y: 30 });

    // 4. scroll timeline
    const timeline = gsap.timeline({
        scrollTrigger: {
            trigger: '#batiments',
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1.2
        }
    });

    timeline
        // Phase 1: plateau s'assemble (monter)
        .to(flightTiles, {
            "--opacity": 1,
            "--z": "0px",
            duration: 1.2,
            stagger: { each: 0.025, from: "center" }
        })
        .to([numberTokens, resourceCards], { 
            "--opacity": 1, 
            duration: 0.6 
        }, "-=0.6")

        // Phase 2: route apparaît
        .to(panels[0], { opacity: 1, y: 0, duration: 0.6 }, "+=0.3")
        .to(".building.road", { 
            "--y": "-=40px", 
            "--z": "8px", 
            "--opacity": 1, 
            duration: 0.7, 
            ease: "back.out(1.7)" 
        }, "<")
        .to(panels[0], { opacity: 0, y: -20, duration: 0.5 }, "+=1.2")

        // Phase 3: village apparaît
        .to(panels[1], { opacity: 1, y: 0, duration: 0.6 })
        .to(".building.settlement", { 
            "--y": "-=40px", 
            "--z": "12px", 
            "--opacity": 1, 
            duration: 0.7, 
            ease: "back.out(1.7)" 
        }, "<")
        .to(panels[1], { opacity: 0, y: -20, duration: 0.5 }, "+=1.2")

        // Phase 4: effet de collection de resource
        .to(panels[2], { opacity: 1, y: 0, duration: 0.6 })
        .call(() => {
            if (demoTile && demoTile.element) {
                const sourceCard = demoTile.element.querySelector('.resource');
                const numberToken = demoTile.element.querySelector('.number');
                
                if (sourceCard) {
                    // cloner la carte
                    const flyCard = sourceCard.cloneNode(true);
                    flyCard.className = "fcd3-object fcd3-plane fcd3-billboard resource fly-card";
                    flyCard.style.setProperty('--x', `${demoTile.x}px`);
                    flyCard.style.setProperty('--y', `${demoTile.y}px`);
                    flyCard.style.setProperty('--z', '40px');
                    flyCard.style.setProperty('--opacity', '1');
                    board.appendChild(flyCard);
                    
                    // animation via Facad3
                    gsap.to(flyCard, {
                        "--y": `${demoTile.y - 55}px`,
                        "--z": "12px",
                        "--opacity": 0,
                        duration: 0.9,
                        ease: "power2.inOut",
                        onComplete: () => flyCard.remove()
                    });
                    
                    // mettre en évidence le nombre de la tuile
                    if (numberToken) {
                        gsap.to(numberToken, {
                            "--opacity": 0.5,
                            duration: 0.3,
                            yoyo: true,
                            repeat: 1,
                            ease: "power1.inOut"
                        });
                    }
                }
            }
        })
        .to(panels[2], { opacity: 0, y: -20, duration: 0.5 }, "+=1.0")

        // Phase 5: "Surclassement vers la ville" (upgrade)
        .to(panels[3], { opacity: 1, y: 0, duration: 0.6 })
        .to(".building.settlement", { 
            "--opacity": 0, 
            "--y": "-=20px",
            duration: 0.4 
        })
        .to(".building.city", { 
            "--opacity": 1, 
            "--z": "12px",
            duration: 0.7, 
            ease: "back.out(1.7)" 
        }, "<0.2")
        .to(panels[3], { opacity: 0, y: -20, duration: 0.5 }, "+=1.2");
};