// Chapitre 6 : responsable, Felipe
export const animate = (section) => {
    async function lancerDes() {
        const reponse = await fetch("https://pixeltable.net/api/roll?dice=2d6");
        const lancer = await reponse.json();
        console.log(lancer.total);
    }

    lancerDes();
}
