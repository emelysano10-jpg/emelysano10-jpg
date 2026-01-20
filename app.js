// Participant Configuration
const SANTO_DOMINGO = [
    "@losjavieles0508", "@beuty_mep", "@elizabethramirezrealtor", "@zurah02", "@niovelcoralc",
    "@familiapra_00", "@ambarsolangel", "@nabila.roman", "@astridrr25", "@magdarone",
    "@rrossanb29", "@ange.genao", "@scarlet_soribel_", "@delunakenia", "@evelyn150301",
    "@joha.can1704", "@niovelcoralc", "@carolina.adon", "@iamnicolx5", "@pinkie_style_unicornio",
    "@lmph__", "@persidamateo", "@adele1616_", "@alydenia", "@lmph__",
    "@felixramon762", "@adele1616_", "@alydenia", "@ariel151980", "@guadalupevirgenmorena",
    "@ramirez181281", "@esmeralda___tb", "@la_nene_________", "@zurah02", "@awandyr30",
    "@familiapra_00", "@marcos__shanlatte", "@dylinny_367", "@nabila.roman", "@astridrr25",
    "@adrian221006", "@scarletjimenezpinales", "@iris_contreras01", "@lapao87", "@masajista_profesional13",
    "@ariel151980", "@aly1815", "@ramirez181281", "@unica15300", "@uce_ro4459",
    "@roxannadeleon", "@abrilflor1971", "@chunda3030"
];

const SAN_CRISTOBAL = [
    "@yohannaguzmanr", "@ro.ssy8835", "@violetacarmonareyes", "@ilsamordan",
    "@la_hija.de.maria", "@ricky_lara_s", "@licjhonsanchez", "@yohanny_dlcruz"
];

async function pickWinner(city, displayId) {
    const displayElement = document.getElementById(displayId);
    displayElement.innerHTML = '<span class="loading">Sorteando... 🎲</span>';
    displayElement.className = 'winner-display'; // Reset class
    
    // Determine which list to use
    let participants = [];
    if (city === 'Santo Domingo') {
        participants = SANTO_DOMINGO;
    } else if (city === 'San Cristobal') {
        participants = SAN_CRISTOBAL;
    }

    try {
        // Add a small delay for suspense
        await new Promise(r => setTimeout(r, 1000));
        
        let winnerName = "No hay participantes";
        if (participants.length > 0) {
            const randomIndex = Math.floor(Math.random() * participants.length);
            winnerName = participants[randomIndex];
        }

        displayElement.textContent = winnerName;
        displayElement.classList.add('winner-found');
        
        if (winnerName !== "No hay participantes") {
            triggerConfetti(displayElement);
        }

    } catch (error) {
        console.error('Error:', error);
        displayElement.textContent = "Error inesperado";
    }
}

function triggerConfetti(element) {
    element.style.transform = "scale(1.1)";
    setTimeout(() => {
        element.style.transform = "scale(1)";
    }, 200);
}
