import FadeEffect from "./Sounds/FadeEffect.mp3";
import OpenEffect from "./Sounds/OpenEffect.wav";

const fadeAudio = new Audio(FadeEffect);
const openAudio = new Audio(OpenEffect);

fadeAudio.volume = 0.1;
openAudio.volume = 0.1;

export const playAudioFade = () => {
    fadeAudio.currentTime = 0;
    fadeAudio.play().catch(() => {});
};

export const playAudioOpen = () => {
    openAudio.currentTime = 0;
    openAudio.play().catch(() => {});
};

window.playAudioFade = playAudioFade;
window.playAudioOpen = playAudioOpen;