/**
 * PhotonFlowScene — animated background of /work-with-me ("Photon flow",
 * Variant 2 of the Director's design lab, 2026-12-14).
 *
 * Every industry chip sends light along a curved filament to one of the three
 * step cards and on to the "Book a 30-minute call" button: industries → steps
 * → call. The filaments are built from the DOM positions of those elements,
 * so the picture always matches the layout.
 *
 * Cheap by design: each curve is sampled once into a lookup table, photons
 * move by interpolating it (no curve maths per frame); one draw call for all
 * filaments, two for the photons (core + halo). The lab's bloom post-processing
 * is replaced by the halo layer — no extra passes, no extra imports.
 *
 * Framework-free: the React component wires start/stop, layout, theme, focus.
 */
import * as THREE from "three";
import { tokenColor } from "@/lib/three/tokenColor";

/** Screen rectangles (viewport px) the filaments connect. */
export interface FlowAnchors {
  chips: DOMRect[];
  steps: DOMRect[];
  cta: DOMRect;
}

/** What the visitor points at: a step card or an industry chip (null = nothing). */
export type FlowFocus = { kind: "step"; index: number } | { kind: "chip"; index: number } | null;

export interface PhotonFlowOptions {
  canvas: HTMLCanvasElement;
  /** Draw one still frame instead of animating (OS setting or "Reduce effects"). */
  reducedMotion: boolean;
  /** Phones: fewer photons and pixels. */
  compact: boolean;
}

/** Brand colours of the filaments, in the lab's order (crimson on chips 6 and 10). */
const CURVE_TOKENS = ["--primary", "--accent", "--accent-purple", "--accent-amber"] as const;
const CRIMSON_TOKEN = "--crimson";
const CRIMSON_CHIPS = new Set([5, 9]);

const PHOTONS_FULL = 190;
const PHOTONS_COMPACT = 85;
/** Samples per curve for the position lookup table. */
const SAMPLES = 96;
const CAMERA_Z = 14;
const FOV = 46;

/** Soft round glow (white; tinted by the vertex colours). */
function glowTexture(): THREE.Texture {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const context = canvas.getContext("2d");
  if (context) {
    const gradient = context.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    gradient.addColorStop(0, "rgba(255,255,255,1)");
    gradient.addColorStop(0.28, "rgba(255,255,255,0.72)");
    gradient.addColorStop(0.62, "rgba(255,255,255,0.18)");
    gradient.addColorStop(1, "rgba(255,255,255,0)");
    context.fillStyle = gradient;
    context.fillRect(0, 0, size, size);
  }
  return new THREE.CanvasTexture(canvas);
}

