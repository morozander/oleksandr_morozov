import '@fontsource/roboto/latin-400.css';
import '@fontsource/roboto/latin-400-italic.css';
import '@fontsource/roboto/latin-500.css';
import '@fontsource/roboto/latin-700.css';
import 'dungeon-quest-rpg/style.css';
import '../styles/main.scss';
import { initDungeonQuest } from 'dungeon-quest-rpg';
import { initEmailLinks } from './email.js';
import { initSlider } from './slider.js';

initSlider(document.querySelector('.slider'), document.querySelector('.quote'));

// Start the game the first time its panel is opened.
const game = document.querySelector('.game');
game?.addEventListener('toggle', function start() {
  if (!game.open) return;
  game.removeEventListener('toggle', start);
  initDungeonQuest();
});

initEmailLinks();
