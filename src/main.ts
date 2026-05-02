import { Renderer } from './render/Renderer';
import { Game } from './core/Game';

function init() {
  const renderer = new Renderer('game-canvas');
  const game = new Game(renderer);
  
  game.start();
}

window.addEventListener('load', init);
