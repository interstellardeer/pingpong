import { Renderer } from "../render/Renderer";
import { Input } from "./Input";
import { AudioManager } from "../audio/AudioManager";

export class Game {
  private renderer: Renderer;
  private input: Input;
  private audio: AudioManager;

  private lastTime: number = 0;
  private accumulator: number = 0;
  private readonly TICKS_PER_SECOND = 60;
  private readonly dt = 1 / this.TICKS_PER_SECOND;
  private isRunning: boolean = false;

  private updateCount: number = 0;
  private lastFpsUpdate: number = 0;

  constructor(renderer: Renderer) {
    this.renderer = renderer;
    this.input = new Input();
    this.audio = new AudioManager();
  }

  public start(): void {
    if (this.isRunning) return;
    this.isRunning = true;
    this.lastTime = performance.now();
    requestAnimationFrame(this.loop.bind(this));
    console.log("Game started");
  }

  private loop(currentTime: number): void {
    if (!this.isRunning) return;

    // Calculate frame time in seconds
    let frameTime = (currentTime - this.lastTime) / 1000;
    this.lastTime = currentTime;

    // Prevent "spiral of death" by capping frame time
    if (frameTime > 0.25) {
      frameTime = 0.25;
    }

    this.accumulator += frameTime;

    while (this.accumulator >= this.dt) {
      this.update(this.dt);
      this.accumulator -= this.dt;
      this.updateCount++;
    }

    const interpolation = this.accumulator / this.dt;
    this.draw(interpolation);

    // Track effective update rate
    if (currentTime - this.lastFpsUpdate > 1000) {
      console.log(`Update rate: ${this.updateCount}Hz`);
      this.updateCount = 0;
      this.lastFpsUpdate = currentTime;
    }

    requestAnimationFrame(this.loop.bind(this));
  }

  private update(_dt: number): void {
    // Test: Log mouse position and play sound on click
    if (this.input.isKeyDown('Space')) {
      console.log('Space pressed');
      this.audio.playTestSound();
    }
  }

  private draw(_interpolation: number): void {
    this.renderer.clear();
    
    // Draw a "paddle" following the mouse for verification
    const normalizedY = this.input.getNormalizedVerticalPos(this.renderer.getHeight());
    
    const ctx = this.renderer.getContext();
    ctx.fillStyle = '#fff';
    
    const w = this.renderer.xToPX(2);
    const h = this.renderer.yToPX(15);
    const x = this.renderer.xToPX(5);
    const y = this.renderer.yToPX(normalizedY - 7.5);
    
    ctx.fillRect(x, y, w, h);
  }
}
