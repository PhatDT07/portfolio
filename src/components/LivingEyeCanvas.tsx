import { useEffect, useRef } from 'react';
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Mesh,
  OrthographicCamera,
  PlaneGeometry,
  Points,
  Scene,
  ShaderMaterial,
  Vector2,
  WebGLRenderer,
} from 'three';

interface LivingEyeCanvasProps {
  isActive: boolean;
}

const EYE_VERTEX_SHADER = `
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const EYE_FRAGMENT_SHADER = `
precision highp float;

varying vec2 vUv;

uniform float uTime;
uniform float uAspect;
uniform vec2 uGaze;
uniform float uOpen;

float invSmooth(float lo, float hi, float x) {
  return 1.0 - smoothstep(lo, hi, x);
}

float upperLidY(float u, float openVal) {
  float uc = clamp(u, -1.0, 1.0);
  float base = max(0.0, 1.0 - uc * uc);
  float smile = -0.02 + 0.048 * uc * uc - 0.014 * uc;
  float arch = pow(base, 0.72) * (0.205 - 0.032 * uc);
  return smile + openVal * arch;
}

float lowerLidY(float u, float openVal) {
  float uc = clamp(u, -1.0, 1.0);
  float base = max(0.0, 1.0 - uc * uc);
  float smile = -0.02 + 0.048 * uc * uc - 0.014 * uc;
  float arch = pow(base, 0.78) * (0.145 + 0.012 * uc);
  return smile - openVal * arch;
}

float star4Mask(vec2 q, float size) {
  vec2 aq = abs(q);
  float d = (aq.x + aq.y) * 0.35 + min(aq.x, aq.y) * 2.25;
  return invSmooth(size * 0.22, size, d);
}

float taperedSegMask(vec2 p, vec2 a, vec2 b, float r0, float r1) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 0.00001), 0.0, 1.0);
  float d = length(pa - ba * h);
  float rad = mix(r0, r1, h);
  return invSmooth(max(0.0004, rad - 0.0018), rad + 0.0018, d);
}

