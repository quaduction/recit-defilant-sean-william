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
        }
    }).mount("#navigation");
}