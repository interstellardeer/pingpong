export class Renderer {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private devicePixelRatio: number = window.devicePixelRatio || 1;
  
  // Logical game size
  public readonly GAME_WIDTH = 100;
  public readonly GAME_HEIGHT = 100;

  constructor(canvasId: string) {
    const canvas = document.getElementById(canvasId) as HTMLCanvasElement;
    if (!canvas) {
      throw new Error(`Canvas with id ${canvasId} not found`);
    }
    this.canvas = canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Could not get 2D context');
    }
    this.ctx = ctx;

    this.setupResizing();
    this.resize();
  }

  private setupResizing(): void {
    window.addEventListener('resize', () => this.resize());
  }

  private resize(): void {
    const width = window.innerWidth;
    const height = window.innerHeight;

    // Set display size (css pixels)
    this.canvas.style.width = `${width}px`;
    this.canvas.style.height = `${height}px`;

    // Set actual size in memory (scaled to account for extra pixel density)
    this.canvas.width = Math.floor(width * this.devicePixelRatio);
    this.canvas.height = Math.floor(height * this.devicePixelRatio);

    // Normalize coordinate system to use css pixels
    this.ctx.scale(this.devicePixelRatio, this.devicePixelRatio);
  }

  public clear(): void {
    this.ctx.fillStyle = '#000';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
  }

  /**
   * Converts normalized game width (0-100) to actual pixels.
   */
  public toPX(gameUnits: number): number {
    const scale = Math.min(window.innerWidth / this.GAME_WIDTH, window.innerHeight / this.GAME_HEIGHT);
    return gameUnits * scale;
  }

  /**
   * Converts normalized game height (0-100) to actual pixels.
   * Since we are filling the screen, we need to decide if we want 1:1 aspect ratio 
   * or if we just want to map 0-100 to the screen edges.
   * 
   * For PingPong, mapping 0-100 to screen edges is easier for responsiveness, 
   * but can distort shapes. However, retro games often had non-square pixels anyway.
   * 
   * Let's stick to simple mapping for now.
   */
  
  public xToPX(x: number): number {
    return (x / this.GAME_WIDTH) * window.innerWidth;
  }

  public yToPX(y: number): number {
    return (y / this.GAME_HEIGHT) * window.innerHeight;
  }

  public getContext(): CanvasRenderingContext2D {
    return this.ctx;
  }

  public getWidth(): number {
    return window.innerWidth;
  }

  public getHeight(): number {
    return window.innerHeight;
  }
}