void main() {
  vec2 p = (vUv - 0.5) * vec2(uAspect, 1.0);

  // 1. Soft Dreamy Twilight Indigo + Sakura Cheek Blush Backdrop
  float gradT = clamp(vUv.y, 0.0, 1.0);
  vec3 bgBottom = vec3(0.165, 0.149, 0.290); // #2a264a soft plum twilight
  vec3 bgMid = vec3(0.125, 0.169, 0.322);    // #202b52 serene periwinkle
  vec3 bgTop = vec3(0.082, 0.110, 0.212);    // #151c36 deep night sky
  vec3 bg = mix(bgBottom, bgMid, smoothstep(0.0, 0.52, gradT));
  bg = mix(bg, bgTop, smoothstep(0.52, 1.0, gradT));

  // Ambient soft sky glow behind the eye
  float skyGlow = exp(-dot(p * vec2(1.0, 1.35), p * vec2(1.0, 1.35)) * 6.5);
  bg += vec3(0.09, 0.16, 0.28) * skyGlow;

  // Warm pastel sakura-peach cheek blush beneath the outer lower corner
  vec2 blushPos = p - vec2(0.14, -0.235);
  float blush = exp(-dot(blushPos * vec2(1.1, 2.2), blushPos * vec2(1.1, 2.2)) * 26.0);
  bg = mix(bg, vec3(0.76, 0.42, 0.52), blush * 0.34);

  vec3 col = bg;

  // 2. Gentle Tareme-Inspired Anime Eye Geometry
  float hw = 0.355;
  float u = clamp(p.x / hw, -1.0, 1.0);
  float eps = 0.008;

  float yTop = upperLidY(u, uOpen);
  float yBot = lowerLidY(u, uOpen);

  float dTop = p.y - yTop;
  float dBot = yBot - p.y;
  float xInside = invSmooth(hw - 0.008, hw + 0.004, abs(p.x));
  float eyeInterior = invSmooth(-0.0045, 0.0045, max(dTop, dBot)) * xInside;

  // 3. Pearl Sclera + Cool Lavender Upper Eyelid Shadow + Crystal Anime Iris
  if (eyeInterior > 0.001) {
    vec3 scleraCol = vec3(1.0, 0.992, 0.976);
    float cornerPink = smoothstep(0.62, 1.0, abs(u));
    scleraCol = mix(scleraCol, vec3(0.985, 0.895, 0.92), cornerPink * 0.42);

    // Tall-oval Anime Iris (large, warm, gentle proportions)
    vec2 irisCenter = vec2(0.0, -0.008) + uGaze * vec2(0.068, 0.032);
    vec2 ip = (p - irisCenter) / vec2(0.162, 0.192);
    float r = length(ip);
    float ang = atan(ip.y + 0.00001, ip.x);

    // Subtle iris drop shadow onto sclera
    float irisShadow = invSmooth(0.96, 1.18, r) * 0.16;
    scleraCol = mix(scleraCol, vec3(0.64, 0.72, 0.92), irisShadow);

    // Crystal Jewel Iris Gradient
    float iy = ip.y;
    vec3 colTopShade = vec3(0.118, 0.176, 0.420); // deep twilight indigo
    vec3 colCerulean = vec3(0.220, 0.741, 0.973); // vibrant sky cerulean #38bdf8
    vec3 colAqua = vec3(0.180, 0.831, 0.749);     // crystal mint aqua #2dd4bf
    vec3 colGoldPool = vec3(0.992, 0.902, 0.541); // sunlit pastel gold #fde68a
    vec3 colSakura = vec3(0.984, 0.812, 0.910);   // soft sakura highlight #fbcfe8

    vec3 irisCol = mix(colCerulean, colTopShade, smoothstep(-0.08, 0.62, iy));
    irisCol = mix(irisCol, colAqua, invSmooth(-0.45, 0.15, iy) * 0.55);

    // Crisp Makoto Shinkai / KyoAni Jewel Facets & Radial Prism Lines
    float prismA = pow(0.5 + 0.5 * cos(ang * 12.0 + uTime * 0.35), 3.0);
    float prismB = pow(0.5 + 0.5 * sin(ang * 24.0 - uTime * 0.22), 4.0);
    float midBand = smoothstep(0.32, 0.48, r) * invSmooth(0.72, 0.92, r);
    float lowerBias = invSmooth(-0.55, 0.45, iy);
    irisCol += vec3(0.24, 0.42, 0.48) * prismA * midBand * (0.28 + 0.68 * lowerBias);
    irisCol += vec3(0.18, 0.26, 0.34) * prismB * midBand * 0.55;

    // Delicate inner crystal ring
    float ringHighlight = invSmooth(0.0, 0.032, abs(r - 0.60));
    irisCol = mix(irisCol, vec3(0.75, 0.93, 1.0), ringHighlight * 0.38);

    // Luminous Lower Crescent Light Pool (aqua -> sunlit gold -> pastel sakura)
    float crescentY = invSmooth(-0.62, -0.06, iy);
    float crescentR = smoothstep(0.28, 0.54, r) * invSmooth(0.76, 0.91, r);
    float crescentMask = crescentY * crescentR;
    vec3 poolTint = mix(colAqua, colGoldPool, invSmooth(-0.58, -0.18, iy) * 0.72);
    poolTint = mix(poolTint, colSakura, smoothstep(0.15, 0.68, ip.x) * 0.35);
    irisCol = mix(irisCol, poolTint, crescentMask * 0.82);

    // Crisp Deep Sapphire-Indigo Outer Iris Border
    float irisBorder = smoothstep(0.84, 0.95, r);
    irisCol = mix(irisCol, vec3(0.106, 0.153, 0.329), irisBorder);
    float irisMask = invSmooth(0.96, 1.0, r);

    // Soft Deep-Navy Oval Pupil with Sky-Cyan Halo
    vec2 pp = (p - irisCenter) / vec2(0.064, 0.084);
    float pr = length(pp);
    float pupilHalo = invSmooth(0.98, 1.42, pr);
    irisCol = mix(irisCol, vec3(0.36, 0.82, 0.98), pupilHalo * 0.28);
    float pupilMask = invSmooth(0.93, 1.03, pr);
    irisCol = mix(irisCol, vec3(0.071, 0.106, 0.239), pupilMask);

    vec3 eyeCol = mix(scleraCol, irisCol, irisMask);

    // Soft Upper Lid Cast Shadow across upper sclera & upper iris
    float upperCastDist = max(0.0, yTop - p.y);
    float lidShadow = invSmooth(0.0, 0.115 * max(uOpen, 0.18), upperCastDist);
    vec3 lidShadowTint = mix(vec3(0.76, 0.83, 0.96), vec3(0.16, 0.20, 0.44), irisMask);
    eyeCol = mix(eyeCol, lidShadowTint, lidShadow * 0.56);

    // 4. Iconic Crisp Anime Specular Catchlights & Twinkling 4-Point Stars
    // Primary large glossy upper-left oval highlight
    vec2 h1 = p - (irisCenter + vec2(-0.070, 0.078));
    float c1 = cos(-0.32);
    float s1 = sin(-0.32);
    vec2 h1Rot = vec2(c1 * h1.x - s1 * h1.y, s1 * h1.x + c1 * h1.y) / vec2(0.044, 0.031);
    float hl1 = invSmooth(0.78, 1.05, length(h1Rot));

    // Secondary lower-right pure-white gem highlight
    vec2 h2 = (p - (irisCenter + vec2(0.066, -0.074))) / vec2(0.021, 0.022);
    float hl2 = invSmooth(0.72, 1.05, length(h2));

    // Tiny upper-right sparkle dot
    vec2 h3 = (p - (irisCenter + vec2(0.064, 0.070))) / vec2(0.011, 0.011);
    float hl3 = invSmooth(0.65, 1.05, length(h3));

    // Two sharp twinkling 4-point crystal stars inside the lower crescent light pool + soft halo
    float twinkleA = 0.72 + 0.28 * sin(uTime * 2.1);
    float twinkleB = 0.68 + 0.32 * cos(uTime * 2.6 + 1.2);
    vec2 stPos1 = p - (irisCenter + vec2(-0.042, -0.098));
    vec2 stPos2 = p - (irisCenter + vec2(0.016, -0.112));
    float st1 = star4Mask(stPos1, 0.023) * twinkleA;
    float st2 = star4Mask(stPos2, 0.014) * twinkleB;
    float stGlow1 = exp(-dot(stPos1, stPos1) * 1800.0) * 0.38 * twinkleA;
    float stGlow2 = exp(-dot(stPos2, stPos2) * 2800.0) * 0.32 * twinkleB;

    float allHighlights = clamp(hl1 + hl2 + hl3, 0.0, 1.0);
    eyeCol = mix(eyeCol, vec3(1.0, 1.0, 1.0), allHighlights * 0.96);
    eyeCol += vec3(0.95, 0.92, 0.72) * stGlow1 + vec3(0.68, 0.94, 1.0) * stGlow2;
    eyeCol = mix(eyeCol, vec3(1.0, 0.985, 0.90), st1 * 0.92);
    eyeCol = mix(eyeCol, vec3(0.88, 0.98, 1.0), st2 * 0.88);

    col = mix(col, eyeCol, eyeInterior);
  }

  // 5. Crisp Tapered Anime Linework (Upper Lash, Outer Lash Flicks, Double Lid, Lower Lash, Eyebrow)
  float dyTop = (upperLidY(u + eps, uOpen) - upperLidY(u - eps, uOpen)) / (2.0 * eps * hw);
  float topPerp = abs(p.y - yTop) / sqrt(1.0 + dyTop * dyTop);
  float topTaper = invSmooth(0.78, 1.02, abs(u)) * (0.45 + 0.55 * smoothstep(-0.92, 0.35, u));
  float topWidth = mix(0.0055, 0.0155, topTaper) * xInside;
  float upperLashMask = invSmooth(max(0.0005, topWidth - 0.002), topWidth + 0.0035, topPerp) *
    invSmooth(hw - 0.002, hw + 0.012, abs(p.x));

  vec3 lashColor = vec3(0.059, 0.082, 0.196); // rich dark indigo #0f1532
  // Subtle lavender-aqua sheen along upper edge of thick lash
  float sheenBand = invSmooth(0.0, 0.004, abs((p.y - yTop) - topWidth * 0.52)) * smoothstep(-0.3, 0.7, u);
  vec3 topLashCol = mix(lashColor, vec3(0.38, 0.48, 0.78), sheenBand * 0.42 * (0.3 + 0.7 * uOpen));
  col = mix(col, topLashCol, upperLashMask);

  // Two gentle tapered wispy outer lash flicks at outer corner
  if (uOpen > 0.25) {
    float lashFade = smoothstep(0.25, 0.65, uOpen);
    vec2 w1a = vec2(hw * 0.76, upperLidY(0.76, uOpen));
    vec2 w1b = w1a + vec2(0.058, 0.032 * uOpen);
    float w1Mask = taperedSegMask(p, w1a, w1b, 0.0065, 0.001) * lashFade;

    vec2 w2a = vec2(hw * 0.90, upperLidY(0.90, uOpen));
    vec2 w2b = w2a + vec2(0.048, 0.018 * uOpen);
    float w2Mask = taperedSegMask(p, w2a, w2b, 0.0052, 0.001) * lashFade;

    col = mix(col, lashColor, clamp(w1Mask + w2Mask, 0.0, 1.0));
  }

  // Graceful Double-Eyelid Fold (Futae) above the upper lash
  float creaseY = yTop + 0.040 + 0.014 * uOpen;
  float dyCrease = dyTop;
  float creasePerp = abs(p.y - creaseY) / sqrt(1.0 + dyCrease * dyCrease);
  float creaseRange = smoothstep(-0.82, -0.52, u) * invSmooth(0.56, 0.88, u);
  float creaseMask = invSmooth(0.0008, 0.0042, creasePerp) * creaseRange;
  col = mix(col, vec3(0.46, 0.54, 0.80), creaseMask * 0.62);

  // Airy, Delicate Lower Lash Stroke across center-bottom
  float dyBot = (lowerLidY(u + eps, uOpen) - lowerLidY(u - eps, uOpen)) / (2.0 * eps * hw);
  float botPerp = abs(p.y - yBot) / sqrt(1.0 + dyBot * dyBot);
  float botRange = smoothstep(-0.68, -0.32, u) * invSmooth(0.36, 0.74, u) * smoothstep(0.15, 0.5, uOpen);
  float botMask = invSmooth(0.001, 0.0046, botPerp) * botRange;
  col = mix(col, vec3(0.16, 0.22, 0.44), botMask * 0.72);

  // Gentle Warm Curved Eyebrow Arc high above the eye
  float browU = clamp(p.x / 0.33, -1.0, 1.0);
  float browY = 0.295 - 0.055 * browU * browU + 0.012 * browU + 0.015 * uOpen;
  float browSlope = (-0.11 * browU + 0.012) / 0.33;
  float browPerp = abs(p.y - browY) / sqrt(1.0 + browSlope * browSlope);
  float browTaper = invSmooth(0.72, 1.0, abs(browU));
  float browWidth = mix(0.0025, 0.0095, browTaper);
  float browMask = invSmooth(max(0.0005, browWidth - 0.0015), browWidth + 0.003, browPerp) *
    invSmooth(0.31, 0.34, abs(p.x));
  col = mix(col, vec3(0.09, 0.13, 0.28), browMask * 0.68);

  // Subtle Soft Vignette keeping focus calmly on the eye
  float vig = invSmooth(0.32, 0.95, length((vUv - 0.5) * vec2(1.15, 1.05)));
  col *= mix(0.84, 1.0, vig);

  gl_FragColor = vec4(col, 1.0);
}
`;

const BOKEH_VERTEX_SHADER = `
uniform float uTime;
attribute float aSize;
attribute float aSpeed;
attribute float aPhase;
attribute vec3 aColor;
varying vec3 vColor;
varying float vAlpha;

