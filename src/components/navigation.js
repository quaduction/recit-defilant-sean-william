// responsable, William
export const createNavigation = (sections) => {
    Vue.createApp({
        data() {
            const isCompact = window.matchMedia(
                "(max-width: 760px), (max-height: 560px)"
            ).matches;
            return {
                chapters: sections,
                activeChapterIndex: 0,
                isCompact,
                isCollapsed: isCompact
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
            updateLayout() {
                const isCompact = window.matchMedia(
                    "(max-width: 760px), (max-height: 560px)"
                ).matches;
                if (isCompact !== this.isCompact) {
                    this.isCompact = isCompact;
                    this.isCollapsed = isCompact;
                }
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
            window.addEventListener("resize", this.updateLayout);
            this.updateActive();
        },
        beforeUnmount() {
            window.removeEventListener("scroll", this.updateActive);
            window.removeEventListener("resize", this.updateLayout);
        },
    }).mount("#navigation");
}