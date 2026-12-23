/**
 * Custom GLSL shaders for ANNII — Deep Black + Metallic Silver + Vibrant Red.
 * Zero external HDR or texture downloads: reflections are computed analytically
 * from a virtual studio softbox + dark obsidian cavity with restrained Fresnel
 * grazing tints in Vibrant Red (#FF2A3C) and Deep Crimson (#B81224).
 */

export const liquidChromeVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uDistortion;
  uniform vec2 uPointer;

  varying vec3 vNormalWorld;
  varying vec3 vWorldPos;
  varying float vDisplacement;

  // Compact smooth harmonic displacement field
  float chromeField(vec3 p, float t) {
    float w1 = sin(p.x * 2.15 + t * 0.72) * cos(p.y * 1.95 - t * 0.54);
    float w2 = sin(p.z * 2.4 + t * 0.61 + p.x * 1.35) * 0.62;
    float w3 = cos((p.y + p.z) * 3.1 - t * 0.85) * 0.34;
    return (w1 + w2 + w3) * 0.42;
  }

  vec3 displace(vec3 pos, float t) {
    float d = chromeField(pos, t) * uDistortion;
    float pointerPull = dot(normalize(pos), normalize(vec3(uPointer.x * 0.85, uPointer.y * 0.85, 1.0)));
    d += smoothstep(0.35, 1.0, pointerPull) * 0.055;
    return pos + normalize(pos) * d;
  }

  void main() {
    float t = uTime;
    vec3 p0 = displace(position, t);

    // Finite-difference tangent basis for liquid-smooth specular normals
    float eps = 0.035;
    vec3 refAxis = abs(normal.y) > 0.9 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0);
    vec3 tangent = normalize(cross(normal, refAxis));
    vec3 bitangent = normalize(cross(normal, tangent));

    vec3 p1 = displace(position + tangent * eps, t);
    vec3 p2 = displace(position + bitangent * eps, t);
    vec3 displacedNormal = normalize(cross(p1 - p0, p2 - p0));

    // Guard orientation outward
    if (dot(displacedNormal, normal) < 0.0) {
      displacedNormal = -displacedNormal;
    }

    vec4 worldPosition = modelMatrix * vec4(p0, 1.0);
    vWorldPos = worldPosition.xyz;
    vNormalWorld = normalize(mat3(modelMatrix) * displacedNormal);
    vDisplacement = length(p0) - length(position);

    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

export const liquidChromeFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform vec2 uPointer;

  varying vec3 vNormalWorld;
  varying vec3 vWorldPos;
  varying float vDisplacement;

  // Virtual dark studio HDR reflection — obsidian cavity + razor silver softboxes
  vec3 studioEnv(vec3 r) {
    // Horizon studio strip light
    float stripMain = exp(-pow(r.y * 5.2 - 0.55, 2.0));
    float stripLow  = exp(-pow(r.y * 6.5 + 1.15, 2.0)) * 0.65;
    float stripSide = exp(-pow(r.x * 4.2 + 1.45, 2.0)) * smoothstep(-0.3, 0.8, r.y) * 0.8;
    float stripRight = exp(-pow(r.x * 4.8 - 1.7, 2.0)) * 0.45;

    // Sharp zenith specular arc
    float topArc = smoothstep(0.62, 0.96, r.y) * 0.92;

    // Base dark obsidian reflection
    vec3 col = vec3(0.025, 0.027, 0.032);
    // Silver / chrome softbox bands
    col += vec3(0.84, 0.87, 0.90) * stripMain * 0.95;
    col += vec3(0.55, 0.58, 0.64) * stripLow;
    col += vec3(0.95, 0.97, 1.0) * topArc;
    col += vec3(0.75, 0.78, 0.82) * stripSide;

    // Whisper-thin vibrant red & deep crimson studio accent tubes
    vec3 accentRed     = vec3(1.0, 0.165, 0.235);  // #FF2A3C
    vec3 accentCrimson = vec3(0.722, 0.071, 0.141); // #B81224
    float redTube = exp(-pow((r.x - 0.72) * 5.2, 2.0)) * exp(-pow((r.y - 0.22) * 4.0, 2.0));
    float crimsonTube = exp(-pow((r.x + 0.76) * 5.0, 2.0)) * exp(-pow((r.y + 0.34) * 4.0, 2.0));

    col += accentRed * redTube * 0.72;
    col += accentCrimson * crimsonTube * 0.56;
    col += vec3(0.62, 0.66, 0.72) * stripRight;

    // Subtle crisp metallic sweep across the liquid surface
    float sweep = smoothstep(0.92, 0.995, sin(r.x * 7.0 + r.y * 5.0 + uTime * 0.35));
    col += vec3(0.92, 0.95, 0.98) * sweep * 0.48;

    return col;
  }

  void main() {
    vec3 N = normalize(vNormalWorld);
    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 R = reflect(-V, N);

    // Subtle mouse-coupled studio reflection rotation
    float tilt = uPointer.x * 0.35;
    float cs = cos(tilt);
    float sn = sin(tilt);
    R.xz = mat2(cs, -sn, sn, cs) * R.xz;

    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.1);
    vec3 envColor = studioEnv(R);

    // Metallic chrome rim with subtle red/crimson dispersion
    vec3 accentRed     = vec3(1.0, 0.165, 0.235);
    vec3 accentCrimson = vec3(0.722, 0.071, 0.141);
    vec3 rimTint = mix(accentCrimson, accentRed, smoothstep(-0.6, 0.6, N.x + uPointer.x * 0.4));

    vec3 color = mix(envColor * 0.88, envColor * 1.18 + rimTint * 0.46, fresnel * 0.85);

    // Subtle specular sheen tied to displacement ridges
    float crest = smoothstep(0.01, 0.16, vDisplacement);
    color += vec3(0.88, 0.9, 0.94) * crest * 0.12;

    // Soft tone mapping to avoid clipping white harshness
    color = color / (color + vec3(0.82));
    color = pow(color, vec3(0.95));

    // Tiny anti-banding dither
    float dither = (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) * 0.008;
    color += dither;

    gl_FragColor = vec4(color, 1.0);
  }
