import * as ch01 from "./chapitres/ch-01.js";
import * as ch02 from "./chapitres/ch-02.js";
import * as ch03 from "./chapitres/ch-03.js";
import * as ch04 from "./chapitres/ch-04.js";
import * as ch05 from "./chapitres/ch-05.js";
import * as ch06 from "./chapitres/ch-06.js";
import * as ch07 from "./chapitres/ch-07.js";
import * as ch08 from "./chapitres/ch-08.js";
import * as ch09 from "./chapitres/ch-09.js";
import { createProgressBar } from "./components/progression.js";

gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin);

// async function init() {
//   // 1. Charger les chapitres (voir « Du JSON aux chapitres »)
//   const chapters = await loadChapters();

//   // 2. Le HTML de chaque chapitre, avec le module du même rang
//   const recit = document.querySelector("#recit");
//   recit.innerHTML = chapters
//     .map((chapter, index) => createChapter(chapter, chapterModules[index]))
//     .join("");

//   // 3. Puis, chaque chapitre anime sa propre section
//   chapters.forEach((chapter, index) => {
//     const section = document.getElementById(chapter.id);
//     chapterModules[index].animate(section, chapter);
//   });
// }

// init();

export function createTeamPanel() {
    Vue.createApp({
        data() {
            return {
                members: [
                    { nom: "William Briand", role: "chapitres 2, 4, 5" },
                    { nom: "Sean Larry Driesen", role: "chapitres 3, 7 et 8" },
                    { nom: "Luiz Felippe Avelino Sousa", role: "chapitres 1, 6 et 9" }
                ],
                isOpen: false
            };
        },
        methods: {
            toggle() {
                this.isOpen = !this.isOpen;
            },
            close() {
                this.isOpen = false;
            },
            closeOnEscape(event) {
                if (event.key === "Escape") {
                    this.close();
                }
            }
        },
        mounted() {
            window.addEventListener("keydown", this.closeOnEscape);
        }
    }).mount("#equipe");
}

createTeamPanel();

const chapterModules = [ch01, ch02, ch03, ch04, ch05, ch06, ch07, ch08, ch09];

const sections = document.querySelectorAll("section");

window.nav = createProgressBar();

sections.forEach((section, index) => {
    (chapterModules[index]?.animate ?? function () { })(section);
});

Vue.createApp({
    data() {
        return {
            chapters: sections,
            activeChapterIndex: 0,
            actif: 0
        }
    },
    methods: {
        goTo(id) {
            const reduced = window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches;
            document.getElementById(id).scrollIntoView({
                behavior: reduced ? "auto" : "smooth",
            });
        },
    },
    mounted(){
        console.log(this.chapters)
    }
}).mount("#navigation");