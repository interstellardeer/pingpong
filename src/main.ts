import { Renderer } from './render/Renderer';

function init() {
  const renderer = new Renderer('game-canvas');

  function update() {
    renderer.clear();
    
    // Draw a test square in the middle using normalized coordinates
    const ctx = renderer.getContext();
    ctx.fillStyle = '#fff';
    
    const size = 5;
    const x = renderer.xToPX(50 - size / 2);
    const y = renderer.yToPX(50 - size / 2);
    const w = renderer.xToPX(size);
    const h = renderer.yToPX(size);
    
    ctx.fillRect(x, y, w, h);

    requestAnimationFrame(update);
  }

  update();
}

window.addEventListener('load', init);