`;

export const projectPlateVertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const projectPlateFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform vec2 uPointer;
  uniform float uMode; // 0 = acoustic-chrome, 1 = converge-nodes, 2 = lattice-grid
  uniform float uResolutionRatio;

  varying vec2 vUv;

  void main() {
    vec2 uv = vUv - 0.5;
    uv.x *= uResolutionRatio;

    vec2 p = uv - (uPointer - 0.5) * 0.16;
    float t = uTime * 0.65;

    vec3 obsidian = vec3(0.032, 0.032, 0.036);
    vec3 silver   = vec3(0.78, 0.81, 0.84);
    vec3 chrome   = vec3(0.96, 0.96, 0.97);
    vec3 blue     = vec3(1.0, 0.165, 0.235);   // vibrant red #FF2A3C
    vec3 violet   = vec3(0.722, 0.071, 0.141); // deep crimson #B81224

    vec3 col = obsidian;

    if (uMode < 0.5) {
      // Mode 0: Acoustic chrome waves (Jarvis AI Voice Assistant)
      float dist = length(p);
      float angle = atan(p.y, p.x);
      float wave = sin(dist * 34.0 - t * 3.0 + sin(angle * 3.0 + t) * 1.4);
      float rings = smoothstep(0.65, 0.98, wave) * exp(-dist * 2.1);

      float core = exp(-dist * dist * 16.0);
      float innerRing = exp(-pow((dist - 0.22 - sin(t * 1.2) * 0.015) * 42.0, 2.0));
      float outerRing = exp(-pow((dist - 0.42 + cos(t * 0.9) * 0.018) * 55.0, 2.0));

      col += silver * rings * 0.48;
      col += chrome * innerRing * 0.82;
      col += mix(blue, violet, 0.5 + 0.5 * sin(angle + t * 0.6)) * outerRing * 0.65;
      col += blue * core * 0.16;
    } else if (uMode < 1.5) {
      // Mode 1: Converging orbital fields (REUNITE — collaborative convergence)
      vec2 c1 = vec2(sin(t * 0.55) * 0.24, cos(t * 0.4) * 0.12);
      vec2 c2 = vec2(-sin(t * 0.55) * 0.24, -cos(t * 0.4) * 0.12);
      float d1 = length(p - c1);
      float d2 = length(p - c2);

      // Smooth metaball-inspired chrome bridge
      float field = 0.045 / (d1 + 0.04) + 0.045 / (d2 + 0.04);
      float contour = exp(-pow((field - 0.65) * 10.0, 2.0));
      float halo = smoothstep(0.32, 0.95, field) * 0.28;

      float ring1 = exp(-pow((d1 - 0.19) * 46.0, 2.0));
      float ring2 = exp(-pow((d2 - 0.19) * 46.0, 2.0));
      float bridge = exp(-pow(p.y * 18.0, 2.0)) * smoothstep(0.45, 0.0, abs(p.x));

      col += silver * halo;
      col += chrome * contour * 0.85;
      col += mix(silver, blue, 0.45) * ring1 * 0.62;
      col += mix(silver, violet, 0.45) * ring2 * 0.58;
      col += silver * bridge * 0.28;
    } else {
      // Mode 2: Undulating chrome lattice (Personal Web Development Projects)
      vec2 q = p;
      q.y += sin(q.x * 4.5 + t * 1.1) * 0.045 + cos(q.y * 4.0 - t * 0.8) * 0.03;

      vec2 grid = abs(fract(q * 7.5 - 0.5) - 0.5) / 0.035;
      float line = 1.0 - min(min(grid.x, grid.y), 1.0);
      float vignette = smoothstep(0.95, 0.15, length(uv));

      float sheen = exp(-pow((q.x + q.y * 0.5 - sin(t * 0.5) * 0.35) * 4.8, 2.0));
      float node = smoothstep(0.06, 0.015, length(fract(q * 3.75) - 0.5));

      col += silver * line * vignette * 0.28;
      col += mix(chrome, blue, 0.32) * sheen * line * 0.82;
      col += mix(violet, chrome, 0.65) * node * vignette * 0.36;
      col += vec3(0.11, 0.12, 0.14) * sheen * vignette * 0.45;
    }

    // Fine framing vignette & grain
    float edgeFade = smoothstep(1.05, 0.2, length(uv));
    col *= mix(0.68, 1.0, edgeFade);
    float g = (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) * 0.014;
    col += g;

    gl_FragColor = vec4(col, 1.0);
  }
`;
