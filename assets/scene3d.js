import {
  ACESFilmicToneMapping,
  AdditiveBlending,
  AmbientLight,
  BackSide,
  BoxGeometry,
  BufferGeometry,
  CanvasTexture,
  CatmullRomCurve3,
  CircleGeometry,
  ClampToEdgeWrapping,
  Clock,
  Color,
  ConeGeometry,
  CylinderGeometry,
  DirectionalLight,
  DodecahedronGeometry,
  DoubleSide,
  Euler,
  ExtrudeGeometry,
  Float32BufferAttribute,
  FogExp2,
  Group,
  HemisphereLight,
  InstancedMesh,
  Line,
  LineBasicMaterial,
  MathUtils,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  Points,
  PointsMaterial,
  Quaternion,
  RepeatWrapping,
  Scene,
  ShaderMaterial,
  Shape,
  SphereGeometry,
  Sprite,
  SpriteMaterial,
  SRGBColorSpace,
  TorusGeometry,
  Vector2,
  Vector3,
  WebGLRenderer
} from "./vendor/three.module.js";

const THREE = {
  ACESFilmicToneMapping,
  AdditiveBlending,
  AmbientLight,
  BackSide,
  BoxGeometry,
  BufferGeometry,
  CanvasTexture,
  CatmullRomCurve3,
  CircleGeometry,
  ClampToEdgeWrapping,
  Clock,
  Color,
  ConeGeometry,
  CylinderGeometry,
  DirectionalLight,
  DodecahedronGeometry,
  DoubleSide,
  Euler,
  ExtrudeGeometry,
  Float32BufferAttribute,
  FogExp2,
  Group,
  HemisphereLight,
  InstancedMesh,
  Line,
  LineBasicMaterial,
  MathUtils,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  Points,
  PointsMaterial,
  Quaternion,
  RepeatWrapping,
  Scene,
  ShaderMaterial,
  Shape,
  SphereGeometry,
  Sprite,
  SpriteMaterial,
  SRGBColorSpace,
  TorusGeometry,
  Vector2,
  Vector3,
  WebGLRenderer
};

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const scenes = {
  volcano: {
    skyTop: 0x4a95a3,
    skyBottom: 0xd8cba6,
    base: "#17353a",
    ink: "#fffdf4",
    muted: "#f1e6ca",
    accent: "#e8c36b",
    fog: 0x8aa69a,
    fogDensity: 0.0045,
    terrain: [0x1b3d32, 0x527255],
    peaks: [
      [-34, -96, 24, 66, 58],
      [-10, -82, 30, 55, 52],
      [15, -69, 28, 47, 46],
      [37, -56, 24, 42, 40],
      [57, -43, 18, 34, 35],
      [76, -31, 13, 25, 28]
    ],
    sun: [108, 62, -188],
    sunColor: 0xffd998,
    trees: 82,
    clouds: 58,
    trail: true,
    camera: [23, 54, 110],
    target: [6, 12, -42]
  },
  canyon: {
    skyTop: 0x71aab6,
    skyBottom: 0xd1d8cf,
    base: "#283d39",
    ink: "#fffdf4",
    muted: "#e2e4d7",
    accent: "#e1ad67",
    fog: 0x91a69b,
    fogDensity: 0.0075,
    terrain: [0x614f42, 0xc7b58e],
    peaks: [[-43, -40, 46, 29, 67], [43, -45, 52, 31, 72], [0, -118, 30, 76, 42]],
    sun: [100, 120, -180],
    sunColor: 0xfff4cf,
    water: true,
    waterShape: "river",
    waterColor: 0x5b9290,
    waterDeep: 0x1f4142,
    foamStrength: 0.29,
    waveStrength: 0.42,
    trees: 62,
    clouds: 34,
    camera: [4, 28, 66],
    target: [0, 3, -48]
  },
  dolphins: {
    skyTop: 0x698a9c,
    skyBottom: 0xd0d7d7,
    base: "#082035",
    ink: "#f7fbff",
    muted: "#d8e7ed",
    accent: "#91dcf4",
    fog: 0x3e6172,
    fogDensity: 0.006,
    terrain: [0x182c32, 0x385354],
    peaks: [[-75, -100, 23, 70, 55]],
    sun: [-100, 100, -160],
    sunColor: 0xf3ead5,
    water: true,
    waterColor: 0x16506b,
    waterDeep: 0x061c30,
    dolphins: true,
    foamStrength: 0.28,
    waveStrength: 0.72,
    clouds: 68,
    camera: [0, 9, 52],
    target: [0, 2, -36]
  },
  "black-sand": {
    skyTop: 0x68a5b5,
    skyBottom: 0xd4d5c8,
    base: "#111a1f",
    ink: "#fffaf0",
    muted: "#d2d9d7",
    accent: "#d5be84",
    fog: 0x72848a,
    fogDensity: 0.008,
    terrain: [0x141c20, 0x59666a],
    peaks: [[-60, -70, 20, 32, 40], [18, -56, 29, 28, 35], [64, -88, 23, 30, 40]],
    sun: [80, 105, -190],
    sunColor: 0xf3e8ce,
    ground: 0x060b0e,
    beach: true,
    clouds: 18,
    camera: [0, 16, 61],
    target: [0, 8, -42]
  },
  "sunset-sea": {
    skyTop: 0x35524d,
    skyBottom: 0xd8a45e,
    base: "#173c3b",
    ink: "#fff7df",
    muted: "#f0dfbc",
    accent: "#ffca70",
    fog: 0x7e8878,
    fogDensity: 0.005,
    peaks: [],
    sun: [35, 38, -150],
    sunColor: 0xffbe64,
    water: true,
    waterColor: 0x315b5b,
    waterDeep: 0x0a2428,
    foamStrength: 0.25,
    waveStrength: 0.58,
    clouds: 46,
    camera: [0, 12, 50],
    target: [0, 5, -70]
  },
  "fog-forest": {
    skyTop: 0xa69a83,
    skyBottom: 0xeadfc6,
    base: "#28251e",
    ink: "#fff9eb",
    muted: "#e9dcc4",
    accent: "#d7bb79",
    fog: 0xded4bd,
    fogDensity: 0.014,
    terrain: [0x29342a, 0x4c5039],
    peaks: [[-25, -72, 17, 55, 50]],
    sun: [80, 85, -160],
    sunColor: 0xf5dfb2,
    trees: 172,
    clouds: 58,
    camera: [0, 12, 50],
    target: [0, 10, -30]
  },
  "milky-way": {
    skyTop: 0x08162e,
    skyBottom: 0x28475c,
    base: "#08172d",
    ink: "#f3f5ff",
    muted: "#cbd7ea",
    accent: "#d7c28e",
    fog: 0x142637,
    fogDensity: 0.004,
    terrain: [0x122a35, 0x29464c],
    peaks: [[-55, -78, 22, 36, 45], [36, -105, 30, 52, 70]],
    sun: [-90, 70, -180],
    sunColor: 0xd9e7ff,
    water: true,
    waterColor: 0x213f4f,
    waterDeep: 0x06141f,
    foamStrength: 0.16,
    waveStrength: 0.34,
    stars: true,
    galaxy: true,
    trees: 30,
    camera: [0, 13, 53],
    target: [0, 15, -35]
  },
  pier: {
    skyTop: 0x486e77,
    skyBottom: 0xe4a36e,
    base: "#12323b",
    ink: "#fff8ee",
    muted: "#f1ddc4",
    accent: "#ffb75f",
    fog: 0x607e7e,
    fogDensity: 0.0055,
    peaks: [],
    sun: [-70, 36, -170],
    sunColor: 0xffb46d,
    water: true,
    waterColor: 0x4a737a,
    waterDeep: 0x172e38,
    foamStrength: 0.18,
    waveStrength: 0.46,
    pier: true,
    clouds: 34,
    camera: [0, 8, 42],
    target: [0, 7, -62]
  },
  waves: {
    skyTop: 0x1b5268,
    skyBottom: 0x6ba4b4,
    base: "#0b3346",
    ink: "#f8fdff",
    muted: "#d7edf3",
    accent: "#b7efff",
    fog: 0x3a6c7b,
    fogDensity: 0.003,
    peaks: [],
    sun: [70, 110, -100],
    sunColor: 0xf1fbff,
    water: true,
    waterColor: 0x2b6f83,
    waterDeep: 0x0a2e43,
    foamStrength: 0.68,
    waveStrength: 1.18,
    waveMode: 1,
    camera: [0, 68, 22],
    target: [0, 0, -42]
  },
  "golden-mountain": {
    skyTop: 0x527a86,
    skyBottom: 0xe7b472,
    base: "#17252b",
    ink: "#fffaef",
    muted: "#eddcc2",
    accent: "#ffc56f",
    fog: 0x7b7f73,
    fogDensity: 0.0055,
    terrain: [0x252c31, 0x6d6755],
    peaks: [[-62, -70, 17, 42, 44], [25, -64, 35, 34, 45], [82, -105, 25, 45, 54]],
    sun: [82, 42, -170],
    sunColor: 0xffba62,
    trail: true,
    trees: 38,
    clouds: 34,
    camera: [0, 11, 54],
    target: [6, 15, -35]
  },
  cabin: {
    skyTop: 0x283c34,
    skyBottom: 0x897c5d,
    base: "#111c1a",
    ink: "#fbf4dd",
    muted: "#d7ceb7",
    accent: "#d5aa63",
    fog: 0x39483f,
    fogDensity: 0.013,
    terrain: [0x101b17, 0x27372b],
    peaks: [[-50, -95, 16, 65, 60]],
    sun: [-80, 46, -190],
    sunColor: 0xd8bf8b,
    water: true,
    waterColor: 0x30483f,
    waterDeep: 0x081310,
    foamStrength: 0.12,
    waveStrength: 0.26,
    trees: 148,
    cabin: true,
    camera: [0, 8, 48],
    target: [4, 5, -24]
  },
  "golden-slope": {
    skyTop: 0x6c6f61,
    skyBottom: 0xd99d4f,
    base: "#241c14",
    ink: "#fff8e5",
    muted: "#ead8bd",
    accent: "#ffc266",
    fog: 0xc08c51,
    fogDensity: 0.018,
    terrain: [0x1b1a14, 0x5f543a],
    peaks: [[-18, -75, 32, 75, 52]],
    sun: [105, 36, -165],
    sunColor: 0xffb448,
    trees: 154,
    clouds: 64,
    camera: [0, 12, 52],
    target: [-4, 10, -35]
  },
  "forest-rays": {
    skyTop: 0x3d5d49,
    skyBottom: 0xb6a566,
    base: "#12201a",
    ink: "#fbfff4",
    muted: "#e0e8d5",
    accent: "#f0d38a",
    fog: 0x6d7960,
    fogDensity: 0.012,
    terrain: [0x101b14, 0x34442c],
    peaks: [[0, -105, 18, 95, 45]],
    sun: [-45, 95, -135],
    sunColor: 0xffe4a5,
    trees: 194,
    rays: true,
    clouds: 18,
    camera: [5, 12, 58],
    target: [0, 12, -36]
  },
  "star-trails": {
    skyTop: 0x09152d,
    skyBottom: 0x1d3b58,
    base: "#071329",
    ink: "#f7f8ff",
    muted: "#d3daeb",
    accent: "#bad8ff",
    fog: 0x112438,
    fogDensity: 0.004,
    terrain: [0x132733, 0x354e5a],
    peaks: [[-55, -80, 20, 44, 50], [35, -95, 28, 45, 58]],
    sun: [-80, 70, -200],
    sunColor: 0xd8e8ff,
    water: true,
    waterColor: 0x1b3543,
    waterDeep: 0x07151f,
    foamStrength: 0.14,
    waveStrength: 0.28,
    snow: true,
    starTrails: true,
    trees: 34,
    lights: true,
    camera: [0, 12, 53],
    target: [0, 16, -35]
  },
  "rocky-peak": {
    skyTop: 0x6092a5,
    skyBottom: 0xc7d6d4,
    base: "#14242f",
    ink: "#fbffff",
    muted: "#dfe9e9",
    accent: "#d8c196",
    fog: 0x809ba3,
    fogDensity: 0.0065,
    terrain: [0x4c5c62, 0xa6b2b0],
    peaks: [[24, -70, 36, 39, 48], [-50, -95, 24, 48, 55]],
    sun: [105, 120, -180],
    sunColor: 0xfff7db,
    snow: true,
    camera: [0, 12, 55],
    target: [5, 13, -34]
  },
  "lake-frame": {
    skyTop: 0x467f7c,
    skyBottom: 0xb7d7c7,
    base: "#0d302f",
    ink: "#fbfffb",
    muted: "#e0eadf",
    accent: "#f2d991",
    fog: 0x607c77,
    fogDensity: 0.009,
    terrain: [0x193d35, 0x4f6a52],
    peaks: [[-58, -98, 22, 58, 52]],
    sun: [85, 95, -175],
    sunColor: 0xffedc1,
    water: true,
    waterColor: 0x3b8c87,
    waterDeep: 0x0a3235,
    trees: 126,
    frameTrees: true,
    clouds: 20,
    camera: [0, 9, 49],
    target: [0, 7, -32]
  }
};

