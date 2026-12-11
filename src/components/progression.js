// responsable, Sean
export const createProgressBar = () => {
    const app = Vue.createApp({
        data() {
            // Donnée de progrès stocké
            return {
                progress: 0
            }
        },
        methods: {
            // Actualiser le progrès (barre intérieure)
            updateProgress() {
                const max = document.documentElement.scrollHeight - window.innerHeight;
                this.progress = max > 0 ? window.scrollY / max : 0;
            },
            // Actualiser la taille de la barre
            updateWidth() {
                this.width = window.innerWidth;
            },
        },
        mounted() {
            document.addEventListener('scroll', this.updateProgress); // Actualiser le progrès avec le scroll de la page
            window.addEventListener("resize", this.updateWidth); // Actualiser la taille de la barre selon la taille de la fenêtre
            this.updateWidth();
        },
    });
    app.mount('#barre-progression');
    //console.log('bar')
}