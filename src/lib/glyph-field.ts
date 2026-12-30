/**
 * Draws an image as monospace characters over the image itself.
 *
 * Every cell has a "heat" between 0 and 1. At 0 it shows its resting state, at 1
 * the opposite one, and heat always decays back to 0. With `rest: "image"` the
 * characters appear where the pointer passes; with `rest: "glyph"` the photo
 * does. The loop only runs while some cell is warm.
 */

const RAMP = " .:-=+*#%@";

export type GlyphRest = "image" | "glyph";

export type GlyphFieldOptions = {
  canvas: HTMLCanvasElement;
  image: HTMLImageElement;
  rest: GlyphRest;
  /** Cell size in CSS pixels. */
  cell: { width: number; height: number };
  /** Same meaning as CSS object-position, from 0 to 1. */
  position: { x: number; y: number };
  fontFamily: string;
  /** Pointer trail: radius in cells, and how fast it cools per second. */
  trail: { radius: number; decay: number };
};

type Rgb = [number, number, number];

function parseRgb(value: string): Rgb {
  const parts = value.match(/[\d.]+/g)?.map(Number) ?? [0, 0, 0];
  return [parts[0] ?? 0, parts[1] ?? 0, parts[2] ?? 0];
}

function luminance([r, g, b]: Rgb): number {
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
}

/** Share of the sorted values that sit below `value`. */
function rank(sorted: number[], value: number): number {
  let from = 0;
  let to = sorted.length;
  while (from < to) {
    const middle = (from + to) >> 1;
    if (sorted[middle] < value) from = middle + 1;
    else to = middle;
  }
  return Math.min(1, from / Math.max(1, sorted.length - 1));
}

export class GlyphField {
  private readonly ctx: CanvasRenderingContext2D;
  private cols = 0;
  private rows = 0;
  private dpr = 1;
  /** Brightness under each cell, or -1 where a cut-out is empty. */
  private light: Float32Array = new Float32Array(0);
  private heat: Float32Array = new Float32Array(0);
  private decay: Float32Array = new Float32Array(0);
  private wait: Float32Array = new Float32Array(0);
  private ink = "#000";
  private ground = "#fff";
  private inkIsLight = false;
  private frame = 0;
  private last = 0;
  private pointer: { x: number; y: number } | null = null;

  constructor(private readonly options: GlyphFieldOptions) {
    const ctx = options.canvas.getContext("2d");
    if (!ctx) throw new Error("2D canvas is not available");
    this.ctx = ctx;
    this.measure();
  }

  /** Re-reads size, colours and image. Call after a resize or theme change. */
  measure() {
    const { canvas, cell } = this.options;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (width < 1 || height < 1) return;

    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * this.dpr);
    canvas.height = Math.round(height * this.dpr);

    const style = getComputedStyle(canvas);
    this.ink = style.color;
    this.ground = style.getPropertyValue("--glyph-ground").trim();
    this.inkIsLight = luminance(parseRgb(style.color)) > 0.5;

