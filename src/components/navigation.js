// responsable, William
export const createNavigation = (sections) => {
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
            updateActive() {
                const middle = window.innerHeight / 2;
                this.chapters.forEach((chapter, index) => {
                    const section = document.getElementById(chapter.id);
                    if (section.getBoundingClientRect().top <= middle) {
                        this.activeChapterIndex = index;
                    }
                });
            },
        },
        mounted() {
            window.addEventListener("scroll", this.updateActive);
            this.updateActive();
        },
    }).mount("#navigation");
}