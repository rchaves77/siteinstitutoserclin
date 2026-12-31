/* eslint-disable @typescript-eslint/no-explicit-any */
// Adaptado do motor WebGL MiniGl / Gradient do Hero Verus para React + TypeScript.

function normalizeColor(hexCode: number): [number, number, number] {
  return [
    ((hexCode >> 16) & 255) / 255,
    ((hexCode >> 8) & 255) / 255,
    (255 & hexCode) / 255,
  ];
}

const NOISE_GLSL = `
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x*34.0)+1.0)*x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v) {
  const vec2 C = vec2(1.0/6.0, 1.0/3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i  = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute(permute(permute(
             i.z + vec4(0.0, i1.z, i2.z, 1.0))
           + i.y + vec4(0.0, i1.y, i2.y, 1.0))
           + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0)*2.0 + 1.0;
  vec4 s1 = floor(b1)*2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
}
`;

const BLEND_GLSL = `
vec3 blendNormal(vec3 base, vec3 blend) { return blend; }
vec3 blendNormal(vec3 base, vec3 blend, float opacity) {
  return (blendNormal(base, blend) * opacity + base * (1.0 - opacity));
}
`;

const VERTEX_GLSL = `
varying vec3 v_color;
void main() {
  float time = u_time * u_global.noiseSpeed;
  vec2 noiseCoord = resolution * uvNorm * u_global.noiseFreq;
  float tilt = resolution.y / 2.0 * uvNorm.y;
  float incline = resolution.x * uvNorm.x / 2.0 * u_vertDeform.incline;
  float offset = resolution.x / 2.0 * u_vertDeform.incline * mix(u_vertDeform.offsetBottom, u_vertDeform.offsetTop, uv.y);
  float noise = snoise(vec3(
    noiseCoord.x * u_vertDeform.noiseFreq.x + time * u_vertDeform.noiseFlow,
    noiseCoord.y * u_vertDeform.noiseFreq.y,
    time * u_vertDeform.noiseSpeed + u_vertDeform.noiseSeed
  )) * u_vertDeform.noiseAmp;
  noise *= 1.0 - pow(abs(uvNorm.y), 2.0);
  noise = max(0.0, noise);
  vec3 pos = vec3(position.x, position.y + tilt + incline + noise - offset, position.z);
  v_color = u_baseColor;
  for (int i = 0; i < u_waveLayers_length; i++) {
    if (u_active_colors[i + 1] == 1.) {
      WaveLayers layer = u_waveLayers[i];
      float n = smoothstep(
        layer.noiseFloor,
        layer.noiseCeil,
        snoise(vec3(
          noiseCoord.x * layer.noiseFreq.x + time * layer.noiseFlow,
          noiseCoord.y * layer.noiseFreq.y,
          time * layer.noiseSpeed + layer.noiseSeed
        )) / 2.0 + 0.5
      );
      v_color = blendNormal(v_color, layer.color, pow(n, 4.));
    }
  }
  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
`;

const FRAGMENT_GLSL = `
varying vec3 v_color;
void main() {
  vec3 color = v_color;
  if (u_darken_top == 1.0) {
    vec2 st = gl_FragCoord.xy / resolution.xy;
    color.g -= pow(st.y + sin(-12.0) * st.x, u_shadow_power) * 0.4;
  }
  gl_FragColor = vec4(color, 1.0);
}
`;