void main() {
  vec3 pos = position;
  float travel = mod(pos.y + 1.15 + uTime * aSpeed, 2.3) - 1.15;
  pos.y = travel;
  pos.x += sin(uTime * 0.65 + aPhase) * 0.055;

  vColor = aColor;
  float edgeFade = smoothstep(-1.15, -0.7, travel) * (1.0 - smoothstep(0.7, 1.15, travel));
  float twinkle = 0.55 + 0.45 * sin(uTime * 1.9 + aPhase * 2.0);
  vAlpha = edgeFade * twinkle * 0.75;

  vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  gl_PointSize = aSize * (0.85 + 0.25 * twinkle);
}
`;

const BOKEH_FRAGMENT_SHADER = `
precision highp float;

varying vec3 vColor;
varying float vAlpha;

void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c) * 2.0;
  float softDisc = exp(-d * d * 4.2);
  float core = (1.0 - smoothstep(0.0, 0.45, d)) * 0.65;
  float alpha = (softDisc + core) * vAlpha;
  if (alpha < 0.01) discard;
  gl_FragColor = vec4(vColor, alpha);
}
`;

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

function easeOutCubic(t: number): number {
  const inv = 1 - clamp(t, 0, 1);
  return 1 - inv * inv * inv;
}

export function LivingEyeCanvas({ isActive }: LivingEyeCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.domElement.className = 'block w-full h-full pointer-events-none';
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new Scene();
    const camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
    camera.position.z = 2;

    const initialW = container.clientWidth || 256;
    const initialH = container.clientHeight || 280;
    renderer.setSize(initialW, initialH, false);

    // 1. Full-screen Analytical SDF Anime Eye Shader Plane
    const planeGeo = new PlaneGeometry(2, 2);
    const eyeMat = new ShaderMaterial({
      vertexShader: EYE_VERTEX_SHADER,
      fragmentShader: EYE_FRAGMENT_SHADER,
      uniforms: {
        uTime: { value: 0 },
        uAspect: { value: initialW / Math.max(1, initialH) },
        uGaze: { value: new Vector2(0, 0) },
        uOpen: { value: 1 },
      },
      depthWrite: false,
    });
    const eyeMesh = new Mesh(planeGeo, eyeMat);
    eyeMesh.position.z = 0;
    scene.add(eyeMesh);

    // 2. Three.js 3D Floating Starlight & Sakura Bokeh Particles
    const bokehCount = 34;
    const positions = new Float32Array(bokehCount * 3);
    const sizes = new Float32Array(bokehCount);
    const speeds = new Float32Array(bokehCount);
    const phases = new Float32Array(bokehCount);
    const colors = new Float32Array(bokehCount * 3);

    const palette: [number, number, number][] = [
      [0.45, 0.94, 0.88], // crystal aqua
      [0.99, 0.88, 0.56], // sunlit pastel gold
      [0.98, 0.78, 0.90], // soft sakura pink
      [0.56, 0.82, 0.99], // sky cerulean
    ];

    for (let i = 0; i < bokehCount; i++) {
      const rx = ((i * 37) % 97) / 97;
      const ry = ((i * 53) % 89) / 89;
      positions[i * 3] = (rx - 0.5) * 1.9;
      positions[i * 3 + 1] = (ry - 0.5) * 2.1;
      positions[i * 3 + 2] = 0.5;
      sizes[i] = (4.5 + (i % 4) * 2.8) * dpr;
      speeds[i] = 0.045 + (i % 5) * 0.015;
      phases[i] = i * 0.83;

      const c = palette[i % palette.length];
      colors[i * 3] = c[0];
      colors[i * 3 + 1] = c[1];
      colors[i * 3 + 2] = c[2];
    }

    const bokehGeo = new BufferGeometry();
    bokehGeo.setAttribute('position', new BufferAttribute(positions, 3));
    bokehGeo.setAttribute('aSize', new BufferAttribute(sizes, 1));
    bokehGeo.setAttribute('aSpeed', new BufferAttribute(speeds, 1));
    bokehGeo.setAttribute('aPhase', new BufferAttribute(phases, 1));
    bokehGeo.setAttribute('aColor', new BufferAttribute(colors, 3));

    const bokehMat = new ShaderMaterial({
      vertexShader: BOKEH_VERTEX_SHADER,
      fragmentShader: BOKEH_FRAGMENT_SHADER,
      uniforms: {
        uTime: { value: 0 },
      },
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
    });

    const bokehPoints = new Points(bokehGeo, bokehMat);
    scene.add(bokehPoints);

    const handleResize = () => {
      const nextW = container.clientWidth;
      const nextH = container.clientHeight;
      if (nextW > 0 && nextH > 0) {
        renderer.setSize(nextW, nextH, false);
        eyeMat.uniforms.uAspect.value = nextW / nextH;
      }
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Interactive gentle gaze + blink state
    let pointerActive = false;
    let lastPointerMove = 0;
    let pointerGx = 0;
    let pointerGy = 0;
    let idleGx = 0;
    let idleGy = 0;
    let nextIdleSwitch = performance.now() + 2000;
    let gazeX = 0;
    let gazeY = 0;

    const startTime = performance.now();
    let lastTime = startTime;
    let blinkProgress = 1;
    let nextBlinkAt = startTime + 2400;

    const handlePointerMove = (e: PointerEvent) => {
      if (!isActive) return;
      const rect = renderer.domElement.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.5;
      pointerGx = clamp((e.clientX - cx) / Math.max(rect.width * 1.25, 220), -1, 1);
      pointerGy = clamp((cy - e.clientY) / Math.max(rect.height * 1.25, 220), -1, 1);
      pointerActive = true;
      lastPointerMove = performance.now();
    };

    if (isActive && !reducedMotion) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
    }

    const renderFrame = (now: number) => {
      const dtMs = Math.min(34, Math.max(8, now - lastTime));
      lastTime = now;

      const wakeT = reducedMotion ? 1 : easeOutCubic((now - startTime) / 520);

      if (!reducedMotion && isActive) {
        if (now - lastPointerMove > 2200) {
          pointerActive = false;
        }
        if (!pointerActive && now >= nextIdleSwitch) {
          idleGx = Math.sin(now * 0.011) * 0.55;
          idleGy = Math.cos(now * 0.017) * 0.32;
          nextIdleSwitch = now + 2200 + Math.abs(Math.sin(now * 0.007)) * 1600;
        }

        const targetGx = pointerActive ? pointerGx : idleGx;
        const targetGy = pointerActive ? pointerGy : idleGy;
        const smooth = 1 - Math.exp(-0.0085 * dtMs);
        gazeX += (targetGx - gazeX) * smooth;
        gazeY += (targetGy - gazeY) * smooth;

        if (now >= nextBlinkAt && blinkProgress >= 1) {
          blinkProgress = 0;
          nextBlinkAt = now + 3800 + Math.abs(Math.sin(now * 0.029)) * 2400;
        }
        if (blinkProgress < 1) {
          blinkProgress = Math.min(1, blinkProgress + dtMs / 340);
        }
      } else {
        gazeX = 0;
        gazeY = 0;
        blinkProgress = 1;
      }

      let blinkFactor = 1;
      if (blinkProgress < 1) {
        if (blinkProgress < 0.35) {
          blinkFactor = 1 - easeOutCubic(blinkProgress / 0.35);
        } else if (blinkProgress < 0.43) {
          blinkFactor = 0.02;
        } else {
          blinkFactor = easeOutCubic((blinkProgress - 0.43) / 0.57);
        }
      }

      const openness = clamp(0.02 + 0.98 * wakeT * blinkFactor, 0.02, 1);
      const tSec = (now - startTime) * 0.001;

      eyeMat.uniforms.uTime.value = tSec;
      eyeMat.uniforms.uOpen.value = openness;
      (eyeMat.uniforms.uGaze.value as Vector2).set(gazeX, gazeY);
      bokehMat.uniforms.uTime.value = tSec;

      renderer.render(scene, camera);
    };

    if (reducedMotion || !isActive) {
      renderFrame(performance.now());
      return () => {
        resizeObserver.disconnect();
        planeGeo.dispose();
        eyeMat.dispose();
        bokehGeo.dispose();
        bokehMat.dispose();
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    }

    let rafId = 0;
    const loop = (now: number) => {
      renderFrame(now);
      rafId = window.requestAnimationFrame(loop);
    };
    rafId = window.requestAnimationFrame(loop);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      resizeObserver.disconnect();
      planeGeo.dispose();
      eyeMat.dispose();
      bokehGeo.dispose();
      bokehMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [isActive]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full pointer-events-none select-none"
      style={{ backgroundColor: '#151c36' }}
    />
  );
}
