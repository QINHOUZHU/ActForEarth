import { Howl } from 'howler';

// 创建点击音效
const clickSound = new Howl({
  src: ['path_to_your_click_sound.mp3'],
  volume: 0.5,
});

// 创建背景音乐
const backgroundMusic = new Howl({
  src: ['path_to_your_background_music.mp3'],
  loop: true,
  volume: 0.3,
});

// 播放点击音效
export const playClickSound = () => {
  clickSound.play();
};

// 播放背景音乐
export const playBackgroundMusic = () => {
  backgroundMusic.play();
};

// 停止背景音乐
export const stopBackgroundMusic = () => {
  backgroundMusic.stop();
};
