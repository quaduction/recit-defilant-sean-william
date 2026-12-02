// Chapitre 2 : responsable, William
export const createMedia = () => `
  <div class="pinned-container">
    <div id="board-viewport" class="fcd3-viewport" style="--cam-rx:45deg;">
      <div class="fcd3-camera">
        <div class="fcd3-scene">
          <div class="fcd3-object fcd3-anchor" id="board"></div>
        </div>
      </div>
    </div>
  </div>
`;

export const animate = (section) => {
    // générer le plateau
    const board = section.querySelector("#board");

    const stepX = 105, stepY = 90;

    const tokens = [5, 2, 6, 3, 8, 10, 9, 12, 11, 4, 8, 10, 9, 4, 5, 6, 3, 11];
    const rows = [3, 4, 5, 4, 3];

    const terrain = [
        "forest", "pasture", "fields", "hills", "mountains",
        "forest", "pasture", "fields", "hills", "mountains",
        "forest", "pasture", "fields", "hills", "mountains",
        "forest", "pasture", "fields", "desert",
    ];
    // shuffle
    for (let i = terrain.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [terrain[i], terrain[j]] = [terrain[j], terrain[i]];
    }

    const terrainColours = {
        forest: "#728a6d",
        pasture: "#b5c39a",
        fields: "#c6b879",
        hills: "#b98d72",
        mountains: "#8b999c",
        desert: "#d4b88a"
    };

    // Mapping des tuiles vers les images de cartes de ressources
    const terrainCardImages = {
        forest: "./assets/images/cardtree.svg",
        pasture: "./assets/images/cardsheep.svg",
        fields: "./assets/images/cardwheat.svg",
        hills: "./assets/images/cardbrick.svg",
        mountains: "./assets/images/cardrock.svg"
    };

    let terrainIndex = 0, tokenIndex = 0;
    rows.forEach((count, row) => {
        for (let col = 0; col < count; col++) {
            const kind = terrain[terrainIndex];

            const tile = document.createElement("div");
            tile.className = "fcd3-object board-tile";

            // position de grille d'hexagones
            tile.style.setProperty("--x", `${(col - (count - 1) / 2) * stepX}px`);
            tile.style.setProperty("--y", `${(row - 2) * stepY}px`);
            tile.style.setProperty("--z", "0px");

            const hexagon = document.createElement("div");
            hexagon.className = "fcd3-plane hexagon";
            hexagon.style.setProperty("--color", terrainColours[kind]);

            tile.appendChild(hexagon);

            // wrapper pour l'animation de fly-in
            const flight = document.createElement("div");
            flight.className = "fcd3-object tile-flight";

            if (kind !== "desert") {
                const n = tokens[tokenIndex++];

                // Carte de ressource : taguée comme billboard et rotée pour tenir verticalement
                const resourceCard = document.createElement("div");
                resourceCard.className = "fcd3-plane fcd3-billboard resource";
                resourceCard.style.setProperty("--z", "40px");
                resourceCard.style.setProperty("--rx", "-60deg"); // Rotation pour tenir verticalement

                const img = document.createElement("img");
                img.src = terrainCardImages[kind];
                img.alt = `Carte ${kind}`;

                resourceCard.appendChild(img);
                tile.appendChild(resourceCard);

                // Jeton de numéro
                const number = document.createElement("div");
                number.className = `fcd3-plane fcd3-billboard number ${[6, 8].includes(n) ? "red" : ""}`;
                number.textContent = n;
                number.style.setProperty("--z", "5px");
                tile.appendChild(number);
            }

            flight.appendChild(tile);
            board.appendChild(flight);

            terrainIndex++;
        }
    });

    const flightTiles = Array.from(section.querySelectorAll(".tile-flight"));
    const resourceCards = Array.from(section.querySelectorAll(".resource"));
    const numberTokens = Array.from(section.querySelectorAll(".number"));

    // État initial de l'animation fly-in
    flightTiles.forEach((tile) => {
        const scatterX = gsap.utils.random(-260, 260);
        const scatterY = gsap.utils.random(-300, 300);
        const scatterZ = gsap.utils.random(-300, 240);
        const scatterRotation = gsap.utils.random(-55, 55);

        gsap.set(tile, {
            '--x': `${scatterX}px`,
            '--y': `${scatterY}px`,
            '--z': `${scatterZ}px`,
            '--rz': `${scatterRotation}deg`,
            '--opacity': 0
        });
    });

    gsap.set(resourceCards, { '--opacity': 1 });
    gsap.set(numberTokens, { '--opacity': 0 });

    // timeline
    const timeline = gsap.timeline({
        scrollTrigger: {
            trigger: '#plateau',
            start: 'top top',
            end: 'bottom bottom',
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
        // rotation par scroll
        .to(board, {
            "--rz": "360deg",
            duration: 2.2,
            ease: "none"
        }, "+=0.15")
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
        }, "<");
};