    const cols = Math.ceil(width / cell.width);
    const rows = Math.ceil(height / cell.height);
    if (cols !== this.cols || rows !== this.rows) {
      this.cols = cols;
      this.rows = rows;
      this.heat = new Float32Array(cols * rows);
      this.decay = new Float32Array(cols * rows).fill(1);
      this.wait = new Float32Array(cols * rows);
    }
    this.sample(width, height);
    this.paint(true);
  }

  /** Everything flips at once, then settles from left to right. */
  settle() {
    this.eachCell((index, x) => {
      this.wait[index] = 0;
      this.heat[index] = 1 + x * 1.5 + Math.random() * 0.5;
      this.decay[index] = 1.9;
    });
    this.run();
  }

  /** A band crosses the resting picture once. */
  sweep() {
    this.eachCell((index, x) => {
      this.wait[index] = 0.01 + x * 0.95 + Math.random() * 0.14;
      this.decay[index] = 2.6;
    });
    this.run();
  }

  moveTo(clientX: number, clientY: number) {
    const { canvas, cell, trail } = this.options;
    const box = canvas.getBoundingClientRect();
    const next = { x: clientX - box.left, y: clientY - box.top };
    const from = this.pointer ?? next;
    const distance = Math.hypot(next.x - from.x, next.y - from.y);
    const steps = Math.max(1, Math.ceil(distance / cell.width));

    for (let step = 1; step <= steps; step++) {
      const t = step / steps;
      this.warm(
        from.x + (next.x - from.x) * t,
        from.y + (next.y - from.y) * t,
        trail.radius,
        trail.decay,
      );
    }
    this.pointer = next;
    this.run();
  }

  leave() {
    this.pointer = null;
  }

  destroy() {
    cancelAnimationFrame(this.frame);
  }

  private eachCell(visit: (index: number, x: number) => void) {
    for (let row = 0; row < this.rows; row++) {
      for (let col = 0; col < this.cols; col++) {
        visit(row * this.cols + col, col / this.cols);
      }
    }
  }

  private warm(x: number, y: number, radius: number, decay: number) {
    const { cell } = this.options;
    const reach = radius * cell.width;
    const firstCol = Math.max(0, Math.floor((x - reach) / cell.width));
    const lastCol = Math.min(this.cols - 1, Math.ceil((x + reach) / cell.width));
    const firstRow = Math.max(0, Math.floor((y - reach) / cell.height));
    const lastRow = Math.min(this.rows - 1, Math.ceil((y + reach) / cell.height));

    for (let row = firstRow; row <= lastRow; row++) {
      for (let col = firstCol; col <= lastCol; col++) {
        const dx = (col + 0.5) * cell.width - x;
        const dy = (row + 0.5) * cell.height - y;
        const heat = (1 - Math.hypot(dx, dy) / reach) * 1.7;
        const index = row * this.cols + col;
        if (heat > this.heat[index]) {
          this.heat[index] = heat;
          this.decay[index] = decay;
        }
      }
    }
  }

  /** Reads the brightness of the image under each cell. */
  private sample(width: number, height: number) {
    const { image, position } = this.options;
    const oversample = 3;
    const probe = document.createElement("canvas");
    probe.width = this.cols * oversample;
    probe.height = this.rows * oversample;
    const ctx = probe.getContext("2d", { willReadFrequently: true });
    if (!ctx || !image.naturalWidth) return;

    const contain = getComputedStyle(image).objectFit === "contain";
    const fit = (contain ? Math.min : Math.max)(
      width / image.naturalWidth,
      height / image.naturalHeight,
    );
    const drawnWidth = image.naturalWidth * fit;
    const drawnHeight = image.naturalHeight * fit;
    const toProbeX = probe.width / (this.cols * this.options.cell.width);
    const toProbeY = probe.height / (this.rows * this.options.cell.height);

    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(
      image,
      (width - drawnWidth) * position.x * toProbeX,
      (height - drawnHeight) * position.y * toProbeY,
      drawnWidth * toProbeX,
      drawnHeight * toProbeY,
    );
    const pixels = ctx.getImageData(0, 0, probe.width, probe.height).data;

    this.light = new Float32Array(this.cols * this.rows).fill(-1);
    const seen: number[] = [];
    for (let row = 0; row < this.rows; row++) {
      for (let col = 0; col < this.cols; col++) {
        let sum = 0;
        let alpha = 0;
        for (let y = 0; y < oversample; y++) {
          for (let x = 0; x < oversample; x++) {
            const at =
              ((row * oversample + y) * probe.width + col * oversample + x) * 4;
            const a = pixels[at + 3] / 255;
            sum += luminance([pixels[at], pixels[at + 1], pixels[at + 2]]) * a;
            alpha += a;
          }
        }
        if (alpha / oversample ** 2 < 0.5) continue;
        const value = sum / alpha;
        this.light[row * this.cols + col] = value;
        seen.push(value);
      }
    }

    // Half linear stretch, half equalised: keeps the light of the picture but
    // opens up the mid-tones, which ten characters would otherwise flatten.
    seen.sort((a, b) => a - b);
    const low = seen[Math.floor(seen.length * 0.02)] ?? 0;
    const high = seen[Math.floor(seen.length * 0.98)] ?? 1;
    const range = Math.max(0.05, high - low);
    for (let i = 0; i < this.light.length; i++) {
      const value = this.light[i];
      if (value < 0) continue;
      const linear = Math.min(1, Math.max(0, (value - low) / range));
      this.light[i] = (linear + rank(seen, value)) / 2;
    }
  }

  private run() {
    if (this.frame) return;
    this.last = performance.now();
    this.frame = requestAnimationFrame(this.tick);
  }

  private readonly tick = (now: number) => {
    const elapsed = Math.min(64, now - this.last) / 1000;
    this.last = now;
    const active = this.paint(false, elapsed);
    this.frame = active ? requestAnimationFrame(this.tick) : 0;
  };

  /** Draws the cells that changed. Returns whether any is still changing. */
  private paint(all: boolean, elapsed = 0): boolean {
    const { ctx, dpr } = this;
    const { cell, rest, fontFamily } = this.options;
    const fontSize = Math.min(cell.height, cell.width / 0.6);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.font = `600 ${fontSize * dpr}px ${fontFamily}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    let active = false;
    for (let row = 0; row < this.rows; row++) {
      const top = Math.round(row * cell.height * dpr);
      const bottom = Math.round((row + 1) * cell.height * dpr);
      for (let col = 0; col < this.cols; col++) {
        const index = row * this.cols + col;
        let changed = all;

        if (this.wait[index] > 0) {
          active = true;
          this.wait[index] -= elapsed;
          if (this.wait[index] <= 0) this.heat[index] = 1.25;
        }
        if (this.heat[index] > 0) {
          changed = true;
          this.heat[index] = Math.max(0, this.heat[index] - this.decay[index] * elapsed);
          if (this.heat[index] > 0) active = true;
        }
        if (!changed) continue;

        const left = Math.round(col * cell.width * dpr);
        const right = Math.round((col + 1) * cell.width * dpr);
        ctx.clearRect(left, top, right - left, bottom - top);

        const heat = Math.min(1, this.heat[index]);
        const amount = rest === "glyph" ? 1 - heat : heat;
        const light = this.light[index] ?? -1;
        if (amount <= 0.01 || light < 0) {
          // Outside a cut-out there is nothing to cover except soft edges.
          if (light < 0 && amount > 0.01) {
            ctx.globalAlpha = amount;
            ctx.fillStyle = this.ground;
            ctx.fillRect(left, top, right - left, bottom - top);
          }
          continue;
        }

        const density = this.inkIsLight ? light : 1 - light;
        const glyph = RAMP[Math.min(RAMP.length - 1, Math.floor(density * RAMP.length))];
        ctx.globalAlpha = amount;
        ctx.fillStyle = this.ground;
        ctx.fillRect(left, top, right - left, bottom - top);
        if (glyph === " ") continue;
        ctx.globalAlpha = amount * (0.45 + density * 0.55);
        ctx.fillStyle = this.ink;
        ctx.fillText(glyph, (left + right) / 2, (top + bottom) / 2);
      }
    }
    ctx.globalAlpha = 1;
    return active;
  }
}
