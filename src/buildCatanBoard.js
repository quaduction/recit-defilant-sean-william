export const createBoardHTML = () => `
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

export const generateBoard = (section) => {
    const board = section.querySelector("#board");
    board.innerHTML = ''; // Clear existing to allow reuse

    const stepX = 105, stepY = 90;
    const tokens = [5, 2, 6, 3, 8, 10, 9, 12, 11, 4, 8, 10, 9, 4, 5, 6, 3, 11];
    const rows = [3, 4, 5, 4, 3];

    const terrain = [
        "forest", "pasture", "fields", "hills", "mountains",
        "forest", "pasture", "fields", "hills", "mountains",
        "forest", "pasture", "fields", "hills", "mountains",
        "forest", "pasture", "fields", "desert",
    ];

    for (let i = terrain.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [terrain[i], terrain[j]] = [terrain[j], terrain[i]];
    }

    const terrainColours = {
        forest: "#728a6d", pasture: "#b5c39a", fields: "#c6b879",
        hills: "#b98d72", mountains: "#8b999c", desert: "#d4b88a"
    };

    const terrainCardImages = {
        forest: "./assets/images/cardtree.svg",
        pasture: "./assets/images/cardsheep.svg",
        fields: "./assets/images/cardwheat.svg",
        hills: "./assets/images/cardbrick.svg",
        mountains: "./assets/images/cardrock.svg"
    };

    let terrainIndex = 0, tokenIndex = 0;
    let demoTile = null; // Will hold a central, non-desert tile for building demos

    rows.forEach((count, row) => {
        for (let col = 0; col < count; col++) {
            const kind = terrain[terrainIndex];
            const tile = document.createElement("div");
            tile.className = "fcd3-object board-tile";
            
            const x = (col - (count - 1) / 2) * stepX;
            const y = (row - 2) * stepY;
            
            tile.style.setProperty("--x", `${x}px`);
            tile.style.setProperty("--y", `${y}px`);
            tile.style.setProperty("--z", "0px");

            const hexagon = document.createElement("div");
            hexagon.className = "fcd3-plane hexagon";
            hexagon.style.setProperty("--color", terrainColours[kind]);
            tile.appendChild(hexagon);

            const flight = document.createElement("div");
            flight.className = "fcd3-object tile-flight";

            if (kind !== "desert") {
                const n = tokens[tokenIndex++];
                
                const resourceCard = document.createElement("div");
                resourceCard.className = "fcd3-plane fcd3-billboard resource";
                resourceCard.style.setProperty("--z", "40px");
                resourceCard.style.setProperty("--rx", "-60deg");
                const img = document.createElement("img");
                img.src = terrainCardImages[kind];
                img.alt = `Carte ${kind}`;
                resourceCard.appendChild(img);
                tile.appendChild(resourceCard);

                const number = document.createElement("div");
                number.className = `fcd3-plane fcd3-billboard number ${[6, 8].includes(n) ? "red" : ""}`;
                number.textContent = n;
                number.style.setProperty("--z", "5px");
                tile.appendChild(number);
            }

            flight.appendChild(tile);
            board.appendChild(flight);

            // Capture a good central tile for the Chapter 4 demo
            if (kind !== "desert" && !demoTile) {
                const isCentral = (row === 2 && count === 5 && col >= 1 && col <= 3);
                if (isCentral) {
                    demoTile = { element: tile, x, y, kind };
                } else if (!demoTile) {
                    demoTile = { element: tile, x, y, kind }; // Fallback
                }
            }

            terrainIndex++;
        }
    });

    return {
        board,
        demoTile,
        flightTiles: Array.from(section.querySelectorAll(".tile-flight")),
        resourceCards: Array.from(section.querySelectorAll(".resource")),
        numberTokens: Array.from(section.querySelectorAll(".number"))
    };
};