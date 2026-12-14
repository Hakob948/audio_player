const playList = [
    {
        name: "Branya Macan - ПОПОЛАМ",
        img: "image2.avif",
        song: "Branya Macan - ПОПОЛАМ.mp3",
        isfavorit: false,
    },
    {
        name: "Dj Davo Ft. Spitakci Hayko - Che Chem Uzum",
        img: "image1.jpg",
        song: "Dj Davo Ft. Spitakci Hayko - Che Chem Uzum.mp3",
        isfavorit: false,
    },
    {
        name: "Miyagi & Эндшпиль Рем_Дигга - I_Got_Love",
        img: "image3.jpg",
        song: "Miyagi_&_Эндшпиль_feat_Рем_Дигга_I_Got_Love.mp3",
        isfavorit: false,
    },
    {
        name: "UNIK & GARA - Гонк-Конг",
        img: "image4.jpg",
        song: "UNIK & GARA - Гонк-Конг.mp3",
        isfavorit: false,
    },
    {
        name: "Xcho - Листок",
        img: "image5.webp",
        song: "Xcho - Листок (Official Video).mp3",
        isfavorit: false,
    },
    {
        name: "Xcho - Мир на двоих",
        img: "image2.avif",
        song: "Xcho - Мир на двоих (Official Audio).mp3",
        isfavorit: false,
    },
    {
        name: "Miyagi_&_Эндшпиль - Люби меня",
        img: "image3.jpg",
        song: "Люби меня (feat. Sимптом).mp3",
        isfavorit: false,
    },
]

const audioImage = document.querySelector(".audio_image")
const audioName = document.querySelector(".audio_name")
const audioVolume = document.querySelector(".audio_volume")
const audioVolumeIcon = audioVolume.querySelector("i")
const audioPlaylist = document.querySelector(".audio_playlist")
const audioRandom = document.querySelector(".audio_random")
const audioRandomIcon = audioRandom.querySelector("i")
const audioRepeat = document.querySelector(".audio_repeat")
const audioRepeatIcon = audioRepeat.querySelector("i")
const audioLikes = document.querySelector(".audio_likes")
const audioRange = document.querySelector("#audio_range")
const audioCurrenttime = document.querySelector(".audio_currenttime")
const audioDuration = document.querySelector(".audio_duration")
const prevBtn = document.querySelector(".prev_btn")
const playPauseBtn = document.querySelector(".play_pause_btn")
const playPauseBtnIcon = playPauseBtn.querySelector("i")
const nextBtn = document.querySelector(".next_btn")
const audioSong = document.querySelector(".audio")


let audioIndex = 0
audioLoad(audioIndex)

function audioLoad(index) {
    playList.forEach((item) => {
        audioName.textContent = playList[index].name
        audioImage.src = `images/${playList[index].img}`
        audioSong.src = `song/${playList[index].song}`
    })
}

function audioPlay() {
    audioSong.play()
    audioSong.classList.add("isPlay")
    playPauseBtnIcon.classList = "fa fa-pause"
}

function audioPause() {
    audioSong.pause()
    audioSong.classList.remove("isPlay")
    playPauseBtnIcon.classList = "fa fa-play"
}

playPauseBtn.addEventListener("click", () => {
    if (!audioSong.classList.contains("isPlay")) {
        audioPlay()
        audioSong.classList.add("isPlay")
    } else if (audioSong.classList.contains("isPlay")) {
        audioPause()
        audioSong.classList.remove("isPlay")
    }
})

nextBtn.addEventListener("click", () => {
    audioIndex++
    if (audioIndex > playList.length - 1) {
        audioIndex = 0
    }
    audioLoad(audioIndex)
    if (audioSong.classList.contains("isPlay")) {
        audioPlay()
    }
})

prevBtn.addEventListener("click", () => {
    audioIndex--
    if (audioIndex < 0) {
        audioIndex = playList.length - 1
    }
    audioLoad(audioIndex)
    if (audioSong.classList.contains("isPlay")) {
        audioPlay()
    }
})

audioRepeat.addEventListener("click", () => {
    audioRepeatIcon.classList.toggle("showIcon")
    if (audioRandomIcon.classList.contains("showIcon")) {
        audioRandomIcon.classList.remove("showIcon")
    }
})

audioRandom.addEventListener("click", () => {
    audioRandomIcon.classList.toggle("showIcon")
    if (audioRepeatIcon.classList.contains("showIcon")) {
        audioRepeatIcon.classList.remove("showIcon")
    }
})

audioSong.addEventListener("ended", () => {
    if (audioRandomIcon.classList.contains("showIcon")) {
        let randomIndex = Math.round(Math.random() * playList.length - 1)
        audioIndex = randomIndex
        audioLoad(audioIndex)
    }
    else if (audioRepeatIcon.classList.contains("showIcon")) {
        audioLoad(audioIndex)
    } else {
        audioIndex++
        audioLoad(audioIndex)
    }
    audioPlay()
})

audioVolume.addEventListener("click", () => {
    if (audioVolumeIcon.className == "fa fa-volume-up") {
        audioVolumeIcon.className = "fa fa-volume-down"
        audioSong.volume = 0.5
    } else if (audioVolumeIcon.className == "fa fa-volume-down") {
        audioVolumeIcon.className = "fa fa-volume-off"
        audioSong.volume = 0
    } else {
        audioVolumeIcon.className = "fa fa-volume-up"
        audioSong.volume = 1
    }
})

function audioTime(time) {
    let minute = Math.floor(time / 60)
    let second = Math.floor(time % 60)
    return `${minute < 10 ? "0" + minute : minute} : ${second < 10 ? "0" + second : second}`
}

audioSong.addEventListener("timeupdate", () => {
    let duraTion = audioSong.duration
    let currenttime = audioSong.currentTime
    if (currenttime > 0) {
        audioDuration.textContent = audioTime(duraTion)
        audioCurrenttime.textContent = audioTime(currenttime)
    }

    let timeValue = currenttime * 100 / duraTion
    audioRange.value = timeValue
})

audioRange.oninput = () => {
    let duration = audioSong.duration
    let timeValue = audioRange.value * duration / 100
    audioSong.currentTime = timeValue
}

const audioLikesIcon = audioLikes.querySelector("i")

audioLikes.addEventListener("click", () => {
    const track = playList[audioIndex]
    track.isfavorit = !track.isfavorit
    audioLikesIcon.classList.toggle("liked", track.isfavorit)
})

