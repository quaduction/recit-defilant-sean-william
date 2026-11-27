// responsable, Sean
export const createProgressBar = () => {
    const app = Vue.createApp({
        data() {
            return {
                progress: 0
            }
        },
        methods: {
            updateProgress() {
                const max = document.documentElement.scrollHeight - window.innerHeight;
                this.progress = max > 0 ? window.scrollY / max : 0;
            },
            updateWidth() {
                this.width = window.innerWidth;
            },
        },
        mounted() {
            document.addEventListener('scroll', this.updateProgress)
            window.addEventListener("resize", this.updateWidth);
            this.updateWidth();
        },
    });
    app.mount('#barre-progression');
    console.log('bar')
}