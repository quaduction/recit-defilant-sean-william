// Chapitre 5 : responsable, William
export const createMedia = () => `
  <div class="pinned-container">
    <div class="dice-container">
      <div class="die-wrapper">
        <div id="die1-viewport" class="fcd3-viewport" style="--cam-rx:-10deg; --cam-ry:20deg;">
          <div class="fcd3-camera">
            <div class="fcd3-scene">
              <div class="fcd3-object" id="rotor1">
                <div class="fcd3-plane die-face fcd3-double-sided" style="--z:50px;">1</div>
                <div class="fcd3-plane die-face fcd3-double-sided" style="--z:-50px; --ry:180deg;">2</div>
                <div class="fcd3-plane die-face fcd3-double-sided" style="--x:50px; --ry:90deg;">3</div>
                <div class="fcd3-plane die-face fcd3-double-sided" style="--x:-50px; --ry:-90deg;">4</div>
                <div class="fcd3-plane die-face fcd3-double-sided" style="--y:-50px; --rx:90deg;">5</div>
                <div class="fcd3-plane die-face fcd3-double-sided" style="--y:50px; --rx:-90deg;">6</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="die-wrapper">
        <div id="die2-viewport" class="fcd3-viewport" style="--cam-rx:-10deg; --cam-ry:20deg;">
          <div class="fcd3-camera">
            <div class="fcd3-scene">
              <div class="fcd3-object" id="rotor2">
                <div class="fcd3-plane die-face fcd3-double-sided" style="--z:50px;">1</div>
                <div class="fcd3-plane die-face fcd3-double-sided" style="--z:-50px; --ry:180deg;">2</div>
                <div class="fcd3-plane die-face fcd3-double-sided" style="--x:50px; --ry:90deg;">3</div>
                <div class="fcd3-plane die-face fcd3-double-sided" style="--x:-50px; --ry:-90deg;">4</div>
                <div class="fcd3-plane die-face fcd3-double-sided" style="--y:-50px; --rx:90deg;">5</div>
                <div class="fcd3-plane die-face fcd3-double-sided" style="--y:50px; --rx:-90deg;">6</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="bar-graph"></div>
  </div>
`;

export const animate = (section) => {

    const TOTAL_ROLLS = 100;
    const rolls = [];

    const distribution = {
        2: 3,
        3: 6,
        4: 8,
        5: 11,
        6: 14,
        7: 17,
        8: 14,
        9: 11,
        10: 8,
        11: 5,
        12: 3
    };

    // Générer des jets dans la forme de la distribution
    for (let sum = 2; sum <= 12; sum++) {
        for (let i = 0; i < distribution[sum]; i++) {
            // Combinaisons qui atteignent la somme
            const combinations = [];
            for (let d1 = 1; d1 <= 6; d1++) {
                const d2 = sum - d1;
                if (d2 >= 1 && d2 <= 6) {
                    combinations.push([d1, d2]);
                }
            }
            const combo = combinations[Math.floor(Math.random() * combinations.length)];
            rolls.push({ d1: combo[0], d2: combo[1], sum: sum });
        }
    }

    // Mélanger l'ordre des jets
    for (let i = rolls.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [rolls[i], rolls[j]] = [rolls[j], rolls[i]];
    }

    const faceRotations = {
        1: { rx: 0, ry: 0, rz: 0 },
        2: { rx: 0, ry: 180, rz: 0 },
        3: { rx: 0, ry: -90, rz: 0 },
        4: { rx: 0, ry: 90, rz: 0 },
        5: { rx: -90, ry: 0, rz: 0 },
        6: { rx: 90, ry: 0, rz: 0 }
    };

    // État
    let currentRollIndex = 0;
    let completedRolls = 0;
    let isAnimating = false;

    // Fonction d'animation des dés
    function rollDice(d1, d2, callback) {
        if (isAnimating) return;
        isAnimating = true;

        const rotor1 = document.getElementById("rotor1");
        const rotor2 = document.getElementById("rotor2");

        const tumble = () => (Math.random() > 0.5 ? 1 : -1) * (1 + Math.floor(Math.random() * 3)) * 360;

        const roll = (rotor, target) => gsap.to(rotor, {
            duration: 1.2,
            "--rx": tumble() + target.rx,
            "--ry": tumble() + target.ry,
            "--rz": tumble() + target.rz,
            ease: "power2.out",
            onComplete: () => {
                // Normaliser la rotation en snap
                gsap.to(rotor, {
                    duration: 0.01,
                    "--rx": target.rx,
                    "--ry": target.ry,
                    "--rz": target.rz
                });
            }
        });

        roll(rotor1, faceRotations[d1])
        roll(rotor2, faceRotations[d2])

        setTimeout(() => {
            isAnimating = false;
            if (callback) callback();
        }, 1200);
    }

    // Enlever le dernier jet du graphique
    function removeLastRoll() {
        if (completedRolls <= 0) return;

        // TODO pour le graphique à barre plus tard
    }


    function executeRoll(index) {
        if (index >= rolls.length || index < completedRolls) return;

        const roll = rolls[index];

        rollDice(roll.d1, roll.d2, () => {
            completedRolls = index + 1;
        });
    }

    // TODO timing de l'animation
    // Scroll trigger
    ScrollTrigger.create({
        trigger: "#des",
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
            if (isAnimating) return;

            const progress = self.progress;
            const targetRoll = Math.floor(progress * rolls.length);

            // Avançant
            if (targetRoll > completedRolls && targetRoll <= rolls.length) {
                executeRoll(completedRolls);
            }
            // Reculant
            else if (targetRoll < completedRolls) {
                removeLastRoll();
            }
        }
    });
}