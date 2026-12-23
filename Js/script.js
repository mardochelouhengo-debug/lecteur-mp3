// 1. Récupérer les boutons HTML

const playButton = document.querySelector(".play");
const nextButton = document.querySelector(".next");
const previousButton = document.querySelector(".previous");
const menuButton = document.querySelector(".menu");
const progressBar = document.querySelector("#progress-bar");
const currentTime = document.querySelector("#current-time");
const duration = document.querySelector("#duration");

// 2. Créer notre bibliothèque musicale

const playlist = [
    {
        title: "Ma première chanson",
        artist: "Artiste test",
        file: "assets/music/test.mp3.m4a",
         cover: "assets/images/cover1.jpg.jfif"
    },

    {
    title: "Ma deuxième chanson",
    artist: "Artiste test 2",
    file: "assets/music/test2.mp3.m4a",
     cover: "assets/images/cover2.jpg.jfif"
}
];

// 3. Définir la chanson actuelle

let currentSong = 0;

// 4. Créer notre lecteur audio

const musique = new Audio(playlist[currentSong].file);
musique.addEventListener("loadedmetadata", function() {
    progressBar.max = musique.duration;
    duration.textContent = formatTime(musique.duration);
});

function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);

    return minutes + ":" + String(remainingSeconds).padStart(2, "0");
}


musique.addEventListener("timeupdate", function() {
    progressBar.value = musique.currentTime;
    currentTime.textContent = formatTime(musique.currentTime);
});

progressBar.addEventListener("input", function() {
    musique.currentTime = progressBar.value;
});

// 5. Fonction pour lire la musique

function playMusic() {

    musique.play();

    playButton.textContent = "⏸";

}

// 6. Fonction pour mettre en pause

function pauseMusic() {

    musique.pause();

    playButton.textContent = "▶";

}

// 7. Bouton PLAY / PAUSE

playButton.addEventListener("click", function() {

    if (musique.paused) {

        playMusic();

    } else {

        pauseMusic();

    }

});

musique.addEventListener("play", function() {
    playButton.textContent = "⏸";
});

musique.addEventListener("pause", function() {
    playButton.textContent = "▶";
});

// 8. Fonction chanson suivante

function nextMusic() {

    currentSong++;

    if (currentSong >= playlist.length) {

        currentSong = 0;
        

    }

    musique.src = playlist[currentSong].file;
    updateSongInfo();

    playMusic();

}

// 9. Fonction chanson précédente

function previousMusic() {

    currentSong--;

    if (currentSong < 0) {

        currentSong = playlist.length - 1;

    }

    musique.src = playlist[currentSong].file;
    updateSongInfo();

    playMusic();

}

musique.addEventListener("ended", function() {
    nextMusic();
});

// 10. Événements des boutons

nextButton.addEventListener("click", nextMusic);

previousButton.addEventListener("click", previousMusic);

const songTitle = document.querySelector("#song-title");
const songArtist = document.querySelector("#song-artist");
const coverImage = document.querySelector("#cover-image");

function updateSongInfo() {
    songTitle.textContent = playlist[currentSong].title;
    songArtist.textContent = playlist[currentSong].artist;
    coverImage.src = playlist[currentSong].cover;
}

const playlistMenu = document.querySelector("#playlist-menu");
const songList = document.querySelector("#song-list");

updateSongInfo();

function displayPlaylist() {
    songList.innerHTML = "";

    playlist.forEach(function(song, index) {
        const li = document.createElement("li");

        li.textContent = song.title;
        li.style.cursor = "pointer";

        li.addEventListener("click", function() {
            currentSong = index;

            musique.src = playlist[currentSong].file;

            updateSongInfo();

            playMusic();

            playlistMenu.style.display = "none";
        });

        songList.appendChild(li);
    });
}

menuButton.addEventListener("click", function() {

    if (playlistMenu.style.display === "block") {
        playlistMenu.style.display = "none";
    } else {
        displayPlaylist();
        playlistMenu.style.display = "block";
    }

});
