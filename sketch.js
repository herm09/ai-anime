const URL = "https://teachablemachine.withgoogle.com/models/37LVpXVg6/";

const animeInfos = {
    "one piece": {
        title: "One piece", 
        content: "One Piece raconte les aventures d'une bande de pirates, menée par leur capitaine Monkey D. Luffy (qui a pour ambition de devenir le roi des pirates) et lancée à la recherche du trésor, nommé One Piece, du légendaire roi des pirates Gol D. Roger, mort sans avoir révélé l'emplacement de son butin. Leurs aventures sont décomposées en sagas, elles-mêmes divisées en arcs.",
        type: "Shonen",
        audio: {
            opening1: "audio/one_pieceOP1.mp3",
            opening6: "audio/one_pieceOP6.mp3",
            opening11: "audio/one_pieceOP11.mp3"
        }
    },
    "hunterxhunter": {
        title: "Hunter x Hunter", 
        content: "Gon Freecss a presque douze ans, et rêve de devenir Hunter (chasseur en Anglais & Hantā en Japonais). Les Hunters sont des aventuriers d'élite qui peuvent être chasseurs de prime, chefs-cuisinier, archéologues, zoologues, justiciers ou consultants dans divers domaines. Son père, Jin Freecss, qu'il ne connaît pas directement, est l'un des plus grands Hunters de son temps. C'est aussi pour le retrouver que Gon veut devenir Hunter.",
        type: "Shonen",
        audio: "audio/hunterxhunterOP1.mp3"
    },
    "my hero academia": {
        title: "My Hero Academia", 
        content: "Le monde a évolué en même temps que les hommes : désormais une grande partie de la population possède des capacités hors du commun, nommées «Alters ». Ils peuvent être de toutes sortes et se manifestent vers l'âge de quatre ans. Bien qu'on ne se l'explique pas, plus de 80% de l'humanité possède de telles capacités, et désormais les Alters sont devenus la norme, et ceux n'en possédant pas sont laissés de côté. Les super-héros, mais également les super-vilains font désormais partie du quotidien de chacun.",
        type: "Shonen",
        audio: {
            opening1: "audio/mhaOP1.mp3",
            opening2: "audio/mhaOP2.mp3",
            opening4: "audio/mhaOP4.mp3"
        }
    },
    "dandadan": {
        title: "Dandadan",
        content: "Momo Ayase et Ken Takakura sont tous deux lycéens. Tandis que la première croit aux fantômes, le second est fasciné par les extraterrestres. Évidemment, chacun se moque des croyances de l’autre. Incapables de se convaincre, ils se lancent un défi pour savoir lequel des deux a raison. Momo se retrouve dans un hôpital où des créatures de l’espace sont censées se trouver et Ken dans un tunnel hanté. C’est le début d’une romance survoltée où l’occulte, le paranormal et le surnaturel se bousculent dans un chaos haletant !",
        type: "Shonen",
        audio: "audio/dandadanOP.mp3"
    },
    "food wars": {
        title: "Food Wars",
        content: "Sôma a grandi dans les cuisines du restaurant familial et se prépare depuis toujours à prendre la succession. Mais son quotidien est bouleversé quand son père accepte un poste dans un palace new-yorkais. Le jeune garçon est alors envoyé dans une prestigieuse école culinaire. Bien décidé à ne pas décevoir sa famille, Sôma devra rivaliser de génie pour s'imposer parmi les meilleurs espoirs.",
        type: "Shonen",
        audio: {
            opening1: "audio/food_warsOP1.mp3",
            opening2: "audio/food_warsOP2.mp3",
            opening3: "audio/food_warsOP3.mp3"
        }
    },
    "moi": {
        title: "Moi",
        content: "Hello",
        type: "Geek",
        audio: {
            NyanCat: "audio/nyanCat.mp3"
        }
    }
};

let model, webcam, labelContainer, maxPredictions;
let lastPrediction = "";

function getRandomOpening(audio) {
    if (typeof audio === "object") {
        const openings = Object.entries(audio);
        const randomIndex = Math.floor(Math.random() * openings.length);
        const [openingName, openingPath] = openings[randomIndex];
        return { name: openingName, path: openingPath };
    }
    return { name: "Opening", path: audio };
}

async function init() {
    const modelURL = URL + "model.json";
    const metadataURL = URL + "metadata.json";

    model = await tmImage.load(modelURL, metadataURL);
    maxPredictions = model.getTotalClasses();

    const flip = false;
    webcam = new tmImage.Webcam(400, 400, flip);
    await webcam.setup();
    await webcam.play();
    window.requestAnimationFrame(loop);

    document.getElementById("webcam-container").appendChild(webcam.canvas);
    currentState = null;
}

async function loop() {
    webcam.update();
    await predict();
    window.requestAnimationFrame(loop);
}

async function predict() {
    const predictions = await model.predict(webcam.canvas);

    let maxIndex = 0;
    let maxProb = 0;

    for (let i = 0; i < maxPredictions; i++) {
        if (predictions[i].probability > maxProb) {
            maxProb = predictions[i].probability;
            maxIndex = i;
        }
    }

    let predictedAnime = predictions[maxIndex].className.trim().toLowerCase();

    if (predictedAnime !== lastPrediction && maxProb > 0.5) {
        console.log("Predicted Anime:", predictedAnime);
        console.log("Max Probability:", maxProb);

        document.getElementById("label").textContent = predictedAnime;

        if (animeInfos[predictedAnime]) {
            let info = animeInfos[predictedAnime];
            const randomOpening = getRandomOpening(info.audio);

            document.getElementById("anime-info").innerHTML = `
                <p class="anime-summary"><strong>Résumé :</strong> ${info.content}</p>
                <p class="anime-type"><strong>Type :</strong> ${info.type}</p>
                <p class="anime-opening">Opening : ${randomOpening.name}</p>
            `;

            if (randomOpening.path && randomOpening.path.trim() !== "") {
                let existingAudio = document.getElementById("anime-audio");
                if (existingAudio) {
                    existingAudio.remove();
                }
                let audio = document.createElement("audio");
                audio.id = "anime-audio";
                audio.src = randomOpening.path;
                audio.controls = true;
                audio.autoplay = true;
                audio.classList.add("random-audio-player"); // Ajouter une classe pour styliser l'audio
                document.getElementById("anime-info").appendChild(audio);
            }
            document.getElementById("anime-info").style.display = "block";
        } else {
            console.log("Anime not found in animeInfos:", predictedAnime);
            document.getElementById("anime-info").innerHTML = "<p>Informations non disponibles.</p>";
        }
        lastPrediction = predictedAnime;
    } else if (maxProb <= 0.5) {
        document.getElementById("label").textContent = "";
        document.getElementById("anime-info").innerHTML = "";
        lastPrediction = "";
    }
}

init();