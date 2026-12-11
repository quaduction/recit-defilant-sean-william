// Chapitre 5 : responsable, William
export const createMedia = () => `
  <div class="info-panel left">Les dés produisent des sommes allant de 2 à 12.</div>
  <div class="info-panel right">Les chiffres autour de 7 sont statistiquement plus probables.</div>
  <div class="info-panel left">Cela rend certaines tuiles plus précieuses que d'autres.</div>
  <div class="info-panel right">Le 7 est le résultat le plus fréquent, mais il active le voleur au lieu de distribuer des ressources.</div>
  
  <div class="pinned-container">
    <div class="bar-graph">
      <div class="bar" data-val="2"><span>2</span><div class="fill" data-height="16%"></div></div>
      <div class="bar" data-val="3"><span>3</span><div class="fill" data-height="33%"></div></div>
      <div class="bar" data-val="4"><span>4</span><div class="fill" data-height="50%"></div></div>
      <div class="bar" data-val="5"><span>5</span><div class="fill" data-height="66%"></div></div>
      <div class="bar" data-val="6"><span>6</span><div class="fill" data-height="83%"></div></div>
      <div class="bar" data-val="7"><span>7</span><div class="fill" data-height="100%"></div></div>
      <div class="bar" data-val="8"><span>8</span><div class="fill" data-height="83%"></div></div>
      <div class="bar" data-val="9"><span>9</span><div class="fill" data-height="66%"></div></div>
      <div class="bar" data-val="10"><span>10</span><div class="fill" data-height="50%"></div></div>
      <div class="bar" data-val="11"><span>11</span><div class="fill" data-height="33%"></div></div>
      <div class="bar" data-val="12"><span>12</span><div class="fill" data-height="16%"></div></div>
    </div>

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
  </div>
`;

export const animate = (section) => {
    const rotor1 = section.querySelector("#rotor1");
    const rotor2 = section.querySelector("#rotor2");
    const panels = Array.from(section.querySelectorAll(".info-panel"));
    const barFills = Array.from(section.querySelectorAll(".bar .fill"));

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(panels, { opacity: 1, y: 0 });
        gsap.set(".bar-graph", { opacity: 1 });
        gsap.set(barFills, {
            height: (i, target) => target.dataset.height
        });
        gsap.set(rotor1, { "--rx": 0, "--ry": 180, "--rz": 0 });
        gsap.set(rotor2, { "--rx": -90, "--ry": 0, "--rz": 0 });
        gsap.set(section.querySelector(".bar[data-val='7'] .fill"), {
            backgroundColor: "#ef4444"
        });
        gsap.set(section.querySelectorAll(".bar[data-val='6'] .fill, .bar[data-val='8'] .fill"), {
            backgroundColor: "#f59e0b"
        });
        return;
    }

    // états initiaux
    gsap.set(panels, { opacity: 0, y: 30 });
    gsap.set(barFills, { height: "0%" });
    gsap.set(".bar-graph", { opacity: 0 });

    // commencer sur des snake eyes
    gsap.set(rotor1, { "--rx": 0, "--ry": 0, "--rz": 0 });
    gsap.set(rotor2, { "--rx": 0, "--ry": 0, "--rz": 0 });

    const timeline = gsap.timeline({
        scrollTrigger: {
            trigger: '#des',
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1.2
        }
    });

    timeline
        // minimums & maximums
        .to(panels[0], { opacity: 1, y: 0, duration: 0.6 })
        // Tumble to 6 and 6 (Sum 12) - adding 720deg for a full tumble effect
        .to(rotor1, { "--rx": 90 + 720, "--ry": 0 + 720, "--rz": 0 + 720, duration: 1.2, ease: "power2.inOut" }, "<0.2")
        .to(rotor2, { "--rx": 90 + 720, "--ry": 0 + 720, "--rz": 0 + 720, duration: 1.2, ease: "power2.inOut" }, "<")
        .to(panels[0], { opacity: 0, y: -20, duration: 0.5 }, "+=0.8")

        // montrer la distribution normale
        .to(panels[1], { opacity: 1, y: 0, duration: 0.6 })
        .to(".bar-graph", { opacity: 1, duration: 0.5 }, "<")
        .to(barFills, {
            height: (i, target) => target.dataset.height,
            duration: 0.8,
            stagger: 0.03,
            ease: "power2.out"
        }, "<0.2")
        // 3 + 4 (7)
        .to(rotor1, { "--rx": 0 + 1440, "--ry": -90 + 1440, "--rz": 0 + 1440, duration: 1.2, ease: "power2.inOut" })
        .to(rotor2, { "--rx": 0 + 1440, "--ry": 90 + 1440, "--rz": 0 + 1440, duration: 1.2, ease: "power2.inOut" }, "<")
        // mettre en évidence la barre centrale (7)
        .to(".bar-graph .bar[data-val='7'] .fill", { backgroundColor: "#ef4444", duration: 0.3 }, "<0.6")
        .to(panels[1], { opacity: 0, y: -20, duration: 0.5 }, "+=0.8")

        // tuiles précieuses (6 & 8)
        .to(panels[2], { opacity: 1, y: 0, duration: 0.6 })
        // mettre en évidence les barres 6 et 8
        .to(".bar-graph .bar[data-val='6'] .fill, .bar-graph .bar[data-val='8'] .fill", { backgroundColor: "#f59e0b", duration: 0.4 })
        // 1 + 5 (6)
        .to(rotor1, { "--rx": 0 + 2160, "--ry": 0 + 2160, "--rz": 0 + 2160, duration: 1.2, ease: "power2.inOut" })
        .to(rotor2, { "--rx": -90 + 2160, "--ry": 0 + 2160, "--rz": 0 + 2160, duration: 1.2, ease: "power2.inOut" }, "<")
        .to(panels[2], { opacity: 0, y: -20, duration: 0.5 }, "+=0.8")

        // le voleur
        .to(panels[3], { opacity: 1, y: 0, duration: 0.6 })
        // 2 + 5 (7)
        .to(rotor1, { "--rx": 0 + 2880, "--ry": 180 + 2880, "--rz": 0 + 2880, duration: 1.2, ease: "power2.inOut" })
        .to(rotor2, { "--rx": -90 + 2880, "--ry": 0 + 2880, "--rz": 0 + 2880, duration: 1.2, ease: "power2.inOut" }, "<")
        // mettre la barre centrale 7 ENCORE PLUS en évidence
        .to(".bar-graph .bar[data-val='7']", { scale: 1.15, duration: 0.4, yoyo: true, repeat: 1, transformOrigin: "bottom center" }, "<0.6")
        .to(panels[3], { opacity: 0, y: -20, duration: 0.5 }, "+=0.8");
};