class MiniGl {
  canvas: HTMLCanvasElement;
  gl: WebGLRenderingContext;
  meshes: any[] = [];
  width = 0;
  height = 0;
  commonUniforms: Record<string, any>;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const gl = canvas.getContext("webgl", { antialias: true });
    if (!gl) {
      throw new Error("WebGL not supported");
    }
    this.gl = gl;
    const identity = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
    this.commonUniforms = {
      projectionMatrix: this.createUniform({ type: "mat4", value: identity }),
      modelViewMatrix: this.createUniform({ type: "mat4", value: identity }),
      resolution: this.createUniform({ type: "vec2", value: [1, 1] }),
      aspectRatio: this.createUniform({ type: "float", value: 1 }),
    };
  }

  createUniform(config: any) {
    const gl = this.gl;
    const type = config.type || "float";
    const typeFnMap: Record<string, string> = {
      float: "1f",
      int: "1i",
      vec2: "2fv",
      vec3: "3fv",
      vec4: "4fv",
      mat4: "Matrix4fv",
    };
    const typeFn = typeFnMap[type] || "1f";
    const uniform: any = {
      type,
      typeFn,
      ...config,
      update(location: WebGLUniformLocation | null) {
        if (uniform.value !== undefined && location !== null) {
          if (typeFn.indexOf("Matrix") === 0) {
            (gl as any)[`uniform${typeFn}`](
              location,
              Boolean(uniform.transpose),
              uniform.value
            );
          } else {
            (gl as any)[`uniform${typeFn}`](location, uniform.value);
          }
        }
      },
      getDeclaration(name: string, shaderType: string, length?: number): string {
        if (uniform.excludeFrom === shaderType) return "";
        if (uniform.type === "array") {
          return (
            uniform.value[0].getDeclaration(name, shaderType, uniform.value.length) +
            `\nconst int ${name}_length = ${uniform.value.length};`
          );
        }
        if (uniform.type === "struct") {
          let structName = name.replace("u_", "");
          structName = structName.charAt(0).toUpperCase() + structName.slice(1);
          return (
            `uniform struct ${structName} {\n` +
            Object.entries(uniform.value)
              .map(([k, u]: [string, any]) =>
                u.getDeclaration(k, shaderType).replace(/^uniform/, "")
              )
              .join("\n") +
            `\n} ${name}${length && length > 0 ? `[${length}]` : ""};`
          );
        }
        return `uniform ${uniform.type} ${name}${length && length > 0 ? `[${length}]` : ""};`;
      },
    };
    return uniform;
  }

  createMaterial(vertexShaders: string, fragmentShader: string, uniforms: Record<string, any>) {
    const gl = this.gl;
    const prefix = "\nprecision highp float;\n";
    const getDecls = (u: Record<string, any>, t: string) =>
      Object.entries(u)
        .map(([k, v]) => v.getDeclaration(k, t))
        .join("\n");

    const vSrc = `${prefix}
      attribute vec4 position;
      attribute vec2 uv;
      attribute vec2 uvNorm;
      ${getDecls(this.commonUniforms, "vertex")}
      ${getDecls(uniforms, "vertex")}
      ${vertexShaders}
    `;
    const fSrc = `${prefix}
      ${getDecls(this.commonUniforms, "fragment")}
      ${getDecls(uniforms, "fragment")}
      ${fragmentShader}
    `;

    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      return shader;
    };

    const program = gl.createProgram()!;
    gl.attachShader(program, compile(gl.VERTEX_SHADER, vSrc));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, fSrc));
    gl.linkProgram(program);
    gl.useProgram(program);

    const uniformInstances: { uniform: any; location: WebGLUniformLocation | null }[] = [];
    const attach = (name: string | undefined, u: any) => {
      if (name === undefined) {
        Object.entries(u).forEach(([k, v]) => attach(k, v));
      } else if (u.type === "array") {
        u.value.forEach((item: any, i: number) => attach(`${name}[${i}]`, item));
      } else if (u.type === "struct") {
        Object.entries(u.value).forEach(([k, v]) => attach(`${name}.${k}`, v));
      } else {
        uniformInstances.push({
          uniform: u,
          location: gl.getUniformLocation(program, name),
        });
      }
    };
    attach(undefined, this.commonUniforms);
    attach(undefined, uniforms);

    return { program, uniforms, uniformInstances };
  }

  createAttribute(config: any) {
    const gl = this.gl;
    const attr: any = {
      type: gl.FLOAT,
      normalized: false,
      buffer: gl.createBuffer(),
      ...config,
      update() {
        if (attr.values !== undefined) {
          gl.bindBuffer(attr.target, attr.buffer);
          gl.bufferData(attr.target, attr.values, gl.STATIC_DRAW);
        }
      },
      attach(name: string, program: WebGLProgram) {
        const loc = gl.getAttribLocation(program, name);
        if (attr.target === gl.ARRAY_BUFFER) {
          gl.enableVertexAttribArray(loc);
          gl.vertexAttribPointer(loc, attr.size, attr.type, attr.normalized, 0, 0);
        }
        return loc;
      },
      use(loc: number) {
        gl.bindBuffer(attr.target, attr.buffer);
        if (attr.target === gl.ARRAY_BUFFER) {
          gl.enableVertexAttribArray(loc);
          gl.vertexAttribPointer(loc, attr.size, attr.type, attr.normalized, 0, 0);
        }
      },
    };
    return attr;
  }

  createPlaneGeometry() {
    const gl = this.gl;
    const geom: any = {
      attributes: {
        position: this.createAttribute({ target: gl.ARRAY_BUFFER, size: 3 }),
        uv: this.createAttribute({ target: gl.ARRAY_BUFFER, size: 2 }),
        uvNorm: this.createAttribute({ target: gl.ARRAY_BUFFER, size: 2 }),
        index: this.createAttribute({
          target: gl.ELEMENT_ARRAY_BUFFER,
          size: 3,
          type: gl.UNSIGNED_SHORT,
        }),
      },
      setTopology(xSeg = 1, ySeg = 1) {
        geom.xSegCount = xSeg;
        geom.ySegCount = ySeg;
        geom.vertexCount = (xSeg + 1) * (ySeg + 1);
        geom.quadCount = xSeg * ySeg * 2;
        geom.attributes.uv.values = new Float32Array(2 * geom.vertexCount);
        geom.attributes.uvNorm.values = new Float32Array(2 * geom.vertexCount);
        geom.attributes.index.values = new Uint16Array(3 * geom.quadCount);
        for (let y = 0; y <= ySeg; y++) {
          for (let x = 0; x <= xSeg; x++) {
            const idx = y * (xSeg + 1) + x;
            geom.attributes.uv.values[2 * idx] = x / xSeg;
            geom.attributes.uv.values[2 * idx + 1] = 1 - y / ySeg;
            geom.attributes.uvNorm.values[2 * idx] = (x / xSeg) * 2 - 1;
            geom.attributes.uvNorm.values[2 * idx + 1] = 1 - (y / ySeg) * 2;
            if (x < xSeg && y < ySeg) {
              const s = y * xSeg + x;
              geom.attributes.index.values[6 * s] = idx;
              geom.attributes.index.values[6 * s + 1] = idx + 1 + xSeg;
              geom.attributes.index.values[6 * s + 2] = idx + 1;
              geom.attributes.index.values[6 * s + 3] = idx + 1;
              geom.attributes.index.values[6 * s + 4] = idx + 1 + xSeg;
              geom.attributes.index.values[6 * s + 5] = idx + 2 + xSeg;
            }
          }
        }
        geom.attributes.uv.update();
        geom.attributes.uvNorm.update();
        geom.attributes.index.update();
      },
      setSize(width = 1, height = 1) {
        geom.width = width;
        geom.height = height;
        if (!geom.attributes.position.values || geom.attributes.position.values.length !== 3 * geom.vertexCount) {
          geom.attributes.position.values = new Float32Array(3 * geom.vertexCount);
        }
        const ox = width / -2;
        const oy = height / -2;
        const sx = width / geom.xSegCount;
        const sy = height / geom.ySegCount;
        for (let y = 0; y <= geom.ySegCount; y++) {
          const py = oy + y * sy;
          for (let x = 0; x <= geom.xSegCount; x++) {
            const px = ox + x * sx;
            const idx = y * (geom.xSegCount + 1) + x;
            geom.attributes.position.values[3 * idx] = px;
            geom.attributes.position.values[3 * idx + 1] = -py;
          }
        }
        geom.attributes.position.update();
      },
    };
    return geom;
  }

  addMesh(geometry: any, material: any) {
    const gl = this.gl;
    const attributeInstances: { attribute: any; location: number }[] = [];
    Object.entries(geometry.attributes).forEach(([name, attribute]: [string, any]) => {
      attributeInstances.push({
        attribute,
        location: attribute.attach(name, material.program),
      });
    });
    const mesh = {
      geometry,
      material,
      draw() {
        gl.useProgram(material.program);
        material.uniformInstances.forEach(({ uniform, location }: any) => uniform.update(location));
        attributeInstances.forEach(({ attribute, location }) => attribute.use(location));
        gl.drawElements(gl.TRIANGLES, geometry.attributes.index.values.length, gl.UNSIGNED_SHORT, 0);
      },
    };
    this.meshes.push(mesh);
    return mesh;
  }

  setSize(width: number, height: number) {
    this.width = width;
    this.height = height;
    this.canvas.width = width;
    this.canvas.height = height;
    this.gl.viewport(0, 0, width, height);
    this.commonUniforms.resolution.value = [width, height];
    this.commonUniforms.aspectRatio.value = width / Math.max(1, height);
  }

  setOrthographicCamera() {
    const left = -this.width / 2;
    const right = this.width / 2;
    const top = this.height / 2;
    const bottom = -this.height / 2;
    const near = -2000;
    const far = 2000;
    this.commonUniforms.projectionMatrix.value = [
      2 / (right - left), 0, 0, 0,
      0, 2 / (top - bottom), 0, 0,
      0, 0, 2 / (near - far), 0,
      (left + right) / (left - right),
      (bottom + top) / (bottom - top),
      (near + far) / (near - far),
      1,
    ];
  }

  render() {
    this.gl.clearColor(0, 0, 0, 0);
    this.gl.clearDepth(1);
    this.meshes.forEach((m) => m.draw());
  }
}

