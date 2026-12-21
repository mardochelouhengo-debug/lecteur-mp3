// 1. Récupérer le bouton PLAY
const playButton = document.querySelector(".play");

// 2. Créer notre lecteur audio
const musique = new Audio("assets/music/test.mp3.m4a");

// 3. Définir l'état initial
let isPlaying = false;

// 4. Ajouter un événement au bouton
playButton.addEventListener("click", function() {

    if (isPlaying === false) {

        musique.play();

        playButton.textContent = "⏸";

        isPlaying = true;

    } else {

        musique.pause();

        playButton.textContent = "▶";

        isPlaying = false;
    }

});