function seeded(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function color(hex) {
  return new THREE.Color(hex);
}

function hash2(x, z) {
  const value = Math.sin(x * 127.1 + z * 311.7) * 43758.5453123;
  return value - Math.floor(value);
}

function noise2(x, z) {
  const xi = Math.floor(x);
  const zi = Math.floor(z);
  const xf = x - xi;
  const zf = z - zi;
  const u = xf * xf * (3 - 2 * xf);
  const v = zf * zf * (3 - 2 * zf);
  const a = hash2(xi, zi);
  const b = hash2(xi + 1, zi);
  const c = hash2(xi, zi + 1);
  const d = hash2(xi + 1, zi + 1);
  return THREE.MathUtils.lerp(
    THREE.MathUtils.lerp(a, b, u),
    THREE.MathUtils.lerp(c, d, u),
    v
  );
}

function fbm2(x, z, octaves = 4) {
  let total = 0;
  let amplitude = 0.5;
  let frequency = 1;
  let normalizer = 0;
  for (let i = 0; i < octaves; i++) {
    total += noise2(x * frequency, z * frequency) * amplitude;
    normalizer += amplitude;
    amplitude *= 0.5;
    frequency *= 2.03;
  }
  return total / normalizer;
}

function ridgedNoise2(x, z, octaves = 4) {
  let total = 0;
  let amplitude = 0.55;
  let frequency = 1;
  let normalizer = 0;
  for (let i = 0; i < octaves; i++) {
    const ridge = 1 - Math.abs(noise2(x * frequency, z * frequency) * 2 - 1);
    total += ridge * ridge * amplitude;
    normalizer += amplitude;
    amplitude *= 0.5;
    frequency *= 2.17;
  }
  return total / normalizer;
}

function cloudTexture(seed = 1) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  const rnd = seeded(seed * 131);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let i = 0; i < 44; i++) {
    const angle = rnd() * Math.PI * 2;
    const spread = Math.pow(rnd(), 0.62);
    const x = 256 + Math.cos(angle) * spread * 215;
    const y = 128 + Math.sin(angle) * spread * 54;
    const radiusX = 22 + rnd() * 76;
    const radiusY = 12 + rnd() * 36;
    const alpha = 0.045 + rnd() * 0.12;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1, radiusY / radiusX);
    const gradient = ctx.createRadialGradient(0, 0, radiusX * 0.04, 0, 0, radiusX);
    gradient.addColorStop(0, `rgba(255,255,255,${alpha})`);
    gradient.addColorStop(0.38, `rgba(255,255,255,${alpha * 0.72})`);
    gradient.addColorStop(0.76, `rgba(255,255,255,${alpha * 0.23})`);
    gradient.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(0, 0, radiusX, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  for (let i = 0; i < 24; i++) {
    const x = 40 + rnd() * 432;
    const y = 82 + rnd() * 92;
    const radius = 24 + rnd() * 64;
    const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
    gradient.addColorStop(0, `rgba(255,255,255,${0.05 + rnd() * 0.12})`);
    gradient.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function cloudBandTexture(seed = 1) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  const image = ctx.createImageData(canvas.width, canvas.height);
  for (let y = 0; y < canvas.height; y++) {
    for (let x = 0; x < canvas.width; x++) {
      const nx = x / 72;
      const ny = y / 54;
      const shape = fbm2(nx + seed * 8.3, ny + seed * 3.7, 5);
      const detail = noise2(nx * 3.1, ny * 3.1);
      const edgeFade = Math.pow(Math.sin((y / canvas.height) * Math.PI), 0.65);
      const alpha = THREE.MathUtils.smoothstep(shape + detail * 0.1, 0.48, 0.68) * edgeFade;
      const shade = 194 + detail * 52 + shape * 16;
      const offset = (y * canvas.width + x) * 4;
      image.data[offset] = shade;
      image.data[offset + 1] = shade;
      image.data[offset + 2] = Math.min(255, shade * 1.035);
      image.data[offset + 3] = alpha * 214;
    }
  }
  ctx.putImageData(image, 0, 0);
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function starTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  const radial = ctx.createRadialGradient(32, 32, 0, 32, 32, 30);
  radial.addColorStop(0, "rgba(255,255,255,1)");
  radial.addColorStop(0.12, "rgba(255,255,255,.98)");
  radial.addColorStop(0.32, "rgba(210,228,255,.48)");
  radial.addColorStop(1, "rgba(190,214,255,0)");
  ctx.fillStyle = radial;
  ctx.fillRect(0, 0, 64, 64);
  ctx.strokeStyle = "rgba(235,244,255,.32)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(32, 5);
  ctx.lineTo(32, 59);
  ctx.moveTo(5, 32);
  ctx.lineTo(59, 32);
  ctx.stroke();
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

let sharedStar;

function sunTexture(core, glow) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  const radial = ctx.createRadialGradient(256, 256, 1, 256, 256, 254);
  radial.addColorStop(0, core);
  radial.addColorStop(0.1, core);
  radial.addColorStop(0.18, glow);
  radial.addColorStop(0.42, glow.replace(/[\d.]+\)$/, "0.08)"));
  radial.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = radial;
  ctx.fillRect(0, 0, 512, 512);
  ctx.globalCompositeOperation = "lighter";
  for (let i = 0; i < 18; i++) {
    const angle = (i / 18) * Math.PI * 2;
    const length = 80 + (i % 5) * 30;
    const ray = ctx.createLinearGradient(
      256 + Math.cos(angle) * 22,
      256 + Math.sin(angle) * 22,
      256 + Math.cos(angle) * length,
      256 + Math.sin(angle) * length
    );
    ray.addColorStop(0, "rgba(255,244,206,.2)");
    ray.addColorStop(1, "rgba(255,244,206,0)");
    ctx.strokeStyle = ray;
    ctx.lineWidth = 2 + (i % 3);
    ctx.beginPath();
    ctx.moveTo(256 + Math.cos(angle) * 22, 256 + Math.sin(angle) * 22);
    ctx.lineTo(256 + Math.cos(angle) * length, 256 + Math.sin(angle) * length);
    ctx.stroke();
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createSky(scene, config) {
  const material = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      topColor: { value: color(config.skyTop) },
      bottomColor: { value: color(config.skyBottom) },
      sunColor: { value: color(config.sunColor) },
      sunDirection: { value: new THREE.Vector3(...config.sun).normalize() }
    },
    vertexShader: `
      varying vec3 vWorldPosition;
      void main() {
        vec4 worldPosition = modelMatrix * vec4(position, 1.0);
        vWorldPosition = worldPosition.xyz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 topColor;
      uniform vec3 bottomColor;
      uniform vec3 sunColor;
      uniform vec3 sunDirection;
      varying vec3 vWorldPosition;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }

      float fbm(vec2 p) {
        float value = 0.0;
        float amplitude = 0.5;
        for (int i = 0; i < 5; i++) {
          value += noise(p) * amplitude;
          p = p * 2.03 + 13.17;
          amplitude *= 0.5;
        }
        return value;
      }

      void main() {
        vec3 direction = normalize(vWorldPosition);
        float heightMix = pow(smoothstep(-0.16, 0.88, direction.y), 0.78);
        vec3 col = mix(bottomColor, topColor, heightMix);
        float horizon = 1.0 - smoothstep(-0.02, 0.3, abs(direction.y));
        col += bottomColor * horizon * 0.08;

        float sunDot = max(dot(direction, sunDirection), 0.0);
        float halo = pow(sunDot, 7.0);
        float innerHalo = pow(sunDot, 32.0);
        float core = pow(sunDot, 120.0);
        col += sunColor * (halo * 0.1 + innerHalo * 0.18 + core * 0.72);

        vec2 cloudUv = direction.xz / max(0.16, direction.y + 0.22);
        float highCloud = fbm(cloudUv * 2.8 + vec2(4.7, 1.3));
        float thinCloud = smoothstep(0.54, 0.79, highCloud);
        thinCloud *= smoothstep(-0.02, 0.22, direction.y);
        thinCloud *= 1.0 - smoothstep(0.46, 0.84, direction.y);
        col = mix(col, bottomColor * 1.12 + vec3(0.025), thinCloud * 0.14);
        col += (hash(gl_FragCoord.xy) - 0.5) * 0.006;
        gl_FragColor = vec4(col, 1.0);
      }
    `
  });
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(540, 48, 30), material));
}

