// responsable, Felipe
export const createTeamPanel = () => {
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