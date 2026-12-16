// responsable, William
export const createNavigation = (sections) => {
    Vue.createApp({
        data() {
            return {
                chapters: sections,
                activeChapterIndex: 0,
                isCollapsed: true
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
                this.isCollapsed = true;
            },
            toggleNavigation() {
                this.isCollapsed = !this.isCollapsed;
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
        beforeUnmount() {
            window.removeEventListener("scroll", this.updateActive);
        },
    }).mount("#navigation");
}