export interface VerusGradientHandle {
  pause: () => void;
  play: () => void;
  destroy: () => void;
}

const DEFAULT_COLORS = [
  0x02050f,
  0x081d4d,
  0x12388a,
  0x1e60a8,
  0x0c2d6b,
  0x1f8ea8,
  0x244799,
  0x051130,
];

export function mountVerusGradient(
  canvas: HTMLCanvasElement,
  reducedMotion: boolean
): VerusGradientHandle {
  let destroyed = false;
  let playing = !reducedMotion;
  let rafId = 0;
  let last = 0;
  let t = 1253106;

  const minigl = new MiniGl(canvas);
  const colors = DEFAULT_COLORS.map(normalizeColor);
  const seed = 5;
  const freqX = 14e-5;
  const freqY = 29e-5;
  const amp = 320;
  const density: [number, number] = [0.06, 0.16];

  const uniforms: Record<string, any> = {
    u_time: minigl.createUniform({ value: 0 }),
    u_shadow_power: minigl.createUniform({ value: 5 }),
    u_darken_top: minigl.createUniform({ value: 0 }),
    u_active_colors: minigl.createUniform({ value: [1, 1, 1, 1], type: "vec4" }),
    u_global: minigl.createUniform({
      value: {
        noiseFreq: minigl.createUniform({ value: [freqX, freqY], type: "vec2" }),
        noiseSpeed: minigl.createUniform({ value: 5e-6 }),
      },
      type: "struct",
    }),
    u_vertDeform: minigl.createUniform({
      value: {
        incline: minigl.createUniform({ value: 0 }),
        offsetTop: minigl.createUniform({ value: -0.5 }),
        offsetBottom: minigl.createUniform({ value: -0.5 }),
        noiseFreq: minigl.createUniform({ value: [3, 4], type: "vec2" }),
        noiseAmp: minigl.createUniform({ value: amp }),
        noiseSpeed: minigl.createUniform({ value: 10 }),
        noiseFlow: minigl.createUniform({ value: 3 }),
        noiseSeed: minigl.createUniform({ value: seed }),
      },
      type: "struct",
      excludeFrom: "fragment",
    }),
    u_baseColor: minigl.createUniform({
      value: colors[0],
      type: "vec3",
      excludeFrom: "fragment",
    }),
    u_waveLayers: minigl.createUniform({
      value: [],
      excludeFrom: "fragment",
      type: "array",
    }),
  };

  for (let i = 1; i < colors.length; i++) {
    uniforms.u_waveLayers.value.push(
      minigl.createUniform({
        value: {
          color: minigl.createUniform({ value: colors[i], type: "vec3" }),
          noiseFreq: minigl.createUniform({
            value: [2 + i / colors.length, 3 + i / colors.length],
            type: "vec2",
          }),
          noiseSpeed: minigl.createUniform({ value: 11 + 0.3 * i }),
          noiseFlow: minigl.createUniform({ value: 6.5 + 0.3 * i }),
          noiseSeed: minigl.createUniform({ value: seed + 10 * i }),
          noiseFloor: minigl.createUniform({ value: 0.1 }),
          noiseCeil: minigl.createUniform({ value: 0.63 + 0.07 * i }),
        },
        type: "struct",
      })
    );
  }

  const vertexShader = [NOISE_GLSL, BLEND_GLSL, VERTEX_GLSL].join("\n\n");
  const material = minigl.createMaterial(vertexShader, FRAGMENT_GLSL, uniforms);
  const geometry = minigl.createPlaneGeometry();
  const mesh = minigl.addMesh(geometry, material);

  const resize = () => {
    if (destroyed) return;
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(320, Math.round(rect.width || window.innerWidth));
    const h = Math.max(320, Math.round(rect.height || 680));
    minigl.setSize(w, h);
    minigl.setOrthographicCamera();
    const xSeg = Math.ceil(w * density[0]);
    const ySeg = Math.ceil(h * density[1]);
    mesh.geometry.setTopology(xSeg, ySeg);
    mesh.geometry.setSize(w, h);
    uniforms.u_shadow_power.value = w < 600 ? 5 : 6;
    minigl.render();
  };

  const animate = (now: number) => {
    if (destroyed) return;
    if (last === 0) last = now;
    t += Math.min(now - last, 1000 / 15);
    last = now;
    uniforms.u_time.value = t;
    minigl.render();
    if (playing) {
      rafId = requestAnimationFrame(animate);
    }
  };

  resize();
  canvas.classList.add("isLoaded");
  window.addEventListener("resize", resize);

  if (playing) {
    rafId = requestAnimationFrame(animate);
  } else {
    // Render one rich frame for reduced-motion users
    uniforms.u_time.value = t;
    minigl.render();
  }

  return {
    pause: () => {
      playing = false;
      cancelAnimationFrame(rafId);
    },
    play: () => {
      if (destroyed || reducedMotion) return;
      if (!playing) {
        playing = true;
        last = 0;
        rafId = requestAnimationFrame(animate);
      }
    },
    destroy: () => {
      destroyed = true;
      playing = false;
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    },
  };
}
