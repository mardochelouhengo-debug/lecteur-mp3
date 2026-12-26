// 1. Récupérer les boutons HTML

const playButton = document.querySelector(".play");
const nextButton = document.querySelector(".next");
const previousButton = document.querySelector(".previous");
const menuButton = document.querySelector(".menu");

const shuffleButton = document.querySelector("#shuffle-button");
const progressBar = document.querySelector("#progress-bar");
const currentTime = document.querySelector("#current-time");
const duration = document.querySelector("#duration");
const volumeBar = document.querySelector("#volume");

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
    },
    {
        title: "Ma troisième chanson",
        artist: "Artiste 3",
        file: "assets/music/test3.mp3.m4a",
        cover: "assets/images/cover3.jpg.jpeg"
    },
    {
        title: "Ma quatrième chanson",
        artist: "Artiste 4",
        file: "assets/music/test4.mp3.m4a",
        cover: "assets/images/cover4.jpg.jpeg"
    },
    {
        title: "Ma cinquième chanson",
        artist: "Artiste 5",
        file: "assets/music/test5.mp3.m4A",
        cover: "assets/images/cover5.jpg.jpeg"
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

function shuffleMusic() {
    // Choisir une chanson au hasard
    let randomSong = Math.floor(Math.random() * playlist.length);

    // Éviter de choisir la chanson actuelle
    while (randomSong === currentSong && playlist.length > 1) {
        randomSong = Math.floor(Math.random() * playlist.length);
    }

    // Changer la chanson
    currentSong = randomSong;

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
shuffleButton.addEventListener("click", shuffleMusic);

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

        li.innerHTML = `
    <strong>${song.title}</strong><br>
    <small>${song.artist}</small>
`;
        if (index === currentSong) {
        li.classList.add("active-song");
        }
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



playlistMenu.addEventListener("wheel", function(event) {

    event.preventDefault();

    if (event.deltaY > 0) {
        // Passer à la chanson suivante
        currentSong++;

        if (currentSong >= playlist.length) {
            currentSong = 0;
        }

    } else {
        // Revenir à la chanson précédente
        currentSong--;

        if (currentSong < 0) {
            currentSong = playlist.length - 1;
        }
    }

    // Actualiser les informations de la chanson
    updateSongInfo();

    // Actualiser la playlist
    displayPlaylist();

});

// Réglage du volume
volumeBar.addEventListener("input", function() {
    musique.volume = volumeBar.value;
});
