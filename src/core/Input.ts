export enum InputSource {
  Keyboard,
  Mouse,
  Touch
}

export class Input {
  private keys: Set<string> = new Set();
  private mouseX: number = 0;
  private mouseY: number = 0;
  private isMouseDown: boolean = false;
  private lastInputSource: InputSource = InputSource.Keyboard;

  constructor() {
    this.setupListeners();
  }

  private setupListeners(): void {
    window.addEventListener('keydown', (e) => {
      this.keys.add(e.code);
      this.lastInputSource = InputSource.Keyboard;
    });

    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
    });

    window.addEventListener('mousemove', (e) => {
      this.mouseX = e.clientX;
      this.mouseY = e.clientY;
      this.lastInputSource = InputSource.Mouse;
    });

    window.addEventListener('mousedown', () => {
      this.isMouseDown = true;
      this.lastInputSource = InputSource.Mouse;
    });

    window.addEventListener('mouseup', () => {
      this.isMouseDown = false;
    });

    window.addEventListener('touchstart', (e) => {
      if (e.touches.length > 0) {
        this.mouseX = e.touches[0].clientX;
        this.mouseY = e.touches[0].clientY;
        this.lastInputSource = InputSource.Touch;
      }
    }, { passive: true });

    window.addEventListener('touchmove', (e) => {
      if (e.touches.length > 0) {
        this.mouseX = e.touches[0].clientX;
        this.mouseY = e.touches[0].clientY;
        this.lastInputSource = InputSource.Touch;
      }
    }, { passive: true });
  }

  public isKeyDown(code: string): boolean {
    return this.keys.has(code);
  }

  public getMouseY(): number {
    return this.mouseY;
  }

  /**
   * Returns normalized vertical position (0-100) based on last active input source.
   * Useful for positioning the player paddle.
   */
  public getNormalizedVerticalPos(canvasHeight: number): number {
    // If keyboard is used (Up/Down or W/S), we might want different logic, 
    // but for now let's just use mouse/touch position if that was last.
    // In many Pong games, the paddle follows the mouse.
    return (this.mouseY / canvasHeight) * 100;
  }

  public getLastInputSource(): InputSource {
    return this.lastInputSource;
  }
}