function createDistantRidges(scene, config, key) {
  if (!config.peaks?.length) return;
  const layerCount = config.snow ? 4 : 3;
  const phase = key.length * 0.19;
  for (let layer = 0; layer < layerCount; layer++) {
    const steps = 180;
    const halfWidth = 220;
    const positions = [];
    const indices = [];
    const baseY = -24 - layer * 1.8;
    const amplitude = 25 - layer * 3.8;
    for (let i = 0; i <= steps; i++) {
      const x = (i / steps - 0.5) * halfWidth * 2;
      const broad = fbm2(x * 0.017 + phase + layer * 3.1, layer * 5.3, 4);
      const ridged = ridgedNoise2(x * 0.034 + phase, layer * 7.7, 4);
      const top = -5 + broad * amplitude + ridged * amplitude * 0.42;
      positions.push(x, baseY, 0, x, top, 0);
      if (i < steps) {
        const current = i * 2;
        indices.push(current, current + 2, current + 1, current + 1, current + 2, current + 3);
      }
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geometry.setIndex(indices);
    geometry.computeVertexNormals();
    const ridgeColor = color(config.fog)
      .lerp(color(config.skyBottom), 0.34 + layer * 0.08)
      .offsetHSL(0, -0.04, -0.09 + layer * 0.016);
    const ridge = new THREE.Mesh(
      geometry,
      new THREE.MeshBasicMaterial({
        color: ridgeColor,
        transparent: true,
        opacity: 0.48 - layer * 0.075,
        depthWrite: false,
        side: THREE.DoubleSide
      })
    );
    ridge.position.set(0, 0, -228 + layer * 24);
    scene.add(ridge);
  }
}

function createStars(scene, config, key) {
  if (!config.stars && !config.starTrails) return;
  const rnd = seeded(key === "milky-way" ? 77 : 91);
  sharedStar ||= starTexture();
  const layers = config.galaxy
    ? [
        { count: 1900, size: 0.72, opacity: 0.46 },
        { count: 420, size: 1.35, opacity: 0.72 },
        { count: 54, size: 3.4, opacity: 0.88 }
      ]
    : [
        { count: 520, size: 1.1, opacity: 0.55 },
        { count: 80, size: 2.6, opacity: 0.8 }
      ];
  layers.forEach((layer, layerIndex) => {
    const positions = [];
    const colors = [];
    for (let i = 0; i < layer.count; i++) {
      let x = (rnd() - 0.5) * 330;
      let y = 18 + Math.pow(rnd(), 0.72) * 190;
      const z = -205 + rnd() * 78;
      if (config.galaxy) {
        const bandWidth = layerIndex === 2 ? 7 : 20;
        const band = (rnd() - 0.5) * bandWidth;
        x = (rnd() - 0.5) * 285;
        y = 112 + x * 0.34 + band;
      }
      positions.push(x, y, z);
      const warm = rnd() > 0.83;
      const brightness = 0.64 + rnd() * 0.36;
      colors.push(
        (warm ? 1 : 0.72) * brightness,
        (warm ? 0.88 : 0.84) * brightness,
        (warm ? 0.66 : 1) * brightness
      );
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    const material = new THREE.PointsMaterial({
      map: sharedStar,
      size: layer.size,
      transparent: true,
      opacity: layer.opacity,
      vertexColors: true,
      depthWrite: false,
      sizeAttenuation: true,
      alphaTest: 0.02
    });
    scene.add(new THREE.Points(geometry, material));
  });
}

function galaxyTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 1536;
  canvas.height = 768;
  const ctx = canvas.getContext("2d");
  const rnd = seeded(7781);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.globalCompositeOperation = "lighter";
  for (let i = 0; i < 230; i++) {
    const x = rnd() * canvas.width;
    const bandY = 390 + (x - 768) * 0.19;
    const y = bandY + (rnd() - 0.5) * (70 + rnd() * 170);
    const radius = 18 + rnd() * 115;
    const warm = rnd() > 0.72;
    const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
    gradient.addColorStop(0, warm ? "rgba(224,196,155,.11)" : "rgba(173,203,235,.11)");
    gradient.addColorStop(0.38, warm ? "rgba(193,160,128,.055)" : "rgba(143,177,218,.058)");
    gradient.addColorStop(1, "rgba(20,32,48,0)");
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  }
  for (let i = 0; i < 3300; i++) {
    const x = rnd() * canvas.width;
    const bandY = 390 + (x - 768) * 0.19;
    const y = bandY + (rnd() - 0.5) * (40 + Math.pow(rnd(), 2) * 310);
    const radius = 0.35 + Math.pow(rnd(), 4) * 2.6;
    ctx.fillStyle = `rgba(${210 + rnd() * 45},${220 + rnd() * 35},255,${0.15 + rnd() * 0.56})`;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalCompositeOperation = "source-over";
  for (let i = 0; i < 42; i++) {
    const x = 80 + rnd() * 1380;
    const y = 350 + (x - 768) * 0.19 + (rnd() - 0.5) * 92;
    const width = 60 + rnd() * 250;
    const gradient = ctx.createLinearGradient(x - width, y, x + width, y + 12);
    gradient.addColorStop(0, "rgba(4,10,20,0)");
    gradient.addColorStop(0.3, `rgba(3,8,17,${0.15 + rnd() * 0.22})`);
    gradient.addColorStop(0.7, `rgba(3,8,17,${0.12 + rnd() * 0.2})`);
    gradient.addColorStop(1, "rgba(4,10,20,0)");
    ctx.strokeStyle = gradient;
    ctx.lineWidth = 4 + rnd() * 22;
    ctx.beginPath();
    ctx.moveTo(x - width, y);
    ctx.bezierCurveTo(x - width * 0.3, y - 18, x + width * 0.25, y + 18, x + width, y + 12);
    ctx.stroke();
  }
  ctx.globalCompositeOperation = "destination-in";
  const edgeX = ctx.createLinearGradient(0, 0, canvas.width, 0);
  edgeX.addColorStop(0, "rgba(255,255,255,0)");
  edgeX.addColorStop(0.13, "rgba(255,255,255,1)");
  edgeX.addColorStop(0.87, "rgba(255,255,255,1)");
  edgeX.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = edgeX;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  const edgeY = ctx.createLinearGradient(0, 0, 0, canvas.height);
  edgeY.addColorStop(0, "rgba(255,255,255,0)");
  edgeY.addColorStop(0.16, "rgba(255,255,255,1)");
  edgeY.addColorStop(0.84, "rgba(255,255,255,1)");
  edgeY.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = edgeY;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createGalaxy(scene) {
  const material = new THREE.MeshBasicMaterial({
    map: galaxyTexture(),
    transparent: true,
    opacity: 0.78,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const band = new THREE.Mesh(new THREE.PlaneGeometry(330, 165), material);
  band.position.set(0, 128, -248);
  band.rotation.z = -0.34;
  scene.add(band);
  return band;
}

function createStarTrails(scene) {
  const group = new THREE.Group();
  for (let ring = 0; ring < 92; ring++) {
    const points = [];
    const radius = 19 + ring * 2.15;
    for (let i = 0; i <= 42; i++) {
      const angle = -2.34 + (i / 42) * (0.95 + (ring % 7) * 0.012);
      points.push(new THREE.Vector3(
        Math.cos(angle) * radius,
        72 + Math.sin(angle) * radius,
        -174 - (ring % 3) * 2.5
      ));
    }
    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    const material = new THREE.LineBasicMaterial({
      color: ring % 6 === 0 ? 0xfff0ca : 0xc8e0ff,
      transparent: true,
      opacity: 0.045 + (ring % 5) * 0.018,
      blending: THREE.AdditiveBlending
    });
    group.add(new THREE.Line(geometry, material));
  }
  scene.add(group);
}

function riverCenterAt(z) {
  const riverZ = [34, 2, -30, -58, -88, -118, -148];
  const riverX = [20, 10, 0, -11, 4, 20, 6];
  if (z >= riverZ[0] || z <= riverZ[riverZ.length - 1]) return null;
  for (let i = 0; i < riverZ.length - 1; i++) {
    const a = riverZ[i];
    const b = riverZ[i + 1];
    if (z <= a && z >= b) {
      const t = (z - a) / (b - a);
      return THREE.MathUtils.lerp(riverX[i], riverX[i + 1], t);
    }
  }
  return null;
}

function terrainHeight(x, z, config, seed) {
  const phase = seed * 0.173;
  let height = -11.5
    + (fbm2(x * 0.036 + phase, z * 0.036 - phase, 4) - 0.5) * 6.2
    + (fbm2(x * 0.011 - phase, z * 0.011 + phase, 3) - 0.5) * 7.5;
  for (const [px, pz, ph, rx, rz] of config.peaks || []) {
    const dx = (x - px) / rx;
    const dz = (z - pz) / rz;
    const distance = Math.sqrt(dx * dx + dz * dz);
    const core = Math.exp(-Math.pow(distance, 1.42) * 1.62);
    height += ph * core;
    height += ph * core * (fbm2(x * 0.075 + phase, z * 0.075, 4) - 0.5) * 0.24;
    height += ph * core * (ridgedNoise2(x * 0.12 - phase, z * 0.12 + phase, 3) - 0.38) * 0.2;
  }
  const elevation = Math.max(0, height + 10);
  const erosion = (ridgedNoise2(x * 0.22 + phase, z * 0.22, 4) - 0.48);
  const brokenRock = (fbm2(x * 0.48 - phase, z * 0.48 + phase, 3) - 0.5);
  height += erosion * Math.min(4.6, elevation * 0.055);
  height += brokenRock * Math.min(1.35, 0.18 + elevation * 0.018);
  if (config.waterShape === "river") {
    const center = riverCenterAt(z);
    if (center !== null) {
      const distance = Math.abs(x - center);
      const channel = Math.exp(-Math.pow(distance / 12.5, 2.2));
      height -= 19 * channel;
      height += Math.exp(-Math.pow((distance - 21) / 7.5, 2)) * 3.8;
    }
  }
  return height;
}

let sharedTerrainTexture;

function terrainTexture() {
  if (sharedTerrainTexture) return sharedTerrainTexture;
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  const image = ctx.createImageData(256, 256);
  for (let y = 0; y < 256; y++) {
    for (let x = 0; x < 256; x++) {
      const broad = fbm2(x * 0.055, y * 0.055, 5);
      const fine = noise2(x * 0.86, y * 0.86);
      const streak = fbm2(x * 0.12 + y * 0.01, y * 0.34, 3);
      const shade = THREE.MathUtils.clamp(
        156 + broad * 74 + streak * 28 + (fine - 0.5) * 28,
        98,
        248
      );
      const offset = (y * 256 + x) * 4;
      image.data[offset] = shade;
      image.data[offset + 1] = shade * 0.98;
      image.data[offset + 2] = shade * 0.94;
      image.data[offset + 3] = 255;
    }
  }
  ctx.putImageData(image, 0, 0);
  sharedTerrainTexture = new THREE.CanvasTexture(canvas);
  sharedTerrainTexture.wrapS = THREE.RepeatWrapping;
  sharedTerrainTexture.wrapT = THREE.RepeatWrapping;
  sharedTerrainTexture.repeat.set(11, 8);
  sharedTerrainTexture.colorSpace = THREE.SRGBColorSpace;
  return sharedTerrainTexture;
}

function createTerrain(scene, config, key) {
  if (!config.peaks?.length) {
    if (!config.water) {
      const floor = new THREE.Mesh(
        new THREE.PlaneGeometry(280, 205, 64, 48),
        new THREE.MeshStandardMaterial({
          color: config.ground || config.base,
          map: terrainTexture(),
          roughness: 1
        })
      );
      floor.rotation.x = -Math.PI / 2;
      floor.position.set(0, -10, -35);
      scene.add(floor);
    }
    return;
  }

  const mobile = window.innerWidth < 720;
  const geometry = new THREE.PlaneGeometry(290, 205, mobile ? 112 : 176, mobile ? 78 : 124);
  geometry.rotateX(-Math.PI / 2);
  geometry.translate(0, 0, -50);
  const positions = geometry.attributes.position;
  const colors = [];
  const low = color(config.terrain[0]);
  const high = color(config.terrain[1]);
  const rock = color(config.rock || (config.snow ? 0x758187 : 0x4b4840));
  const snow = color(0xe9efed);
  let maxHeight = 0;
  for (let i = 0; i < positions.count; i++) {
    const h = terrainHeight(positions.getX(i), positions.getZ(i), config, key.length + 4);
    positions.setY(i, h);
    maxHeight = Math.max(maxHeight, h);
  }
  for (let i = 0; i < positions.count; i++) {
    const x = positions.getX(i);
    const z = positions.getZ(i);
    const h = positions.getY(i);
    const amount = THREE.MathUtils.clamp((h + 8) / (maxHeight + 8), 0, 1);
    const vertexColor = low.clone().lerp(high, amount);
    const slopeX = terrainHeight(x + 1.25, z, config, key.length + 4) - h;
    const slopeZ = terrainHeight(x, z + 1.25, config, key.length + 4) - h;
    const slope = Math.sqrt(slopeX * slopeX + slopeZ * slopeZ);
    const rockMix = THREE.MathUtils.smoothstep(0.24, 0.95, slope)
      * THREE.MathUtils.smoothstep(0.34, 0.78, amount);
    vertexColor.lerp(rock, rockMix * 0.82);
    const strata = fbm2(x * 0.28, z * 0.28, 3);
    vertexColor.offsetHSL(
      (strata - 0.5) * 0.025,
      (strata - 0.5) * 0.08,
      (strata - 0.5) * 0.075
    );
    if (config.snow && h > maxHeight * 0.55) {
      const snowMix = THREE.MathUtils.clamp((h - maxHeight * 0.55) / 9, 0, 0.97)
        * (1 - THREE.MathUtils.smoothstep(0.7, 1.35, slope) * 0.28);
      vertexColor.lerp(snow, snowMix);
    }
    colors.push(vertexColor.r, vertexColor.g, vertexColor.b);
  }
  geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  geometry.computeVertexNormals();
  const terrainMaterial = new THREE.MeshStandardMaterial({
    vertexColors: true,
    map: terrainTexture(),
    roughness: 0.96,
    metalness: 0.01
  });
  terrainMaterial.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace(
        "#include <common>",
        "#include <common>\nvarying vec3 vTerrainWorld;"
      )
      .replace(
        "#include <worldpos_vertex>",
        "#include <worldpos_vertex>\nvTerrainWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;"
      );
    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
        varying vec3 vTerrainWorld;
        float terrainHash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }
        float terrainNoise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(terrainHash(i), terrainHash(i + vec2(1.0, 0.0)), f.x),
            mix(terrainHash(i + vec2(0.0, 1.0)), terrainHash(i + vec2(1.0, 1.0)), f.x),
            f.y
          );
        }`
      )
      .replace(
        "#include <color_fragment>",
        `#include <color_fragment>
        float terrainGrain = terrainNoise(vTerrainWorld.xz * 1.45);
        float terrainBroad = terrainNoise(vTerrainWorld.xz * 0.23 + 8.0);
        float strataWave = sin(vTerrainWorld.y * 2.5 + terrainBroad * 13.0);
        float strata = smoothstep(-0.52, 0.92, strataWave);
        float scree = smoothstep(0.57, 0.88, terrainNoise(vTerrainWorld.xz * 0.58 + 17.0));
        diffuseColor.rgb *= mix(0.83, 1.08, strata * 0.48 + terrainGrain * 0.52);
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.12, 1.05, 0.91), scree * 0.18);
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.88, 0.95, 0.88), terrainGrain * 0.09);`
      );
  };
  terrainMaterial.customProgramCacheKey = () => `terrain-detail-${key}`;
  scene.add(new THREE.Mesh(geometry, terrainMaterial));
  createRockField(scene, config, key);
}

function createRockField(scene, config, key) {
  const count = config.snow ? 150 : config.water ? 56 : 105;
  const rnd = seeded(620 + key.length * 13);
  const geometry = new THREE.DodecahedronGeometry(1, 0);
  const material = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1 });
  const rocks = new THREE.InstancedMesh(geometry, material, count);
  const matrix = new THREE.Matrix4();
  const quaternion = new THREE.Quaternion();
  const scale = new THREE.Vector3();
  const position = new THREE.Vector3();
  const rockColor = new THREE.Color();
  const high = color(config.terrain[1]);
  let placed = 0;
  for (let attempt = 0; attempt < count * 5 && placed < count; attempt++) {
    const x = (rnd() - 0.5) * 170;
    const z = -18 - rnd() * 108;
    const h = terrainHeight(x, z, config, key.length + 4);
    if (h < -4 || h > 86) continue;
    if (config.water && Math.abs(x) < 16 && z > -72) continue;
    const size = 0.25 + Math.pow(rnd(), 2.1) * 2.4;
    position.set(x, h + size * 0.22, z);
    quaternion.setFromEuler(new THREE.Euler(rnd() * 0.8, rnd() * Math.PI, rnd() * 0.45));
    scale.set(size * (0.65 + rnd() * 1.1), size * (0.45 + rnd() * 0.65), size * (0.55 + rnd()));
    matrix.compose(position, quaternion, scale);
    rocks.setMatrixAt(placed, matrix);
    rockColor.copy(high).lerp(new THREE.Color(0x393a35), 0.54 + rnd() * 0.34);
    rockColor.offsetHSL(0, 0, (rnd() - 0.5) * 0.08);
    rocks.setColorAt(placed, rockColor);
    placed++;
  }
  rocks.count = placed;
  rocks.instanceMatrix.needsUpdate = true;
  if (rocks.instanceColor) rocks.instanceColor.needsUpdate = true;
  scene.add(rocks);
}

function createSnowPatches(scene, config, key) {
  if (!config.snow) return;
  const count = 340;
  const rnd = seeded(915 + key.length * 7);
  const geometry = new THREE.CircleGeometry(1, 9);
  geometry.rotateX(-Math.PI / 2);
  const material = new THREE.MeshStandardMaterial({
    color: 0xf2f5f1,
    roughness: 0.88,
    transparent: true,
    opacity: 0.62,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const patches = new THREE.InstancedMesh(geometry, material, count);
  const matrix = new THREE.Matrix4();
  const quaternion = new THREE.Quaternion();
  const up = new THREE.Vector3(0, 1, 0);
  const normal = new THREE.Vector3();
  const scale = new THREE.Vector3();
  const position = new THREE.Vector3();
  let placed = 0;
  for (let attempt = 0; attempt < count * 6 && placed < count; attempt++) {
    const x = (rnd() - 0.5) * 155;
    const z = -20 - rnd() * 105;
    const h = terrainHeight(x, z, config, key.length + 4);
    if (h < 18) continue;
    const dx = terrainHeight(x + 1.2, z, config, key.length + 4) - h;
    const dz = terrainHeight(x, z + 1.2, config, key.length + 4) - h;
    normal.set(-dx, 1.2, -dz).normalize();
    quaternion.setFromUnitVectors(up, normal);
    const size = 0.16 + Math.pow(rnd(), 3.2) * 1.35;
    position.set(x, h + 0.1, z);
    scale.set(size * (0.75 + rnd() * 1.5), 1, size * (0.35 + rnd() * 1.1));
    matrix.compose(position, quaternion, scale);
    patches.setMatrixAt(placed, matrix);
    placed++;
  }
  patches.count = placed;
  patches.instanceMatrix.needsUpdate = true;
  scene.add(patches);
}

function createDuneDetail(scene, config, key) {
  if (!config.beach) return;
  const rnd = seeded(1017);
  const rippleMaterial = new THREE.LineBasicMaterial({
    color: 0x9ba6a3,
    transparent: true,
    opacity: 0.19,
    depthWrite: false
  });
  for (let lineIndex = 0; lineIndex < 115; lineIndex++) {
    const z = 28 - rnd() * 88;
    const startX = -78 + rnd() * 156;
    const points = [];
    for (let i = 0; i <= 18; i++) {
      const x = startX + i * (0.65 + rnd() * 0.3);
      const waveZ = z + Math.sin(i * 0.72 + lineIndex) * 0.75 + (rnd() - 0.5) * 0.22;
      const y = terrainHeight(x, waveZ, config, key.length + 4) + 0.08;
      points.push(new THREE.Vector3(x, y, waveZ));
    }
    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    scene.add(new THREE.Line(geometry, rippleMaterial));
  }
  const grassGeometry = new THREE.ConeGeometry(0.07, 0.9, 4);
  const grassMaterial = new THREE.MeshStandardMaterial({ color: 0x8c7546, roughness: 1 });
  const grass = new THREE.InstancedMesh(grassGeometry, grassMaterial, 230);
  const matrix = new THREE.Matrix4();
  const quaternion = new THREE.Quaternion();
  const scale = new THREE.Vector3();
  const position = new THREE.Vector3();
  let placed = 0;
  for (let attempt = 0; attempt < 900 && placed < 230; attempt++) {
    const x = (rnd() - 0.5) * 130;
    const z = -7 - rnd() * 60;
    const y = terrainHeight(x, z, config, key.length + 4);
    if (y < -6.5) continue;
    position.set(x, y + 0.36, z);
    quaternion.setFromEuler(new THREE.Euler((rnd() - 0.5) * 0.5, rnd() * Math.PI, (rnd() - 0.5) * 0.45));
    scale.set(0.5 + rnd() * 1.8, 0.35 + rnd() * 1.7, 0.5 + rnd() * 1.8);
    matrix.compose(position, quaternion, scale);
    grass.setMatrixAt(placed, matrix);
    placed++;
  }
  grass.count = placed;
  grass.instanceMatrix.needsUpdate = true;
  const surf = new THREE.Mesh(
    new THREE.PlaneGeometry(250, 11),
    new THREE.MeshBasicMaterial({
      color: 0xa9d4d8,
      transparent: true,
      opacity: 0.13,
      depthWrite: false,
      side: THREE.DoubleSide
    })
  );
  surf.rotation.x = -Math.PI / 2;
  surf.position.set(0, -5.9, -96);
  scene.add(grass, surf);
}

function createWater(scene, config) {
  if (!config.water) return null;
  const uniforms = {
    uTime: { value: 0 },
    uShallow: { value: color(config.waterColor) },
    uDeep: { value: color(config.waterDeep) },
    uFoam: { value: color(config.accent).lerp(new THREE.Color("#ffffff"), 0.76) },
    uSky: { value: color(config.skyBottom) },
    uSun: { value: color(config.sunColor) },
    uSunDirection: { value: new THREE.Vector3(...config.sun).normalize() },
    uCamera: { value: new THREE.Vector3() },
    uFoamStrength: { value: config.foamStrength || 0.18 },
    uWaveStrength: { value: config.waveStrength || 0.48 },
    uWaveMode: { value: config.waveMode || 0 }
  };
  const material = new THREE.ShaderMaterial({
    transparent: true,
    uniforms,
    vertexShader: `
      uniform float uTime;
      uniform float uWaveStrength;
      varying vec2 vUv;
      varying float vWave;
      varying vec3 vWorldPosition;
      void main() {
        vUv = uv;
        vec3 p = position;
        float wave = sin(p.x * 0.135 + uTime * 0.72) * 0.22;
        wave += cos(p.z * 0.174 - uTime * 0.49) * 0.16;
        wave += sin((p.x + p.z) * 0.071 + uTime * 0.31) * 0.13;
        wave += cos((p.x - p.z) * 0.34 - uTime * 1.08) * 0.035;
        wave *= uWaveStrength;
        p.y += wave;
        vWave = wave;
        vec4 world = modelMatrix * vec4(p, 1.0);
        vWorldPosition = world.xyz;
        gl_Position = projectionMatrix * viewMatrix * world;
      }
    `,
    fragmentShader: `
      uniform vec3 uShallow;
      uniform vec3 uDeep;
      uniform vec3 uFoam;
      uniform vec3 uSky;
      uniform vec3 uSun;
      uniform vec3 uSunDirection;
      uniform vec3 uCamera;
      uniform float uTime;
      uniform float uFoamStrength;
      uniform float uWaveStrength;
      uniform float uWaveMode;
      varying vec2 vUv;
      varying float vWave;
      varying vec3 vWorldPosition;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }

      float fbm(vec2 p) {
        float value = 0.0;
        float amplitude = 0.55;
        for (int i = 0; i < 5; i++) {
          value += noise(p) * amplitude;
          p = p * 2.07 + vec2(7.2, 3.8);
          amplitude *= 0.48;
        }
        return value;
      }

      void main() {
        vec2 flow = vec2(uTime * 0.016, -uTime * 0.009);
        vec2 point = vWorldPosition.xz;
        float broad = fbm(point * 0.055 + flow);
        float ripples = fbm(point * 0.36 - flow * 3.8);
        float fineRipples = fbm(point * 0.64 + flow * 5.6);
        float depthMix = smoothstep(-0.8, 1.0, vUv.y * 0.8 + broad * 0.32);
        vec3 col = mix(uDeep, uShallow, depthMix);

        vec3 viewDirection = normalize(uCamera - vWorldPosition);
        float fresnel = pow(1.0 - max(viewDirection.y, 0.0), 2.5);
        col = mix(col, uSky, fresnel * 0.2);

        float crest = smoothstep(0.48, 0.82, broad * 0.58 + ripples * 0.42);
        float broken = smoothstep(0.5, 0.76, ripples) * (1.0 - smoothstep(0.78, 0.96, ripples));
        float foam = crest * (0.14 + broken * 0.86);
        foam *= 0.6 + smoothstep(0.08, 0.85, vUv.y) * 0.4;
        foam *= 0.55 + uFoamStrength * 2.2;
        col = mix(col, uFoam, clamp(foam * uFoamStrength, 0.0, 0.63));

        if (uWaveMode > 0.5) {
          float phase = point.x * 0.095 + point.y * 0.145 + broad * 3.6 + uTime * 0.18;
          float swell = pow(clamp(sin(phase) * 0.5 + 0.5, 0.0, 1.0), 7.0);
          float capNoise = fbm(point * 0.13 + vec2(uTime * 0.025, -uTime * 0.018));
          float waveLine = pow(clamp(sin(phase) * 0.5 + 0.5, 0.0, 1.0), 34.0);
          float capBreak = smoothstep(0.46, 0.69, fbm(point * 0.24 + flow * 1.8));
          float cap = smoothstep(0.24, 0.74, waveLine) * capBreak;
          cap += smoothstep(0.75, 0.84, fbm(point * 0.48 - flow * 2.3)) * 0.13;
          col = mix(col, uDeep, (1.0 - swell) * 0.32);
          col = mix(col, mix(uDeep, uShallow, swell * 0.82), 0.7);
          col = mix(col, uFoam, clamp(cap * uFoamStrength * 0.92, 0.0, 0.58));
        }

        vec2 reflectionPoint = normalize(vec2(uSunDirection.x, uSunDirection.z) + vec2(0.001));
        float sunLane = 1.0 - smoothstep(0.0, 0.23, abs(dot(normalize(point), reflectionPoint)));
        float sparkle = pow(fineRipples, 10.0) + pow(1.0 - fineRipples, 18.0) * 0.28;
        sparkle *= 0.38 + sunLane * 0.9;
        col += uSun * sparkle * mix(0.19, 0.08, uWaveMode);

        float horizonHaze = smoothstep(0.52, 1.0, vUv.y);
        col = mix(col, uSky, horizonHaze * 0.2);
        col += (hash(gl_FragCoord.xy) - 0.5) * 0.012;
        gl_FragColor = vec4(col, 0.95);
      }
    `
  });
  const mobile = window.innerWidth < 720;
  let geometry;
  if (config.waterShape === "river") {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(20, 0, 34),
      new THREE.Vector3(10, 0, 2),
      new THREE.Vector3(0, 0, -30),
      new THREE.Vector3(-11, 0, -58),
      new THREE.Vector3(4, 0, -88),
      new THREE.Vector3(20, 0, -118),
      new THREE.Vector3(6, 0, -148)
    ]);
    const steps = mobile ? 110 : 180;
    const positions = [];
    const uvs = [];
    const indices = [];
    const tangent = new THREE.Vector3();
    const side = new THREE.Vector3();
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const point = curve.getPoint(t);
      curve.getTangent(t, tangent);
      side.set(-tangent.z, 0, tangent.x).normalize();
      const width = 7.2 + Math.sin(t * Math.PI * 5.2) * 1.5 + t * 2.4;
      positions.push(
        point.x + side.x * width, 0, point.z + side.z * width,
        point.x - side.x * width, 0, point.z - side.z * width
      );
      uvs.push(0, t, 1, t);
      if (i < steps) {
        const base = i * 2;
        indices.push(base, base + 2, base + 1, base + 1, base + 2, base + 3);
      }
    }
    geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    geometry.setIndex(indices);
    geometry.computeVertexNormals();
  } else {
    geometry = new THREE.PlaneGeometry(310, 220, mobile ? 76 : 132, mobile ? 54 : 92);
    geometry.rotateX(-Math.PI / 2);
  }
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(0, config.waterShape === "river" ? -6.5 : -7.3, config.waterShape === "river" ? 0 : -30);
  scene.add(mesh);
  uniforms.uCamera.value.set(...config.camera);
  return uniforms;
}

function coniferGeometry() {
  const rings = [
    [0, 0.13],
    [0.55, 0.38],
    [0.75, 1.28],
    [1.12, 1.02],
    [1.55, 1.58],
    [2.24, 0.91],
    [2.75, 1.35],
    [3.58, 0.68],
    [4.05, 0.98],
    [5.08, 0.37],
    [5.42, 0.46],
    [6.12, 0]
  ];
  const sides = 10;
  const vertices = [];
  const indices = [];
  for (let ringIndex = 0; ringIndex < rings.length; ringIndex++) {
    const [y, radius] = rings[ringIndex];
    for (let side = 0; side < sides; side++) {
      const angle = (side / sides) * Math.PI * 2;
      const irregularity = 0.84 + hash2(ringIndex * 9.1, side * 13.7) * 0.26;
      vertices.push(
        Math.cos(angle) * radius * irregularity,
        y,
        Math.sin(angle) * radius * irregularity
      );
    }
  }
  for (let ringIndex = 0; ringIndex < rings.length - 1; ringIndex++) {
    for (let side = 0; side < sides; side++) {
      const next = (side + 1) % sides;
      const lower = ringIndex * sides;
      const upper = (ringIndex + 1) * sides;
      indices.push(lower + side, upper + side, lower + next);
      indices.push(lower + next, upper + side, upper + next);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(vertices, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function createTrees(scene, config) {
  const count = config.trees || 0;
  if (!count) return;
  const rnd = seeded(136 + count);
  const canopyGeometry = coniferGeometry();
  const trunk = new THREE.CylinderGeometry(0.08, 0.2, 2.35, 7);
  const foliage = new THREE.InstancedMesh(
    canopyGeometry,
    new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1 }),
    count
  );
  const trunks = new THREE.InstancedMesh(
    trunk,
    new THREE.MeshStandardMaterial({ color: 0x211712, roughness: 1 }),
    count
  );
  const matrix = new THREE.Matrix4();
  const quaternion = new THREE.Quaternion();
  const scale = new THREE.Vector3();
  const position = new THREE.Vector3();
  const treeColor = new THREE.Color();
  const lowTone = color(config.terrain[0]);
  let placed = 0;
  for (let attempt = 0; attempt < count * 7 && placed < count; attempt++) {
    const x = (rnd() - 0.5) * 136;
    const z = -8 - rnd() * 92;
    if (config.water && Math.abs(x) < 15 && z > -66) continue;
    const base = terrainHeight(x, z, config, count + 4);
    if (base < -7.8) continue;
    const height = 3.2 + rnd() * (config.frameTrees ? 15 : 8.5);
    const width = 0.56 + rnd() * 0.78;
    position.set(x, base, z);
    scale.set(width, height / 6.12, width);
    matrix.compose(position, quaternion, scale);
    foliage.setMatrixAt(placed, matrix);
    treeColor.copy(lowTone);
    if (rnd() > 0.86) treeColor.lerp(new THREE.Color(config.accent), 0.22);
    treeColor.offsetHSL((rnd() - 0.5) * 0.025, (rnd() - 0.5) * 0.08, (rnd() - 0.5) * 0.07);
    foliage.setColorAt(placed, treeColor);
    position.set(x, base + 0.86 * (height / 6.12), z);
    scale.set(width * 0.9, 0.72 + rnd() * 0.45, width * 0.9);
    matrix.compose(position, quaternion, scale);
    trunks.setMatrixAt(placed, matrix);
    placed++;
  }
  foliage.count = placed;
  trunks.count = placed;
  foliage.instanceMatrix.needsUpdate = true;
  trunks.instanceMatrix.needsUpdate = true;
  if (foliage.instanceColor) foliage.instanceColor.needsUpdate = true;
  scene.add(trunks, foliage);
}

function createLandmarkTrees(scene, config, key) {
  if (!["fog-forest", "forest-rays"].includes(key)) return;
  const rnd = seeded(key === "fog-forest" ? 519 : 733);
  const geometry = coniferGeometry();
  const trunkGeometry = new THREE.CylinderGeometry(0.11, 0.3, 3.2, 7);
  const foliageMaterial = new THREE.MeshStandardMaterial({ color: config.terrain[0], roughness: 1 });
  const trunkMaterial = new THREE.MeshStandardMaterial({ color: 0x1a1511, roughness: 1 });
  const landmarks = key === "fog-forest"
    ? [
        [-15, -31, 4.8, 3.1],
        [-5, -36, 5.9, 3.8],
        [7, -42, 4.2, 2.8],
        [17, -34, 3.2, 2.3]
      ]
    : [
        [-20, -28, 4.3, 2.8],
        [9, -37, 5.2, 3.3],
        [22, -44, 3.8, 2.5]
      ];
  landmarks.forEach(([x, z, width, heightScale], index) => {
    const base = terrainHeight(x, z, config, key.length + 4);
    const foliage = new THREE.Mesh(geometry, foliageMaterial.clone());
    foliage.position.set(x, base, z);
    foliage.scale.set(width, heightScale * (0.9 + rnd() * 0.18), width);
    foliage.rotation.y = rnd() * Math.PI;
    const trunk = new THREE.Mesh(trunkGeometry, trunkMaterial);
    trunk.position.set(x, base + heightScale * 0.16, z);
    trunk.scale.set(width * 0.7, heightScale * 0.25, width * 0.7);
    scene.add(foliage, trunk);
    if (index === 2 && key === "fog-forest") {
      const amber = new THREE.Mesh(
        geometry,
        new THREE.MeshStandardMaterial({ color: 0x7b6733, roughness: 1 })
      );
      amber.position.set(x + 4.4, base + 1.2, z + 2.5);
      amber.scale.set(width * 0.74, heightScale * 0.58, width * 0.74);
      amber.rotation.y = 0.6;
      scene.add(amber);
    }
  });
  const broadleaf = new THREE.Mesh(
    new THREE.PlaneGeometry(17, 23),
    new THREE.MeshBasicMaterial({
      map: branchPainting("broadleaf", 920),
      transparent: true,
      opacity: 0.52,
      depthWrite: false,
      side: THREE.DoubleSide,
      alphaTest: 0.015
    })
  );
  broadleaf.position.set(key === "fog-forest" ? 3 : -1, 1.8, key === "fog-forest" ? -25 : -20);
  broadleaf.scale.set(key === "fog-forest" ? 0.68 : 0.52, key === "fog-forest" ? 0.73 : 0.48, 1);
  scene.add(broadleaf);
}

function singleTreeTexture(kind, seed) {
  const canvas = document.createElement("canvas");
  canvas.width = 768;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d");
  const rnd = seeded(seed);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  const trunkGradient = ctx.createLinearGradient(320, 0, 430, 0);
  trunkGradient.addColorStop(0, "rgba(18,20,17,.96)");
  trunkGradient.addColorStop(0.48, "rgba(54,43,31,.92)");
  trunkGradient.addColorStop(1, "rgba(13,16,14,.96)");
  ctx.fillStyle = trunkGradient;
  ctx.beginPath();
  ctx.moveTo(345, 1024);
  ctx.lineTo(420, 1024);
  ctx.lineTo(399, 175);
  ctx.lineTo(371, 175);
  ctx.closePath();
  ctx.fill();

  function needleStrokes(x, y, angle, length, count) {
    for (let i = 0; i < count; i++) {
      const t = i / count;
      const px = x + Math.cos(angle) * length * t;
      const py = y + Math.sin(angle) * length * t;
      for (const side of [-1, 1]) {
        const a = angle + side * (0.48 + rnd() * 0.42);
        const l = 7 + rnd() * 20;
        ctx.strokeStyle = rnd() > 0.76 ? "rgba(68,78,53,.58)" : "rgba(20,31,23,.7)";
        ctx.lineWidth = 0.65 + rnd() * 1.4;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(px + Math.cos(a) * l, py + Math.sin(a) * l + rnd() * 5);
        ctx.stroke();
      }
    }
  }

  if (kind === "conifer") {
    const tiers = 19;
    for (let i = 0; i < tiers; i++) {
      const t = i / (tiers - 1);
      const y = 875 - t * 690;
      const span = (205 - t * 177) * (0.82 + rnd() * 0.2);
      for (const side of [-1, 1]) {
        const endX = 386 + side * span;
        const endY = y - 18 + rnd() * 38;
        ctx.strokeStyle = "rgba(18,27,20,.82)";
        ctx.lineWidth = 4.8 - t * 3.2;
        ctx.beginPath();
        ctx.moveTo(386, y);
        ctx.quadraticCurveTo(386 + side * span * 0.54, y - 15, endX, endY);
        ctx.stroke();
        needleStrokes(386 + side * span * 0.14, y - 3, side > 0 ? 0.04 : Math.PI - 0.04, span * 0.78, 18);
      }
    }
    for (let i = 0; i < 7; i++) {
      const y = 220 + i * 28;
      const span = 20 - i * 2;
      ctx.strokeStyle = "rgba(18,27,20,.72)";
      ctx.beginPath();
      ctx.moveTo(386, y + 20);
      ctx.lineTo(386 - span * 0.55, y);
      ctx.moveTo(386, y + 20);
      ctx.lineTo(386 + span * 0.55, y);
      ctx.stroke();
    }
  } else {
    function limbs(x, y, angle, length, width, depth) {
      const ex = x + Math.cos(angle) * length;
      const ey = y + Math.sin(angle) * length;
      ctx.strokeStyle = "rgba(18,20,17,.86)";
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + Math.cos(angle + 0.2) * length * 0.52, y + Math.sin(angle + 0.2) * length * 0.52, ex, ey);
      ctx.stroke();
      if (depth === 0) {
        for (let i = 0; i < 18; i++) {
          const a = rnd() * Math.PI * 2;
          const r = Math.pow(rnd(), 0.6) * (22 + rnd() * 46);
          ctx.save();
          ctx.translate(ex + Math.cos(a) * r, ey + Math.sin(a) * r);
          ctx.rotate(rnd() * Math.PI);
          ctx.fillStyle = rnd() > 0.75 ? "rgba(161,128,62,.58)" : "rgba(38,55,33,.62)";
          ctx.beginPath();
          ctx.ellipse(0, 0, 4 + rnd() * 10, 2 + rnd() * 5, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
        return;
      }
      limbs(ex, ey, angle - 0.47 - rnd() * 0.2, length * 0.66, width * 0.62, depth - 1);
      limbs(ex, ey, angle + 0.42 + rnd() * 0.24, length * 0.62, width * 0.58, depth - 1);
    }
    limbs(386, 450, -1.56, 230, 23, 5);
    limbs(386, 560, -2.05, 180, 18, 4);
    limbs(386, 610, -0.95, 195, 19, 4);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createForestTreeCards(scene, config, key) {
  if (!["fog-forest", "forest-rays"].includes(key)) return;
  const isFog = key === "fog-forest";
  const cards = isFog
    ? [
        [-21, -15, 12, 19, 0.48, "conifer"],
        [-7, -24, 18, 29, 0.7, "conifer"],
        [7, -34, 23, 37, 0.66, "broadleaf"],
        [22, -25, 12, 20, 0.54, "conifer"],
        [31, -42, 10, 17, 0.38, "conifer"]
      ]
    : [
        [-28, -10, 13, 24, 0.4, "conifer"],
        [-16, -18, 15, 30, 0.53, "conifer"],
        [-5, -29, 19, 37, 0.64, "conifer"],
        [6, -17, 12, 23, 0.46, "broadleaf"],
        [15, -33, 20, 39, 0.62, "conifer"],
        [28, -22, 13, 25, 0.46, "broadleaf"]
      ];
  cards.forEach(([x, z, width, height, opacity, kind], index) => {
    const texture = singleTreeTexture(kind, 630 + index * 71 + key.length);
    const card = new THREE.Mesh(
      new THREE.PlaneGeometry(width, height),
      new THREE.MeshBasicMaterial({
        map: texture,
        transparent: true,
        opacity,
        depthWrite: false,
        side: THREE.DoubleSide,
        alphaTest: 0.012
      })
    );
    card.position.set(x, terrainHeight(x, z, config, key.length + 4) + height * 0.47, z);
    scene.add(card);
  });
}

let sharedClouds;
function createClouds(scene, config, key) {
  if (!config.clouds) return [];
  sharedClouds ||= [cloudTexture(1), cloudTexture(2), cloudTexture(3)];
  const rnd = seeded(410 + config.clouds);
  const clouds = [];
  const denseMist = config.fogDensity > 0.016;
  const count = Math.round(config.clouds * (denseMist ? 1.1 : 1.5));
  for (let i = 0; i < count; i++) {
    const mist = denseMist || i % 4 === 0;
    const material = new THREE.SpriteMaterial({
      map: sharedClouds[i % sharedClouds.length],
      color: i % 9 === 0 ? config.skyBottom : 0xffffff,
      transparent: true,
      opacity: denseMist
        ? 0.12 + rnd() * 0.16
        : mist ? 0.26 + rnd() * 0.25 : 0.11 + rnd() * 0.14,
      depthWrite: false,
      depthTest: true
    });
    const sprite = new THREE.Sprite(material);
    if (mist) {
      if (key === "volcano") {
        sprite.position.set(
          -92 + rnd() * 150,
          -3 + rnd() * 24,
          -110 + rnd() * 108
        );
      } else {
        sprite.position.set(
          (rnd() - 0.5) * 245,
          -6 + rnd() * 24,
          -128 + rnd() * 130
        );
      }
      sprite.scale.set(58 + rnd() * 112, 14 + rnd() * 40, 1);
    } else {
      sprite.position.set(
        (rnd() - 0.5) * 260,
        32 + rnd() * 64,
        -190 + rnd() * 110
      );
      sprite.scale.set(55 + rnd() * 105, 9 + rnd() * 22, 1);
    }
    sprite.material.rotation = (rnd() - 0.5) * 0.08;
    scene.add(sprite);
    clouds.push(sprite);
  }
  for (let i = 0; i < Math.max(5, Math.round(count * 0.12)); i++) {
    const haze = new THREE.Mesh(
      new THREE.PlaneGeometry(220 + rnd() * 130, 32 + rnd() * 48),
      new THREE.MeshBasicMaterial({
        color: config.skyBottom,
        transparent: true,
        opacity: 0.07 + rnd() * 0.08,
        depthWrite: false,
        side: THREE.DoubleSide
      })
    );
    haze.position.set((rnd() - 0.5) * 180, -1 + rnd() * 22, -105 + rnd() * 95);
    haze.rotation.z = (rnd() - 0.5) * 0.05;
    scene.add(haze);
  }
  const cloudBandLayers = key === "volcano" ? [
    { x: -46, y: 1.2, z: -56, width: 230, depth: 142, seed: 1.2, opacity: 0.44 },
    { x: 8, y: 6.4, z: -100, width: 290, depth: 128, seed: 2.8, opacity: 0.28 },
    { x: -62, y: 9.5, z: -48, width: 188, depth: 128, seed: 4.4, opacity: 0.32 }
  ] : [
    { x: 0, y: -2.8, z: -56, width: 250, depth: 150, seed: 1.2, opacity: 0.34 },
    { x: 0, y: 3.8, z: -94, width: 285, depth: 130, seed: 2.8, opacity: 0.21 }
  ];
  cloudBandLayers.forEach((layer, index) => {
    const bandTexture = cloudBandTexture(layer.seed + config.clouds * 0.01);
    bandTexture.repeat.set(1.9 + index * 0.25, 1);
    const band = new THREE.Mesh(
      new THREE.PlaneGeometry(layer.width, layer.depth),
      new THREE.MeshBasicMaterial({
        map: bandTexture,
        color: index === 0 ? config.skyBottom : 0xffffff,
        transparent: true,
        opacity: layer.opacity,
        depthWrite: false,
        side: THREE.DoubleSide
      })
    );
    band.rotation.x = -Math.PI / 2;
    band.position.set(layer.x, layer.y, layer.z);
    band.userData.cloudDrift = 0.006 + index * 0.003;
    scene.add(band);
    clouds.push(band);
  });
  return clouds;
}

function createSun(scene, config) {
  const material = new THREE.SpriteMaterial({
    map: sunTexture("#fff9df", "rgba(255,206,122,.34)"),
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });
  const sprite = new THREE.Sprite(material);
  sprite.position.set(...config.sun);
  const size = config.starTrails ? 30 : 58;
  sprite.scale.set(size, size, 1);
  scene.add(sprite);
}

function cylinderBetween(start, end, radius, material, radialSegments = 6) {
  const direction = new THREE.Vector3().subVectors(end, start);
  const length = direction.length();
  const mesh = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.65, radius, length, radialSegments),
    material
  );
  mesh.position.copy(start).add(end).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
  return mesh;
}

function createRidgeTrail(scene, config, key) {
  const trails = {
    volcano: {
      points: [[76, -31], [62, -40], [49, -49], [36, -57], [20, -66], [4, -76], [-13, -85], [-32, -96]],
      width: 0.62,
      hikers: 19
    },
    "golden-mountain": {
      points: [[-24, -33], [-14, -42], [-4, -52], [9, -60], [23, -69], [37, -72]],
      width: 0.43,
      hikers: 9
    },
    "rocky-peak": {
      points: [[-26, -31], [-15, -40], [-7, -51], [2, -61], [12, -69], [23, -72]],
      width: 0.58,
      hikers: 11
    }
  };
  const spec = trails[key];
  if (!spec) return;
  const curve = new THREE.CatmullRomCurve3(
    spec.points.map(([x, z]) => new THREE.Vector3(x, 0, z)),
    false,
    "catmullrom",
    0.32
  );
  const steps = 190;
  const positions = [];
  const indices = [];
  const side = new THREE.Vector3();
  const tangent = new THREE.Vector3();
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const point = curve.getPoint(t);
    curve.getTangent(t, tangent);
    side.set(-tangent.z, 0, tangent.x).normalize().multiplyScalar(spec.width * (0.72 + Math.sin(i * 0.23) * 0.1));
    const leftX = point.x + side.x;
    const leftZ = point.z + side.z;
    const rightX = point.x - side.x;
    const rightZ = point.z - side.z;
    const leftY = terrainHeight(leftX, leftZ, config, key.length + 4) + 0.08;
    const rightY = terrainHeight(rightX, rightZ, config, key.length + 4) + 0.08;
    positions.push(leftX, leftY, leftZ, rightX, rightY, rightZ);
    if (i < steps) {
      const base = i * 2;
      indices.push(base, base + 2, base + 1, base + 1, base + 2, base + 3);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  const trail = new THREE.Mesh(
    geometry,
    new THREE.MeshStandardMaterial({
      color: key === "rocky-peak" ? 0xe0cea9 : 0xf0c56c,
      emissive: key === "rocky-peak" ? 0x29251f : 0x3a2709,
      emissiveIntensity: 0.18,
      roughness: 1,
      side: THREE.DoubleSide,
      polygonOffset: true,
      polygonOffsetFactor: -1
    })
  );
  scene.add(trail);

  const markerMaterial = new THREE.MeshStandardMaterial({ color: 0x24251f, roughness: 1 });
  const accentMaterial = new THREE.MeshStandardMaterial({ color: config.accent, roughness: 0.84 });
  const hikers = new THREE.Group();
  for (let i = 0; i < spec.hikers; i++) {
    const t = 0.08 + (i / spec.hikers) * 0.76 + Math.sin(i * 1.9) * 0.008;
    const point = curve.getPoint(t);
    const y = terrainHeight(point.x, point.z, config, key.length + 4) + 0.13;
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.1, 0.48, 5), markerMaterial);
    body.position.set(point.x, y + 0.3, point.z);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.09, 6, 5), markerMaterial);
    head.position.set(point.x, y + 0.61, point.z);
    const pack = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.24, 0.12), accentMaterial);
    pack.position.set(point.x - 0.08, y + 0.37, point.z + 0.05);
    pack.rotation.y = -0.4;
    hikers.add(body, head, pack);
  }
  scene.add(hikers);

  const postMaterial = new THREE.MeshStandardMaterial({ color: 0x29271f, roughness: 1 });
  for (let i = 1; i < 13; i++) {
    const t = i / 13;
    const point = curve.getPoint(t);
    const y = terrainHeight(point.x, point.z, config, key.length + 4);
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.045, 0.58, 4), postMaterial);
    post.position.set(point.x + 0.24, y + 0.29, point.z);
    scene.add(post);
  }
}

function createTravertineTerraces(scene, config, key) {
  if (key !== "canyon") return;
  const rnd = seeded(928);
  const stoneMaterial = new THREE.MeshStandardMaterial({
    color: 0xd6c9a7,
    roughness: 0.97
  });
  const thinStoneMaterial = new THREE.MeshStandardMaterial({
    color: 0xaa8d56,
    roughness: 0.94
  });
  const springMaterial = new THREE.MeshStandardMaterial({
    color: 0x62a9a1,
    roughness: 0.28,
    metalness: 0.04
  });
  const up = new THREE.Vector3(0, 1, 0);
  const normal = new THREE.Vector3();
  const quaternion = new THREE.Quaternion();
  for (let i = 0; i < 30; i++) {
    const side = i % 3 === 0 ? 1 : -1;
    const z = -12 - i * 2.6 - rnd() * 4;
    const x = side * (22 + rnd() * 16);
    const base = terrainHeight(x, z, config, key.length + 4);
    if (base < -6) continue;
    const slopeX = terrainHeight(x + 1.2, z, config, key.length + 4) - base;
    const slopeZ = terrainHeight(x, z + 1.2, config, key.length + 4) - base;
    normal.set(-slopeX, 1.5, -slopeZ).normalize();
    quaternion.setFromUnitVectors(up, normal);
    const width = 2.8 + rnd() * 6.4;
    const depth = 2.2 + rnd() * 5.7;
    const slab = new THREE.Mesh(
      new THREE.CylinderGeometry(1, 1.08, 0.34 + rnd() * 0.24, 22, 1),
      i % 4 === 0 ? thinStoneMaterial : stoneMaterial
    );
    slab.position.set(x, base + 0.15 + i * 0.004, z);
    slab.scale.set(width, 1, depth);
    slab.quaternion.copy(quaternion);
    slab.rotateY(rnd() * Math.PI);
    scene.add(slab);
    if (i % 3 !== 0) {
      const spring = new THREE.Mesh(new THREE.CircleGeometry(0.8 + rnd() * 1.2, 20), springMaterial);
      spring.quaternion.copy(quaternion);
      spring.rotateX(-Math.PI / 2);
      spring.position.set(x, base + 0.39, z);
      spring.scale.set(1.2 + rnd() * 1.6, 0.7 + rnd() * 1.2, 1);
      scene.add(spring);
    }
  }
}

function branchPainting(kind, seed) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d");
  const rnd = seeded(seed);
  ctx.clearRect(0, 0, 1024, 1024);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  function drawNeedles(x, y, angle, length, width) {
    for (let i = 0; i < 14; i++) {
      const t = i / 14;
      const cx = x + Math.cos(angle) * length * t;
      const cy = y + Math.sin(angle) * length * t;
      const side = i % 2 ? -1 : 1;
      const needleAngle = angle + side * (0.72 + rnd() * 0.34);
      const needleLength = 15 + rnd() * 34;
      ctx.strokeStyle = i % 4 === 0 ? "rgba(43,56,38,.72)" : "rgba(20,32,24,.8)";
      ctx.lineWidth = Math.max(0.8, width * (0.05 + rnd() * 0.08));
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(
        cx + Math.cos(needleAngle) * needleLength,
        cy + Math.sin(needleAngle) * needleLength + rnd() * 10
      );
      ctx.stroke();
    }
  }

  function drawLeafCluster(x, y, size) {
    for (let i = 0; i < 32; i++) {
      const angle = rnd() * Math.PI * 2;
      const radius = Math.pow(rnd(), 0.62) * size;
      const rx = 3 + rnd() * 8;
      const ry = rx * (0.46 + rnd() * 0.42);
      ctx.save();
      ctx.translate(x + Math.cos(angle) * radius, y + Math.sin(angle) * radius);
      ctx.rotate(angle + rnd() * 0.8);
      ctx.fillStyle = rnd() > 0.68
        ? `rgba(159,133,71,${0.42 + rnd() * 0.28})`
        : `rgba(42,58,34,${0.44 + rnd() * 0.31})`;
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  function branch(x, y, angle, length, width, depth) {
    const endX = x + Math.cos(angle) * length;
    const endY = y + Math.sin(angle) * length;
    const bendX = x + Math.cos(angle + 0.12) * length * 0.52;
    const bendY = y + Math.sin(angle + 0.12) * length * 0.52;
    ctx.strokeStyle = `rgba(15,17,14,${0.56 + depth * 0.075})`;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(bendX, bendY, endX, endY);
    ctx.stroke();
    if (kind === "conifer") {
      drawNeedles(bendX, bendY, angle + 0.1, length * 0.56, width);
    }
    if (depth <= 0) {
      if (kind === "broadleaf") drawLeafCluster(endX, endY, 68 + rnd() * 52);
      return;
    }
    const spread = kind === "conifer" ? 0.22 + rnd() * 0.18 : 0.34 + rnd() * 0.22;
    branch(endX, endY, angle - spread, length * (0.62 + rnd() * 0.1), width * 0.64, depth - 1);
    branch(endX, endY, angle + spread * (0.78 + rnd() * 0.3), length * (0.58 + rnd() * 0.12), width * 0.6, depth - 1);
    if (depth > 2 && rnd() > 0.36) {
      branch(bendX, bendY, angle - 0.72 + rnd() * 0.3, length * 0.44, width * 0.42, depth - 2);
    }
  }

  ctx.strokeStyle = "rgba(13,16,13,.86)";
  ctx.lineWidth = kind === "broadleaf" ? 42 : 30;
  ctx.beginPath();
  ctx.moveTo(920, 1060);
  ctx.quadraticCurveTo(870, 720, 735, 320);
  ctx.stroke();
  branch(870, 720, -2.45, 255, kind === "broadleaf" ? 29 : 22, 5);
  branch(825, 535, -2.08, 285, kind === "broadleaf" ? 24 : 18, 5);
  branch(780, 420, -2.7, 225, 18, 4);
  if (kind === "broadleaf") {
    for (let i = 0; i < 7; i++) {
      drawLeafCluster(310 + rnd() * 420, 80 + rnd() * 430, 88 + rnd() * 80);
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createForegroundFraming(scene, config, key) {
  if (key === "volcano") {
    const texture = branchPainting("broadleaf", 908);
    const branch = new THREE.Mesh(
      new THREE.PlaneGeometry(34, 47),
      new THREE.MeshBasicMaterial({
        map: texture,
        transparent: true,
        opacity: 0.46,
        depthWrite: false,
        side: THREE.DoubleSide,
        alphaTest: 0.015
      })
    );
    branch.position.set(-39, 0, 12);
    branch.scale.set(0.58, 0.48, 1);
    branch.rotation.z = -0.08;
    scene.add(branch);
    return;
  }
  const enabled = ["forest-rays", "cabin", "lake-frame", "golden-slope"];
  if (!enabled.includes(key)) return;
  const conifer = key !== "cabin" && key !== "golden-slope";
  const texture = branchPainting(conifer ? "conifer" : "broadleaf", 770 + key.length * 9);
  const plane = new THREE.Mesh(
    new THREE.PlaneGeometry(35, 47),
    new THREE.MeshBasicMaterial({
      map: texture,
      transparent: true,
      opacity: 0.88,
      depthWrite: false,
      side: THREE.DoubleSide,
      alphaTest: 0.015
    })
  );
  plane.position.set(37, 16, 6);
  plane.rotation.y = -0.08;
  scene.add(plane);
  const small = plane.clone();
  small.material = plane.material.clone();
  small.material.opacity = 0.34;
  small.scale.set(-0.36, 0.34, 1);
  small.position.set(-37, 5, -1);
  small.rotation.y = 0.06;
  scene.add(small);
}

function createPier(scene) {
  const group = new THREE.Group();
  const rnd = seeded(343);
  const wood = new THREE.MeshStandardMaterial({ color: 0x261810, roughness: 0.94 });
  const plank = new THREE.MeshStandardMaterial({ color: 0x644733, roughness: 0.92 });
  const metal = new THREE.MeshStandardMaterial({ color: 0x171a19, roughness: 0.65, metalness: 0.34 });
  for (let i = 0; i < 38; i++) {
    const board = new THREE.Mesh(new THREE.BoxGeometry(10.8 - rnd() * 0.26, 0.22 + rnd() * 0.07, 1.78), plank);
    board.position.set((rnd() - 0.5) * 0.13, -1.17 + i * 0.018, 18 - i * 2.16);
    board.rotation.y = (rnd() - 0.5) * 0.012;
    group.add(board);
  }
  for (const x of [-4.2, 0, 4.2]) {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.42, 77), wood);
    beam.position.set(x, -1.55, -22);
    group.add(beam);
  }
  for (let i = 0; i < 12; i++) {
    for (const x of [-5.5, 5.5]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.34, 9.6, 8), wood);
      post.position.set(x, -4.8 + i * 0.03, 17 - i * 7.1);
      group.add(post);
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.18, 8), metal);
      cap.position.set(x, 0.04, 17 - i * 7.1);
      group.add(cap);
      const reflection = new THREE.Mesh(
        new THREE.CylinderGeometry(0.23, 0.38, 6.2, 8),
        new THREE.MeshBasicMaterial({ color: 0x24180f, transparent: true, opacity: 0.13 })
      );
      reflection.position.set(x, -9.1, 17 - i * 7.1);
      group.add(reflection);
    }
  }
  for (const x of [-5.55, 5.55]) {
    const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 73, 6), metal);
    rail.rotation.x = Math.PI / 2;
    rail.position.set(x, 3.4, -19.5);
    group.add(rail);
    for (let i = 0; i < 10; i++) {
      group.add(cylinderBetween(
        new THREE.Vector3(x, 0.2, 16 - i * 7.4),
        new THREE.Vector3(x, 3.4, 16 - i * 7.4),
        0.06,
        metal,
        5
      ));
    }
  }
  const endPost = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 7.8, 8), metal);
  endPost.position.set(5.5, 3.9, -61.5);
  const lampArm = cylinderBetween(
    new THREE.Vector3(5.5, 7.5, -61.5),
    new THREE.Vector3(2.4, 7.5, -61.5),
    0.1,
    metal,
    5
  );
  const lamp = new THREE.Mesh(
    new THREE.ConeGeometry(0.62, 0.75, 10, 1, true),
    new THREE.MeshStandardMaterial({ color: 0x24241e, roughness: 0.6, metalness: 0.3 })
  );
  lamp.position.set(2.4, 7.1, -61.5);
  lamp.rotation.z = Math.PI;
  const bulb = new THREE.Mesh(
    new THREE.SphereGeometry(0.18, 10, 8),
    new THREE.MeshBasicMaterial({ color: 0xffd08a })
  );
  bulb.position.set(2.4, 7.05, -61.5);
  group.add(endPost, lampArm, lamp, bulb);
  const mooring = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.07, 6, 14), metal);
  mooring.position.set(4.7, 0.22, -57.5);
  mooring.rotation.x = Math.PI / 2;
  group.add(mooring);
  scene.add(group);
}

function createCabin(scene) {
  const group = new THREE.Group();
  const x = 17;
  const y = -2.3;
  const z = -24;
  const logMaterial = new THREE.MeshStandardMaterial({ color: 0x38261b, roughness: 0.98 });
  const darkLog = new THREE.MeshStandardMaterial({ color: 0x241711, roughness: 1 });
  const stone = new THREE.MeshStandardMaterial({ color: 0x5a5b54, roughness: 1 });
  const roofMaterial = new THREE.MeshStandardMaterial({ color: 0x252a28, roughness: 0.96 });
  const windowMaterial = new THREE.MeshBasicMaterial({ color: 0xffbf68 });
  const frameMaterial = new THREE.MeshStandardMaterial({ color: 0x17130f, roughness: 0.9 });
  const body = new THREE.Mesh(new THREE.BoxGeometry(7.4, 4.5, 7.8), logMaterial);
  body.position.set(x, y, z);
  group.add(body);
  const foundation = new THREE.Mesh(new THREE.BoxGeometry(8.2, 0.8, 8.5), stone);
  foundation.position.set(x, y - 2.35, z);
  group.add(foundation);
  for (let i = 0; i < 12; i++) {
    const log = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.15, 8.2, 7), i % 2 ? darkLog : logMaterial);
    log.rotation.z = Math.PI / 2;
    log.position.set(x, -4.15 + i * 0.34, z + 3.96);
    group.add(log);
  }
  for (let i = 0; i < 7; i++) {
    const log = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.15, 7.9, 7), i % 2 ? darkLog : logMaterial);
    log.rotation.x = Math.PI / 2;
    log.position.set(x - 3.74, -4.15 + i * 0.58, z);
    group.add(log);
  }
  const roofLeft = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.34, 9), roofMaterial);
  roofLeft.position.set(x - 1.9, 1.3, z);
  roofLeft.rotation.z = 0.5;
  const roofRight = roofLeft.clone();
  roofRight.position.x = x + 1.9;
  roofRight.rotation.z = -0.5;
  group.add(roofLeft, roofRight);
  const gableGeometry = new THREE.BufferGeometry();
  gableGeometry.setAttribute("position", new THREE.Float32BufferAttribute([
    -3.65, 0, 0,
    3.65, 0, 0,
    0, 2.15, 0
  ], 3));
  gableGeometry.computeVertexNormals();
  const gable = new THREE.Mesh(gableGeometry, logMaterial);
  gable.position.set(x, 0.05, z + 3.9);
  group.add(gable);
  for (const wx of [x - 1.75, x + 1.75]) {
    const window = new THREE.Mesh(new THREE.PlaneGeometry(1.18, 1.32), windowMaterial);
    window.position.set(wx, y + 0.18, z + 3.95);
    group.add(window);
    for (const offset of [-0.2, 0.2]) {
      const mullionX = new THREE.Mesh(new THREE.BoxGeometry(0.055, 1.5, 0.06), frameMaterial);
      mullionX.position.set(wx + offset, y + 0.18, z + 4.01);
      const mullionY = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.055, 0.06), frameMaterial);
      mullionY.position.set(wx, y + 0.18 + offset, z + 4.01);
      group.add(mullionX, mullionY);
    }
  }
  const door = new THREE.Mesh(new THREE.BoxGeometry(1.2, 2.25, 0.16), darkLog);
  door.position.set(x, y - 0.75, z + 3.98);
  const handle = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), new THREE.MeshStandardMaterial({ color: 0xbaa06a, metalness: 0.35 }));
  handle.position.set(x + 0.38, y - 0.7, z + 4.08);
  group.add(door, handle);
  const porch = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.2, 1.6), logMaterial);
  porch.position.set(x, -2.08, z + 4.7);
  group.add(porch);
  for (const px of [x - 2.4, x + 2.4]) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.14, 2.4, 7), darkLog);
    post.position.set(px, -0.9, z + 5.38);
    group.add(post);
  }
  const chimney = new THREE.Mesh(new THREE.BoxGeometry(0.82, 3.2, 0.92), stone);
  chimney.position.set(x + 2.55, 2.25, z - 1.35);
  group.add(chimney);
  const smokeTexture = cloudTexture(19);
  const smoke = [];
  for (let i = 0; i < 12; i++) {
    const puff = new THREE.Sprite(new THREE.SpriteMaterial({
      map: smokeTexture,
      color: 0xc9c2b2,
      transparent: true,
      opacity: 0.11,
      depthWrite: false
    }));
    puff.position.set(x + 2.55 + (i % 3 - 1) * 0.16, 4.4 + i * 1.45, z - 1.35);
    puff.scale.set(1.4 + i * 0.14, 0.9 + i * 0.09, 1);
    puff.userData.phase = i / 12;
    group.add(puff);
    smoke.push(puff);
  }
  const fenceMaterial = new THREE.MeshStandardMaterial({ color: 0x2b2118, roughness: 1 });
  for (let i = 0; i < 9; i++) {
    const fence = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.055, 1.1, 5), fenceMaterial);
    fence.position.set(15 + i * 1.28, -3.2 + Math.sin(i) * 0.12, -17 + i * 0.25);
    group.add(fence);
    if (i < 8) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.07, 0.07), fenceMaterial);
      rail.position.set(15.64 + i * 1.28, -2.92, -17 + i * 0.25);
      group.add(rail);
    }
  }
  group.scale.setScalar(1.16);
  scene.add(group);
  return { group, smoke };
}

function createDolphins(scene) {
  const dorsal = new THREE.MeshStandardMaterial({ color: 0x17262e, roughness: 0.31, metalness: 0.08 });
  const belly = new THREE.MeshStandardMaterial({ color: 0xaab1aa, roughness: 0.42, metalness: 0.02 });
  const group = new THREE.Group();

  function dolphinGeometry() {
    const rings = 34;
    const sides = 12;
    const positions = [];
    const colors = [];
    const indices = [];
    const topColor = new THREE.Color(0x203843);
    const sideColor = new THREE.Color(0x4c666c);
    const bellyColor = new THREE.Color(0xc0c3ba);
    for (let ring = 0; ring <= rings; ring++) {
      const t = ring / rings;
      const x = -4 + t * 8;
      const centerY = 0.15 + Math.sin(Math.PI * t) * 1.46;
      const radius = Math.pow(Math.sin(Math.PI * Math.pow(t, 0.86)), 0.62) * 0.54;
      const profile = radius * (0.76 + Math.sin(t * Math.PI * 2.2) * 0.08);
      for (let side = 0; side < sides; side++) {
        const angle = (side / sides) * Math.PI * 2;
        const vertical = Math.cos(angle);
        const y = centerY + vertical * profile * 1.03;
        const z = Math.sin(angle) * profile * 0.78;
        positions.push(x, y, z);
        const up = THREE.MathUtils.clamp(vertical * 0.5 + 0.5, 0, 1);
        const vertex = bellyColor.clone().lerp(sideColor, THREE.MathUtils.smoothstep(up, 0.2, 0.63));
        vertex.lerp(topColor, THREE.MathUtils.smoothstep(up, 0.58, 1));
        colors.push(vertex.r, vertex.g, vertex.b);
      }
    }
    for (let ring = 0; ring < rings; ring++) {
      for (let side = 0; side < sides; side++) {
        const next = (side + 1) % sides;
        const a = ring * sides + side;
        const b = ring * sides + next;
        const c = (ring + 1) * sides + side;
        const d = (ring + 1) * sides + next;
        indices.push(a, c, b, b, c, d);
      }
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    geometry.setIndex(indices);
    geometry.computeVertexNormals();
    return geometry;
  }

  const bodyGeometry = dolphinGeometry();
  const offsets = [
    [-23, 4.7, -20, 1.38, -0.48],
    [-9, 7.8, -25, 1.66, -0.82],
    [7, 9.5, -30, 1.27, -0.16],
    [22, 6.2, -35, 1.48, 0.42],
    [36, 8.5, -41, 1.08, -0.28]
  ];
  offsets.forEach(([x, y, z, scale, tilt], index) => {
    const dolphin = new THREE.Group();
    const body = new THREE.Mesh(
      bodyGeometry,
      new THREE.MeshStandardMaterial({
        vertexColors: true,
        roughness: 0.3,
        metalness: 0.09
      })
    );
    dolphin.add(body);
    const beak = new THREE.Mesh(new THREE.ConeGeometry(0.2, 1.25, 9), dorsal);
    beak.rotation.z = Math.PI * 0.5;
    beak.position.set(-4.46, 0.3, 0);
    beak.scale.set(0.7, 1, 0.85);
    dolphin.add(beak);

    const finShape = new THREE.Shape();
    finShape.moveTo(-0.72, 0);
    finShape.quadraticCurveTo(-0.2, 1.26, 0.62, 0.04);
    finShape.lineTo(0.28, -0.1);
    finShape.closePath();
    const finGeometry = new THREE.ExtrudeGeometry(finShape, {
      depth: 0.14,
      bevelEnabled: false,
      curveSegments: 7
    });
    finGeometry.translate(0, 0, -0.07);
    const fin = new THREE.Mesh(finGeometry, dorsal);
    fin.position.set(0.42, 1.43, 0);
    dolphin.add(fin);

    for (const side of [-1, 1]) {
      const pectoralShape = new THREE.Shape();
      pectoralShape.moveTo(0, 0);
      pectoralShape.quadraticCurveTo(-0.9, -0.28 * side, -1.45, -0.9 * side);
      pectoralShape.quadraticCurveTo(-0.5, -0.65 * side, 0.22, -0.12 * side);
      pectoralShape.closePath();
      const pectoralGeometry = new THREE.ExtrudeGeometry(pectoralShape, {
        depth: 0.1,
        bevelEnabled: false,
        curveSegments: 5
      });
      const pectoral = new THREE.Mesh(pectoralGeometry, dorsal);
      pectoral.position.set(-1.62, 0.86, side * 0.33);
      pectoral.rotation.x = side * 0.48;
      pectoral.rotation.y = -0.32;
      dolphin.add(pectoral);
    }

    const flukesGeometry = new THREE.BufferGeometry();
    flukesGeometry.setAttribute("position", new THREE.Float32BufferAttribute([
      3.95, 0.18, 0,
      5.15, 0.2, -1.18,
      4.55, 0.17, 0,
      5.15, 0.2, 1.18
    ], 3));
    flukesGeometry.setIndex([0, 1, 2, 0, 2, 3]);
    flukesGeometry.computeVertexNormals();
    const flukes = new THREE.Mesh(
      flukesGeometry,
      new THREE.MeshStandardMaterial({ color: 0x19282f, roughness: 0.36, side: THREE.DoubleSide })
    );
    dolphin.add(flukes);

    const eye = new THREE.Mesh(
      new THREE.SphereGeometry(0.06, 7, 6),
      new THREE.MeshBasicMaterial({ color: 0x071014 })
    );
    eye.position.set(-2.65, 1.24, 0.39);
    dolphin.add(eye);
    if (index % 2 === 0) {
      const bellyPatch = new THREE.Mesh(new THREE.SphereGeometry(0.24, 8, 6), belly);
      bellyPatch.scale.set(3.1, 0.28, 0.72);
      bellyPatch.position.set(0.2, 0.04, 0);
      dolphin.add(bellyPatch);
    }
    dolphin.position.set(x, y, z);
    dolphin.rotation.y = -0.09 + index * 0.045;
    dolphin.rotation.z = tilt;
    dolphin.scale.setScalar(scale);
    dolphin.userData.baseY = y;
    dolphin.userData.phase = index * 0.83;
    group.add(dolphin);
  });
  scene.add(group);
  return group;
}

function createRays(scene, config) {
  if (!config.rays) return;
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  const horizontal = ctx.createLinearGradient(0, 0, 128, 0);
  horizontal.addColorStop(0, "rgba(255,255,255,0)");
  horizontal.addColorStop(0.38, "rgba(255,255,255,.16)");
  horizontal.addColorStop(0.5, "rgba(255,255,255,.72)");
  horizontal.addColorStop(0.62, "rgba(255,255,255,.16)");
  horizontal.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = horizontal;
  ctx.fillRect(0, 0, 128, 512);
  ctx.globalCompositeOperation = "destination-in";
  const vertical = ctx.createLinearGradient(0, 0, 0, 512);
  vertical.addColorStop(0, "rgba(255,255,255,0)");
  vertical.addColorStop(0.22, "rgba(255,255,255,.75)");
  vertical.addColorStop(0.58, "rgba(255,255,255,.18)");
  vertical.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = vertical;
  ctx.fillRect(0, 0, 128, 512);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  for (let i = 0; i < 11; i++) {
    const ray = new THREE.Mesh(
      new THREE.PlaneGeometry(3.2 + (i % 4) * 1.4, 92),
      new THREE.MeshBasicMaterial({
        color: config.sunColor,
        map: texture,
        transparent: true,
        opacity: 0.19 + (i % 3) * 0.035,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      })
    );
    ray.position.set(-30 + i * 6.7, 17 + (i % 2) * 3, -34 - (i % 5) * 4);
    ray.rotation.z = -0.23 - (i % 3) * 0.025;
    scene.add(ray);
  }
}

function createDustMotes(scene, config) {
  if (!config.rays) return null;
  const rnd = seeded(766);
  sharedStar ||= starTexture();
  const positions = [];
  const colors = [];
  for (let i = 0; i < 320; i++) {
    positions.push(
      -34 + rnd() * 58,
      -2 + rnd() * 46,
      -18 - rnd() * 58
    );
    const temperature = rnd();
    colors.push(1, 0.79 + temperature * 0.16, 0.48 + temperature * 0.3);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  const points = new THREE.Points(
    geometry,
    new THREE.PointsMaterial({
      map: sharedStar,
      size: 0.44,
      transparent: true,
      opacity: 0.52,
      vertexColors: true,
      depthWrite: false,
      alphaTest: 0.02,
      blending: THREE.AdditiveBlending
    })
  );
  scene.add(points);
  return points;
}

function createTrailLights(scene, config) {
  if (!config.lights) return;
  const material = new THREE.MeshBasicMaterial({ color: 0xffe7ae });
  for (let i = 0; i < 9; i++) {
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.16, 6, 6), material);
    lamp.position.set(-28 + i * 7.2, -6.2, -36);
    scene.add(lamp);
  }
}

function createSeabirds(scene, config) {
  const rnd = seeded(328);
  const material = new THREE.MeshBasicMaterial({
    color: 0x152229,
    transparent: true,
    opacity: 0.56,
    side: THREE.DoubleSide,
    depthWrite: false
  });
  const birds = new THREE.Group();
  for (let i = 0; i < 17; i++) {
    const bird = new THREE.Group();
    const span = 0.42 + rnd() * 0.5;
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute([
      -span, 0.06, 0,
      0, 0, 0,
      0, 0.04, 0,
      0, 0.04, 0,
      0, 0, 0,
      span, 0.06, 0
    ], 3));
    geometry.computeVertexNormals();
    const wings = new THREE.Mesh(geometry, material);
    bird.add(wings);
    bird.position.set(
      -55 + rnd() * 110,
      12 + rnd() * 35,
      -48 - rnd() * 64
    );
    bird.userData.baseX = bird.position.x;
    bird.userData.baseY = bird.position.y;
    bird.userData.phase = rnd() * Math.PI * 2;
    bird.scale.setScalar(0.8 + rnd() * 1.4);
    birds.add(bird);
  }
  scene.add(birds);
  return birds;
}

class CinemaScene {
  constructor(canvas) {
    this.canvas = canvas;
    this.key = canvas.dataset.scene3d || "volcano";
    this.config = scenes[this.key] || scenes.volcano;
    this.pointer = new THREE.Vector2();
    this.targetPointer = new THREE.Vector2();
    this.clock = new THREE.Clock();
    this.visible = true;
    this.frame = 0;
    this.lastRenderTime = 0;
    this.applyTheme();
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: "high-performance"
    });
    const mobile = window.innerWidth < 720;
    this.renderer.setPixelRatio(
      Math.min(window.devicePixelRatio || 1, mobile ? 1 : 1.25)
    );
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.02;
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(this.config.fog, this.config.fogDensity);
    this.scene.background = color(this.config.base);
    this.camera = new THREE.PerspectiveCamera(48, 1, 0.1, 700);
    const [cx, cy, cz] = this.config.camera;
    this.camera.position.set(cx, cy, cz);
    this.lookTarget = new THREE.Vector3(...this.config.target);
    this.camera.lookAt(this.lookTarget);

    createSky(this.scene, this.config);
    this.scene.add(new THREE.HemisphereLight(this.config.skyTop, this.config.base, 2.35));
    this.scene.add(new THREE.AmbientLight(this.config.fog, 0.22));
    const sunLight = new THREE.DirectionalLight(this.config.sunColor, 3.45);
    sunLight.position.set(...this.config.sun);
    this.scene.add(sunLight);
    createDistantRidges(this.scene, this.config, this.key);
    createTerrain(this.scene, this.config, this.key);
    createSnowPatches(this.scene, this.config, this.key);
    createTravertineTerraces(this.scene, this.config, this.key);
    createDuneDetail(this.scene, this.config, this.key);
    this.waterUniforms = createWater(this.scene, this.config);
    createTrees(this.scene, this.config);
    createForestTreeCards(this.scene, this.config, this.key);
    createRidgeTrail(this.scene, this.config, this.key);
    createForegroundFraming(this.scene, this.config, this.key);
    this.clouds = createClouds(this.scene, this.config, this.key);
    createSun(this.scene, this.config);
    if (this.config.stars || this.config.galaxy || this.config.starTrails) {
      createStars(this.scene, this.config, this.key);
    }
    if (this.config.galaxy) this.galaxy = createGalaxy(this.scene);
    if (this.config.starTrails) createStarTrails(this.scene);
    if (this.config.pier) createPier(this.scene);
    if (this.config.cabin) this.cabin = createCabin(this.scene);
    if (this.config.dolphins) this.dolphinGroup = createDolphins(this.scene);
    if (this.config.rays) createRays(this.scene, this.config);
    if (this.config.rays) this.dustMotes = createDustMotes(this.scene, this.config);
    if (this.config.lights) createTrailLights(this.scene, this.config);
    if (["dolphins", "pier", "sunset-sea", "waves", "black-sand"].includes(this.key)) {
      this.seabirds = createSeabirds(this.scene, this.config);
    }

    this.resize = this.resize.bind(this);
    this.animate = this.animate.bind(this);
    this.onPointer = this.onPointer.bind(this);
    this.onVisibility = this.onVisibility.bind(this);
    window.addEventListener("resize", this.resize, { passive: true });
    window.addEventListener("pointermove", this.onPointer, { passive: true });
    document.addEventListener("visibilitychange", this.onVisibility);
    if ("ResizeObserver" in window) {
      this.resizeObserver = new ResizeObserver(this.resize);
      this.resizeObserver.observe(canvas);
    }
    if ("IntersectionObserver" in window) {
      this.intersectionObserver = new IntersectionObserver(([entry]) => {
        this.visible = entry.isIntersecting;
        if (!this.visible) cancelAnimationFrame(this.frame);
        else if (!reducedMotion.matches) this.loop();
      }, { threshold: 0.02 });
      this.intersectionObserver.observe(canvas);
    }
    this.resize();
    if (!reducedMotion.matches) this.loop();
  }

  applyTheme() {
    const root = document.documentElement;
    root.style.setProperty("--scene-base", this.config.base);
    root.style.setProperty("--scene-ink", this.config.ink);
    root.style.setProperty("--scene-muted", this.config.muted);
    root.style.setProperty("--scene-accent", this.config.accent);
    this.canvas.style.backgroundColor = this.config.base;
  }

  resize() {
    const rect = this.canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    this.renderer.setSize(rect.width, rect.height, false);
    this.camera.aspect = rect.width / rect.height;
    this.camera.updateProjectionMatrix();
    this.render();
  }

  onPointer(event) {
    this.targetPointer.set(
      (event.clientX / window.innerWidth - 0.5) * 2,
      (event.clientY / window.innerHeight - 0.5) * 2
    );
    if (reducedMotion.matches) this.render();
  }

  onVisibility() {
    if (document.hidden) cancelAnimationFrame(this.frame);
    else if (!reducedMotion.matches && this.visible) this.loop();
  }

  render() {
    this.pointer.lerp(this.targetPointer, 0.045);
    const [cx, cy] = this.config.camera;
    this.camera.position.x = cx + this.pointer.x * 4.5;
    this.camera.position.y = cy - this.pointer.y * 2.2;
    this.camera.lookAt(
      this.lookTarget.x + this.pointer.x * 2.4,
      this.lookTarget.y - this.pointer.y * 1.6,
      this.lookTarget.z
    );
    if (this.waterUniforms) this.waterUniforms.uCamera.value.copy(this.camera.position);
    this.renderer.render(this.scene, this.camera);
  }

  animate() {
    if (!this.visible) return;
    const now = performance.now();
    if (now - this.lastRenderTime < 1000 / 30) {
      this.frame = requestAnimationFrame(this.animate);
      return;
    }
    this.lastRenderTime = now;
    const time = this.clock.getElapsedTime();
    if (this.waterUniforms) this.waterUniforms.uTime.value = time;
    for (let i = 0; i < this.clouds.length; i++) {
      const cloud = this.clouds[i];
      cloud.position.x += 0.006 * (0.5 + (i % 5) * 0.12);
      if (cloud.position.x > 130) cloud.position.x = -130;
    }
    if (this.dolphinGroup) {
      this.dolphinGroup.position.y = Math.sin(time * 0.7) * 0.34;
      this.dolphinGroup.rotation.y = Math.sin(time * 0.18) * 0.015;
      this.dolphinGroup.children.forEach((dolphin) => {
        if (!dolphin.userData.baseY) return;
        dolphin.position.y = dolphin.userData.baseY
          + Math.sin(time * 0.92 + dolphin.userData.phase) * 0.18;
        dolphin.rotation.z = Math.sin(time * 0.42 + dolphin.userData.phase) * 0.025;
      });
    }
    if (this.cabin?.smoke) {
      this.cabin.smoke.forEach((puff, index) => {
        const drift = (time * 0.018 + puff.userData.phase) % 1;
        puff.position.y = 4.35 + drift * 17;
        puff.position.x = 12.55 + Math.sin(time * 0.22 + index) * (0.38 + drift * 0.75);
        puff.material.opacity = 0.12 * (1 - drift) * Math.min(1, drift * 5);
        puff.scale.set(1.25 + drift * 4.8, 0.8 + drift * 2.6, 1);
      });
    }
    if (this.seabirds) {
      this.seabirds.children.forEach((bird, index) => {
        bird.position.x = bird.userData.baseX + Math.sin(time * 0.12 + bird.userData.phase) * 2.4;
        bird.position.y = bird.userData.baseY + Math.sin(time * 0.48 + index) * 0.75;
        bird.rotation.z = Math.sin(time * 2.4 + bird.userData.phase) * 0.18;
      });
    }
    if (this.dustMotes) {
      this.dustMotes.rotation.y = Math.sin(time * 0.04) * 0.03;
      this.dustMotes.position.y = Math.sin(time * 0.18) * 0.35;
    }
    this.render();
    this.frame = requestAnimationFrame(this.animate);
  }

  loop() {
    cancelAnimationFrame(this.frame);
    this.frame = requestAnimationFrame(this.animate);
  }
}

document.querySelectorAll("[data-scene3d]").forEach((canvas) => {
  try {
    new CinemaScene(canvas);
  } catch (error) {
    canvas.closest(".bg, .page-atmosphere")?.classList.add("scene-fallback");
    console.error("3D scene failed:", error);
  }
});
