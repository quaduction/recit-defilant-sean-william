import * as ch01 from "./chapitres/ch-01.js";
import * as ch02 from "./chapitres/ch-02.js";
import * as ch03 from "./chapitres/ch-03.js";
import * as ch04 from "./chapitres/ch-04.js";
import * as ch05 from "./chapitres/ch-05.js";
import * as ch06 from "./chapitres/ch-06.js";
import * as ch07 from "./chapitres/ch-07.js";
import * as ch08 from "./chapitres/ch-08.js";
import * as ch09 from "./chapitres/ch-09.js";

import { createNavigation } from "./components/navigation.js";
import { createProgressBar } from "./components/progression.js";
import { createTeamPanel } from "./components/teamPanel.js";

gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin);

const loadChapters = () => {
    const chapters = [];

    for (let i = 1; i <= 9; i++) {
        chapters.push(
            fetch(`./data/chapitres/ch-${i.toString().padStart(2, "0")}.json`)
                .then(res => res.json())
        );
    }

    return Promise.all(chapters);
};

const createChapter = (ch, mod) => `<section id="${ch.id}">${mod.createMedia()}</section>`;

const init = async () => {
    // 1. Charger les chapitres (voir « Du JSON aux chapitres »)
    const chapters = await loadChapters();

    // 2. Le HTML de chaque chapitre, avec le module du même rang
    const recit = document.querySelector("#recit");
    recit.innerHTML = chapters
        .map((chapter, index) => createChapter(chapter, chapterModules[index]))
        .join("");

    // 3. Puis, chaque chapitre anime sa propre section
    chapters.forEach((chapter, index) => {
        const section = document.getElementById(chapter.id);
        (chapterModules[index]?.animate ?? function () { })(section, chapter);
    });

    const sections = Array.from(recit.querySelectorAll(":scope > section"));
    window.nav = createProgressBar();
    createTeamPanel();
    createNavigation(sections);
};

const chapterModules = [ch01, ch02, ch03, ch04, ch05, ch06, ch07, ch08, ch09];

init();