console.log("welcome to music world")

// initalize variable
let songIndex = 0;
let audioElement = new Audio('songs/1.mp3');
let masterPlay = document.getElementById('masterPlay');
let myProgressBar = document.getElementById('myProgressBar');
let gif = document.getElementById('gif');
let masterSongname = document.getElementById('masterSongName');
let songItems = Array.from(document.getElementsByClassName('songItem'));

let songs = [
    { songName: "On & On - Cartoon, Daniel Levi", filepath: "songs/1.mp3", coverpath: "covers/1.jpg" },
    { songName: "Invincible - DEAF KEV", filepath: "songs/2.mp3", coverpath: "covers/2.jpg" },
    { songName: "Mortals - Warriyo, Laura Brehm", filepath: "songs/3.mp3", coverpath: "covers/3.jpg" },
    { songName: "Shine - Spektrem", filepath: "songs/4.mp3", coverpath: "covers/4.jpg" },
    { songName: "Why We Lose - Cartoon, Coleman Trapp", filepath: "songs/5.mp3", coverpath: "covers/5.jpg" },
    { songName: "Sky High - Elektronomia", filepath: "songs/6.mp3", coverpath: "covers/6.jpg" },
    { songName: "Symbolism - Electro-Light", filepath: "songs/7.mp3", coverpath: "covers/7.jpg" },
    { songName: "Heroes Tonight - Janji, Johnning", filepath: "songs/8.mp3", coverpath: "covers/8.jpg" },
    { songName: "My Heart - Different Heaven, EH!DE", filepath: "songs/9.mp3", coverpath: "covers/9.jpg" },
    { songName: "Feel Good - Syn Cole", filepath: "songs/10.mp3", coverpath: "covers/10.jpg" }
];



songItems.forEach((element, i) => {
    console.log(element, i);
    element.getElementsByTagName("img")[0].src = songs[i].coverpath;
    element.getElementsByClassName("songName")[0].innerText = songs[i].songName;
})

// Handle clicking on the entire song item
songItems.forEach((element, index) => {
    element.addEventListener('click', () => {
        songIndex = index;

        // Update audio source
        audioElement.src = songs[songIndex].filepath;
        masterSongname.innerText = songs[songIndex].songName;
        audioElement.currentTime = 0;
        audioElement.play();

        document.getElementById("Containerbackground").style.backgroundImage =
            `url('${songs[songIndex].coverpath}')`;

        // Update UI
        gif.style.opacity = 1;
        masterPlay.classList.remove('fa-play-circle');
        masterPlay.classList.add('fa-pause-circle');

        // Update play/pause icons in list
        makeAllPlays();
        const playButton = element.querySelector('.songItemplay');
        playButton.classList.remove('fa-play-circle');
        playButton.classList.add('fa-pause-circle');
    });
});



// let audioElement = new Audio('1.mp3');  
// audioElement.play();

// handle play /pause click
masterPlay.addEventListener('click', () => {
    if (audioElement.paused || audioElement.currentTime <= 0) {
        audioElement.play();
        masterPlay.classList.remove('fa-play-circle');
        masterPlay.classList.add('fa-pause-circle');
        gif.style.opacity = 1;
        document.getElementById("Containerbackground").style.backgroundImage =
            `url('${songs[songIndex].coverpath}')`;

    }
    else {
        audioElement.pause();
        masterPlay.classList.remove('fa-pause-circle');
        masterPlay.classList.add('fa-play-circle');
        gif.style.opacity = 0;

    }
})

// Listen to Event
audioElement.addEventListener('timeupdate', () => {
    // console.log('timeupdate');
    // update seekbar
    progress = parseInt((audioElement.currentTime / audioElement.duration) * 100)
    // console.log(progress);
    myProgressBar.value = progress;
})


myProgressBar.addEventListener('change', () => {
    audioElement.currentTime = myProgressBar.value * audioElement.duration / 100;
})

const makeAllPlays = () => {
    Array.from(document.getElementsByClassName('songItemplay')).forEach((element) => {
        element.classList.remove('fa-pause-circle');
        element.classList.add('fa-play-circle');
    })

}
Array.from(document.getElementsByClassName('songItemplay')).forEach((element) => {
    element.addEventListener('click', (e) => {
        // console.log(e);
        makeAllPlays();
        songIndex = parseInt(e.target.id);
        e.target.classList.remove('fa-play-circle');
        e.target.classList.add('fa-pause-circle');
        audioElement.src = songs[songIndex].filepath;
        masterSongname.innerText = songs[songIndex].songName;
        audioElement.currentTime = 0;
        audioElement.play()
        gif.style.opacity = 1;
        masterPlay.classList.remove('fa-play-circle');
        masterPlay.classList.add('fa-pause-circle');
    })
})

document.getElementById('next').addEventListener('click', () => {
    if (songIndex >= 9) {
        songIndex = 0;
    }
    else {
        songIndex += 1;
    }
    audioElement.src = songs[songIndex].filepath;
    audioElement.currentTime = 0;
    masterSongname.innerText = songs[songIndex].songName;
    audioElement.play()
    masterPlay.classList.remove('fa-play-circle');
    masterPlay.classList.add('fa-pause-circle');

    document.getElementById("Containerbackground").style.backgroundImage =
        `url('${songs[songIndex].coverpath}')`;

})

document.getElementById('previous').addEventListener('click', () => {
    if (songIndex <= 0) {
        songIndex = 0;
    }
    else {
        songIndex -= 1;
    }
    audioElement.src = songs[songIndex].filepath;
    masterSongname.innerText = songs[songIndex].songName;
    audioElement.currentTime = 0;
    audioElement.play()
    masterPlay.classList.remove('fa-play-circle');
    masterPlay.classList.add('fa-pause-circle');
    document.getElementById("Containerbackground").style.backgroundImage =
        `url('${songs[songIndex].coverpath}')`;

})