/** Deterministic pseudo-random in [0, 1). */
function seeded(index: number): number {
  const x = Math.sin(index * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

interface Photon {
  curve: number;
  t: number;
  speed: number;
}

export class PhotonFlowScene {
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene = new THREE.Scene();
  private readonly camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 120);
  private readonly group = new THREE.Group();
  private readonly texture = glowTexture();
  private readonly reducedMotion: boolean;
  private readonly photons: Photon[];
  private readonly photonGeometry = new THREE.BufferGeometry();
  private readonly coreMaterial: THREE.PointsMaterial;
  private readonly haloMaterial: THREE.PointsMaterial;
  private readonly lineMaterial: THREE.LineBasicMaterial;
  private lineGeometry = new THREE.BufferGeometry();
  /** Per curve: SAMPLES points (x, y, z) in world units. */
  private tables: Float32Array[] = [];
  /** Per curve: the step card it passes through and the chip it starts from. */
  private curveStep: number[] = [];
  private curveColors: THREE.Color[] = [];
  private background = new THREE.Color();
  private focus: FlowFocus = null;
  private pointer = { x: 0, y: 0, smoothX: 0, smoothY: 0 };
  /** World units per CSS pixel at z = 0 (for scrolling the group with the page). */
  private worldPerPixel = 0;
  /** Page scroll at the last layout; the group moves by the difference. */
  private anchorScroll = 0;
  private frame = 0;
  private running = false;
  private lastTime = 0;

  constructor(options: PhotonFlowOptions) {
    this.reducedMotion = options.reducedMotion;
    this.renderer = new THREE.WebGLRenderer({
      canvas: options.canvas,
      alpha: true,
      antialias: !options.compact,
      powerPreference: "low-power",
    });
    this.renderer.setClearColor(0x000000, 0);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, options.compact ? 1 : 1.5));
    this.camera.position.set(0, 0, CAMERA_Z);

    const count = options.compact ? PHOTONS_COMPACT : PHOTONS_FULL;
    this.photons = Array.from({ length: count }, (_, i) => ({
      curve: i % 10,
      t: seeded(i),
      speed: 0.14 + seeded(i + 500) * 0.13,
    }));
    this.photonGeometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array(count * 3), 3));
    this.photonGeometry.setAttribute("color", new THREE.BufferAttribute(new Float32Array(count * 3), 3));

    const pointBase = { map: this.texture, vertexColors: true, transparent: true, depthWrite: false };
    this.coreMaterial = new THREE.PointsMaterial({ ...pointBase, size: options.compact ? 0.42 : 0.48 });
    this.haloMaterial = new THREE.PointsMaterial({ ...pointBase, size: options.compact ? 1.2 : 1.5 });
    this.lineMaterial = new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false });

    this.group.add(new THREE.LineSegments(this.lineGeometry, this.lineMaterial));
    this.group.add(new THREE.Points(this.photonGeometry, this.haloMaterial));
    this.group.add(new THREE.Points(this.photonGeometry, this.coreMaterial));
    this.scene.add(this.group);
    this.applyTheme();
  }

  /** Re-read colours and blending after a light/dark switch. */
  applyTheme(): void {
    const dark = document.documentElement.classList.contains("dark");
    const blending = dark ? THREE.AdditiveBlending : THREE.NormalBlending;
    for (const material of [this.coreMaterial, this.haloMaterial, this.lineMaterial]) {
      material.blending = blending;
      material.needsUpdate = true;
    }
    this.coreMaterial.opacity = dark ? 0.98 : 0.88;
    this.haloMaterial.opacity = dark ? 0.22 : 0.12;
    this.lineMaterial.opacity = dark ? 0.2 : 0.16;
    this.background = tokenColor("--background");
    this.curveColors = this.curveColors.map((_, i) => this.colorFor(i));
    this.paintLines();
    this.renderStill();
  }

  private colorFor(chipIndex: number): THREE.Color {
    return tokenColor(CRIMSON_CHIPS.has(chipIndex) ? CRIMSON_TOKEN : CURVE_TOKENS[chipIndex % CURVE_TOKENS.length]);
  }

  /** Viewport pixel → world point on the plane `z`. */
  private toWorld(x: number, y: number, z: number, width: number, height: number): THREE.Vector3 {
    const visibleHeight = 2 * Math.tan(THREE.MathUtils.degToRad(FOV) / 2) * (CAMERA_Z - z);
    const visibleWidth = visibleHeight * (width / height);
    return new THREE.Vector3(((x / width) * 2 - 1) * (visibleWidth / 2), -((y / height) * 2 - 1) * (visibleHeight / 2), z);
  }

  /**
   * Rebuild the filaments from the current layout. Rects are viewport
   * coordinates at the current scroll position; the group is then moved with
   * the page scroll (setScroll), so no rebuild is needed while scrolling.
   */
  setAnchors(anchors: FlowAnchors, scrollY: number): void {
    const width = this.renderer.domElement.clientWidth;
    const height = this.renderer.domElement.clientHeight;
    if (!width || !height || anchors.steps.length === 0) return;
    const centre = (rect: DOMRect, z: number) => this.toWorld(rect.left + rect.width / 2, rect.top + rect.height / 2, z, width, height);
    const cta = centre(anchors.cta, 0);
    const steps = anchors.steps.map((rect) => centre(rect, 0.35));

    this.tables = [];
    this.curveStep = [];
    anchors.chips.forEach((rect, i) => {
      const start = centre(rect, 0);
      const step = steps[i % steps.length];
      const mid1 = new THREE.Vector3(
        THREE.MathUtils.lerp(start.x, step.x, 0.5),
        THREE.MathUtils.lerp(start.y, step.y, 0.5) + (i % 2 === 0 ? 0.35 : -0.35),
        1.2 + (i % 3) * 0.45,
      );
      const mid2 = new THREE.Vector3(
        THREE.MathUtils.lerp(step.x, cta.x, 0.5),
        THREE.MathUtils.lerp(step.y, cta.y, 0.5),
        1.4 + (i % 2) * 0.4,
      );
      const points = new THREE.CatmullRomCurve3([start, mid1, step, mid2, cta]).getSpacedPoints(SAMPLES - 1);
      const table = new Float32Array(SAMPLES * 3);
      points.forEach((p, k) => table.set([p.x, p.y, p.z], k * 3));
      this.tables.push(table);
      this.curveStep.push(i % steps.length);
    });
    this.curveColors = this.tables.map((_, i) => this.colorFor(i));
    this.worldPerPixel = this.toWorld(0, 1, 0, width, height).distanceTo(this.toWorld(0, 0, 0, width, height));
    this.anchorScroll = scrollY;
    this.group.position.y = 0;

    // Filaments: one LineSegments draw call for all curves.
    const segments = this.tables.length * (SAMPLES - 1);
    const positions = new Float32Array(segments * 6);
    this.tables.forEach((table, c) => {
      for (let k = 0; k < SAMPLES - 1; k++) {
        positions.set(table.subarray(k * 3, k * 3 + 6), (c * (SAMPLES - 1) + k) * 6);
      }
    });
    this.lineGeometry.dispose();
    this.lineGeometry = new THREE.BufferGeometry();
    this.lineGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    this.lineGeometry.setAttribute("color", new THREE.BufferAttribute(new Float32Array(segments * 6), 3));
    (this.group.children[0] as THREE.LineSegments).geometry = this.lineGeometry;
    this.photons.forEach((photon) => (photon.curve %= this.tables.length));
    this.paintLines();
    this.renderStill();
  }

  /** Keep the filaments glued to the page while it scrolls (phones). */
  setScroll(scrollY: number): void {
    this.group.position.y = (scrollY - this.anchorScroll) * this.worldPerPixel;
    this.renderStill();
  }

  setPointer(x: number, y: number): void {
    this.pointer.x = x;
    this.pointer.y = y;
  }

  /** Brighten the paths through the step or chip in focus; dim the rest. */
  setFocus(focus: FlowFocus): void {
    this.focus = focus;
    this.paintLines();
    this.renderStill();
  }

  private curveWeight(curve: number): number {
    if (!this.focus) return 1;
    const hit = this.focus.kind === "step" ? this.curveStep[curve] === this.focus.index : curve === this.focus.index;
    return hit ? 1 : 0.3;
  }

  /** Colour toward the page background = dimmer, in both blending modes. */
  private shade(color: THREE.Color, amount: number, target: THREE.Color): void {
    target.copy(color).lerp(this.background, 1 - amount);
  }

  private paintLines(): void {
    const attribute = this.lineGeometry.getAttribute("color") as THREE.BufferAttribute | undefined;
    if (!attribute) return;
    const colour = new THREE.Color();
    this.tables.forEach((_, c) => {
      this.shade(this.curveColors[c], this.curveWeight(c), colour);
      for (let v = 0; v < (SAMPLES - 1) * 2; v++) attribute.setXYZ(c * (SAMPLES - 1) * 2 + v, colour.r, colour.g, colour.b);
    });
    attribute.needsUpdate = true;
  }

  private updatePhotons(dt: number): void {
    if (this.tables.length === 0) return;
    const positions = this.photonGeometry.getAttribute("position") as THREE.BufferAttribute;
    const colors = this.photonGeometry.getAttribute("color") as THREE.BufferAttribute;
    const colour = new THREE.Color();
    this.photons.forEach((photon, i) => {
      photon.t += photon.speed * dt;
      if (photon.t > 1) {
        photon.t -= 1;
        photon.curve = (photon.curve + 3) % this.tables.length;
      }
      const table = this.tables[photon.curve];
      const f = photon.t * (SAMPLES - 1);
      const k = Math.min(Math.floor(f), SAMPLES - 2);
      const u = f - k;
      positions.setXYZ(
        i,
        table[k * 3] + (table[k * 3 + 3] - table[k * 3]) * u,
        table[k * 3 + 1] + (table[k * 3 + 4] - table[k * 3 + 1]) * u,
        table[k * 3 + 2] + (table[k * 3 + 5] - table[k * 3 + 2]) * u,
      );
      // Photons fade in and out along their path.
      const fade = 0.45 + 0.55 * Math.sin(photon.t * Math.PI);
      this.shade(this.curveColors[photon.curve], fade * this.curveWeight(photon.curve), colour);
      colors.setXYZ(i, colour.r, colour.g, colour.b);
    });
    positions.needsUpdate = true;
    colors.needsUpdate = true;
  }

  resize(): void {
    const canvas = this.renderer.domElement;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (!width || !height) return;
    this.renderer.setSize(width, height, false);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
  }

  private draw(dt: number): void {
    const p = this.pointer;
    p.smoothX += (p.x - p.smoothX) * 0.08;
    p.smoothY += (p.y - p.smoothY) * 0.08;
    this.group.rotation.y = p.smoothX * 0.04;
    this.group.rotation.x = -p.smoothY * 0.03;
    this.updatePhotons(dt);
    this.renderer.render(this.scene, this.camera);
  }

  start(): void {
    if (this.running || this.reducedMotion) return;
    this.running = true;
    this.lastTime = performance.now();
    const loop = (now: number) => {
      if (!this.running) return;
      const dt = Math.min((now - this.lastTime) / 1000, 0.05);
      this.lastTime = now;
      this.draw(dt);
      this.frame = requestAnimationFrame(loop);
    };
    this.frame = requestAnimationFrame(loop);
  }

  stop(): void {
    this.running = false;
    cancelAnimationFrame(this.frame);
  }

  /** One frame without the loop (reduced motion, or a change while paused). */
  private renderStill(): void {
    if (this.running) return;
    // Spread the photons to their still positions once.
    if (this.reducedMotion) this.updatePhotons(0);
    this.renderer.render(this.scene, this.camera);
  }

  dispose(): void {
    this.stop();
    this.lineGeometry.dispose();
    this.photonGeometry.dispose();
    this.coreMaterial.dispose();
    this.haloMaterial.dispose();
    this.lineMaterial.dispose();
    this.texture.dispose();
    this.renderer.dispose();
  }
}
