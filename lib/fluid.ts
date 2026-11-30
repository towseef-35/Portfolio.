type FBO = {
  tex: WebGLTexture;
  fb: WebGLFramebuffer;
  w: number;
  h: number;
};

type DoubleFBO = {
  read: FBO;
  write: FBO;
  swap: () => void;
  resize: (w: number, h: number) => void;
  destroy: () => void;
};

const VERT = `#version 300 es
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}
`;

const BASE = `#version 300 es
precision highp float;
out vec4 frag;
uniform vec2 uTexel;
`;

const ADVECT = `${BASE}
uniform sampler2D uSource;
uniform sampler2D uVelocity;
uniform float uDt;
uniform float uDissipation;
uniform float uDecay;
uniform float uVelScale;
void main() {
  vec2 uv = gl_FragCoord.xy * uTexel;
  vec2 vel = texture(uVelocity, uv).xy * 2.0 - 1.0;
  vec2 coord = clamp(uv - vel * uDt * uVelScale, vec2(0.0), vec2(1.0));
  vec4 sampleColor = texture(uSource, coord);
  if (uDecay > 0.5) {
    vec2 v = sampleColor.xy * 2.0 - 1.0;
    v *= exp(-uDissipation * uDt);
    frag = vec4(v * 0.5 + 0.5, 0.0, 1.0);
  } else {
    frag = sampleColor * exp(-uDissipation * uDt);
  }
}
`;

const SPLAT_VEL = `${BASE}
uniform sampler2D uTarget;
uniform vec2 uPoint;
uniform vec2 uForce;
uniform float uRadius;
uniform float uAspect;
void main() {
  vec2 uv = gl_FragCoord.xy * uTexel;
  vec2 p = uv - uPoint;
  p.x *= uAspect;
  float falloff = exp(-dot(p, p) / uRadius);
  vec2 vel = texture(uTarget, uv).xy * 2.0 - 1.0;
  vel += uForce * falloff;
  vel = clamp(vel, vec2(-0.98), vec2(0.98));
  frag = vec4(vel * 0.5 + 0.5, 0.0, 1.0);
}
`;

const SPLAT_DYE = `${BASE}
uniform sampler2D uTarget;
uniform vec2 uPoint;
uniform vec3 uColor;
uniform float uRadius;
uniform float uAspect;
uniform float uAmount;
void main() {
  vec2 uv = gl_FragCoord.xy * uTexel;
  vec2 p = uv - uPoint;
  p.x *= uAspect;
  float falloff = exp(-dot(p, p) / uRadius);
  vec3 dye = texture(uTarget, uv).rgb;
  float stamp = clamp(falloff * uAmount, 0.0, 0.92);
  dye = mix(dye, uColor, stamp);
  frag = vec4(dye, 1.0);
}
`;

const CURL = `${BASE}
uniform sampler2D uVelocity;
void main() {
  vec2 uv = gl_FragCoord.xy * uTexel;
  float l = texture(uVelocity, uv - vec2(uTexel.x, 0.0)).y * 2.0 - 1.0;
  float r = texture(uVelocity, uv + vec2(uTexel.x, 0.0)).y * 2.0 - 1.0;
  float t = texture(uVelocity, uv + vec2(0.0, uTexel.y)).x * 2.0 - 1.0;
  float b = texture(uVelocity, uv - vec2(0.0, uTexel.y)).x * 2.0 - 1.0;
  float vorticity = r - l - t + b;
  frag = vec4(vorticity * 0.5 + 0.5, 0.0, 0.0, 1.0);
}
`;

const VORTICITY = `${BASE}
uniform sampler2D uVelocity;
uniform sampler2D uCurl;
uniform float uCurlStrength;
uniform float uDt;
void main() {
  vec2 uv = gl_FragCoord.xy * uTexel;
  float l = texture(uCurl, uv - vec2(uTexel.x, 0.0)).x * 2.0 - 1.0;
  float r = texture(uCurl, uv + vec2(uTexel.x, 0.0)).x * 2.0 - 1.0;
  float t = texture(uCurl, uv + vec2(0.0, uTexel.y)).x * 2.0 - 1.0;
  float b = texture(uCurl, uv - vec2(0.0, uTexel.y)).x * 2.0 - 1.0;
  float c = texture(uCurl, uv).x * 2.0 - 1.0;
  vec2 force = vec2(abs(t) - abs(b), abs(r) - abs(l));
  float len = length(force) + 1e-4;
  force = force / len * uCurlStrength * c;
  force.y *= -1.0;
  vec2 vel = texture(uVelocity, uv).xy * 2.0 - 1.0;
  vel += force * uDt;
  vel = clamp(vel, vec2(-0.98), vec2(0.98));
  frag = vec4(vel * 0.5 + 0.5, 0.0, 1.0);
}
`;

const DIVERGENCE = `${BASE}
uniform sampler2D uVelocity;
void main() {
  vec2 uv = gl_FragCoord.xy * uTexel;
  float l = texture(uVelocity, uv - vec2(uTexel.x, 0.0)).x * 2.0 - 1.0;
  float r = texture(uVelocity, uv + vec2(uTexel.x, 0.0)).x * 2.0 - 1.0;
  float t = texture(uVelocity, uv + vec2(0.0, uTexel.y)).y * 2.0 - 1.0;
  float b = texture(uVelocity, uv - vec2(0.0, uTexel.y)).y * 2.0 - 1.0;
  float div = 0.5 * (r - l + t - b);
  frag = vec4(div * 0.5 + 0.5, 0.0, 0.0, 1.0);
}
`;

const CLEAR = `${BASE}
uniform float uValue;
void main() {
  frag = vec4(uValue, 0.0, 0.0, 1.0);
}
`;

const PRESSURE = `${BASE}
uniform sampler2D uPressure;
uniform sampler2D uDivergence;
void main() {
  vec2 uv = gl_FragCoord.xy * uTexel;
  float l = texture(uPressure, uv - vec2(uTexel.x, 0.0)).x * 2.0 - 1.0;
  float r = texture(uPressure, uv + vec2(uTexel.x, 0.0)).x * 2.0 - 1.0;
  float t = texture(uPressure, uv + vec2(0.0, uTexel.y)).x * 2.0 - 1.0;
  float b = texture(uPressure, uv - vec2(0.0, uTexel.y)).x * 2.0 - 1.0;
  float div = texture(uDivergence, uv).x * 2.0 - 1.0;
  float p = (l + r + b + t - div) * 0.25;
  frag = vec4(p * 0.5 + 0.5, 0.0, 0.0, 1.0);
}
`;

const GRADIENT = `${BASE}
uniform sampler2D uPressure;
uniform sampler2D uVelocity;
void main() {
  vec2 uv = gl_FragCoord.xy * uTexel;
  float l = texture(uPressure, uv - vec2(uTexel.x, 0.0)).x * 2.0 - 1.0;
  float r = texture(uPressure, uv + vec2(uTexel.x, 0.0)).x * 2.0 - 1.0;
  float t = texture(uPressure, uv + vec2(0.0, uTexel.y)).x * 2.0 - 1.0;
  float b = texture(uPressure, uv - vec2(0.0, uTexel.y)).x * 2.0 - 1.0;
  vec2 vel = texture(uVelocity, uv).xy * 2.0 - 1.0;
  vel.xy -= vec2(r - l, t - b);
  vel = clamp(vel, vec2(-0.98), vec2(0.98));
  frag = vec4(vel * 0.5 + 0.5, 0.0, 1.0);
}
`;

const DISPLAY = `${BASE}
uniform sampler2D uDye;
uniform float uGain;
uniform float uAlpha;
void main() {
  vec2 uv = gl_FragCoord.xy * uTexel;
  vec3 dye = texture(uDye, uv).rgb;
  float density = max(dye.r, max(dye.g, dye.b));
  float luma = dot(dye, vec3(0.299, 0.587, 0.114));
  vec3 color = mix(vec3(luma), dye, 1.7);
  float alpha = (1.0 - exp(-density * uGain)) * uAlpha;
  frag = vec4(clamp(color, 0.0, 1.0), alpha);
}
`;

const PALETTE = [
  [0.278, 0.482, 1],
  [0.259, 0.851, 0.91],
  [0.584, 0.396, 1],
  [0.765, 0.643, 1],
];

function compile(gl: WebGL2RenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source.replace(/\r/g, ""));
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function program(gl: WebGL2RenderingContext, fragment: string) {
  const vs = compile(gl, gl.VERTEX_SHADER, VERT);
  const fs = compile(gl, gl.FRAGMENT_SHADER, fragment);
  if (!vs || !fs) {
    if (vs) gl.deleteShader(vs);
    if (fs) gl.deleteShader(fs);
    return null;
  }
  const prog = gl.createProgram();
  if (!prog) return null;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    gl.deleteProgram(prog);
    return null;
  }
  return prog;
}

function makeFBO(gl: WebGL2RenderingContext, w: number, h: number, clear = 0): FBO | null {
  const tex = gl.createTexture();
  const fb = gl.createFramebuffer();
  if (!tex || !fb) return null;
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
  gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
  if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) {
    gl.deleteTexture(tex);
    gl.deleteFramebuffer(fb);
    return null;
  }
  gl.viewport(0, 0, w, h);
  gl.clearColor(clear, clear, clear, 1);
  gl.clear(gl.COLOR_BUFFER_BIT);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  return { tex, fb, w, h };
}

function doubleFBO(gl: WebGL2RenderingContext, w: number, h: number, clear = 0): DoubleFBO | null {
  let a = makeFBO(gl, w, h, clear);
  let b = makeFBO(gl, w, h, clear);
  if (!a || !b) return null;
  const destroyOne = (fbo: FBO) => {
    gl.deleteTexture(fbo.tex);
    gl.deleteFramebuffer(fbo.fb);
  };
  return {
    get read() {
      return a as FBO;
    },
    get write() {
      return b as FBO;
    },
    swap() {
      const next = a;
      a = b;
      b = next;
    },
    resize(nw, nh) {
      destroyOne(a as FBO);
      destroyOne(b as FBO);
      a = makeFBO(gl, nw, nh, clear);
      b = makeFBO(gl, nw, nh, clear);
    },
    destroy() {
      if (a) destroyOne(a);
      if (b) destroyOne(b);
    },
  };
}

function loc(gl: WebGL2RenderingContext, prog: WebGLProgram, name: string) {
  return gl.getUniformLocation(prog, name);
}

export function startFluid(canvas: HTMLCanvasElement) {
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const narrow = window.matchMedia("(max-width: 900px)").matches;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  const cores = navigator.hardwareConcurrency || 8;
  if (reduce || nav.connection?.saveData || cores <= 2) return null;

  const gl = canvas.getContext("webgl2", {
    alpha: true,
    premultipliedAlpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: "high-performance",
    preserveDrawingBuffer: true,
  });
  if (!gl || gl.isContextLost()) return null;

  const vao = gl.createVertexArray();
  if (!vao) return null;
  gl.bindVertexArray(vao);

  const lite = !fine || narrow || cores <= 4 || (nav.deviceMemory ?? 8) <= 4;
  const compiled = {
    advect: program(gl, ADVECT),
    splatVel: program(gl, SPLAT_VEL),
    splatDye: program(gl, SPLAT_DYE),
    curl: program(gl, CURL),
    vorticity: program(gl, VORTICITY),
    divergence: program(gl, DIVERGENCE),
    clear: program(gl, CLEAR),
    pressure: program(gl, PRESSURE),
    gradient: program(gl, GRADIENT),
    display: program(gl, DISPLAY),
  };
  const created = Object.values(compiled).filter((item): item is WebGLProgram => Boolean(item));
  const dropPrograms = () => {
    for (const item of created) gl.deleteProgram(item);
    gl.deleteVertexArray(vao);
  };
  if (created.length !== Object.keys(compiled).length) {
    dropPrograms();
    return null;
  }
  const prog = compiled as { [K in keyof typeof compiled]: WebGLProgram };

  let velocity: DoubleFBO | null = null;
  let dye: DoubleFBO | null = null;
  let pressure: DoubleFBO | null = null;
  let divergence: FBO | null = null;
  let curl: FBO | null = null;
  let running = false;
  let presence = 1;
  let vivid = document.documentElement.dataset.theme === "dark";
  let frame = 0;
  let last = performance.now();
  let lastMove = 0;
  let prevX = 0;
  let prevY = 0;
  let hasPointer = false;
  let trail = 0;
  const queue: { x: number; y: number; dx: number; dy: number }[] = [];

  const destroyTargets = () => {
    velocity?.destroy();
    dye?.destroy();
    pressure?.destroy();
    if (divergence) {
      gl.deleteTexture(divergence.tex);
      gl.deleteFramebuffer(divergence.fb);
    }
    if (curl) {
      gl.deleteTexture(curl.tex);
      gl.deleteFramebuffer(curl.fb);
    }
    velocity = dye = pressure = null;
    divergence = curl = null;
  };

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, lite ? 1 : 1.35);
    const w = Math.max(1, Math.round(window.innerWidth * dpr));
    const h = Math.max(1, Math.round(window.innerHeight * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    const simW = Math.max(96, Math.min(lite ? 150 : 240, Math.round(w / (lite ? 7 : 4.5))));
    const simH = Math.max(64, Math.round(simW * (h / w)));
    const dyeW = Math.min(lite ? 340 : 560, simW * 2);
    const dyeH = Math.max(64, Math.round(dyeW * (h / w)));
    destroyTargets();
    velocity = doubleFBO(gl, simW, simH, 0.5);
    dye = doubleFBO(gl, dyeW, dyeH, 0);
    pressure = doubleFBO(gl, simW, simH, 0.5);
    divergence = makeFBO(gl, simW, simH);
    curl = makeFBO(gl, simW, simH);
  };

  const bind = (unit: number, texture: WebGLTexture) => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, texture);
  };

  const draw = (target: FBO | null, shader: WebGLProgram, set: () => void) => {
    gl.useProgram(shader);
    gl.bindFramebuffer(gl.FRAMEBUFFER, target ? target.fb : null);
    const w = target ? target.w : gl.drawingBufferWidth;
    const h = target ? target.h : gl.drawingBufferHeight;
    gl.viewport(0, 0, w, h);
    const texel = loc(gl, shader, "uTexel");
    if (texel) gl.uniform2f(texel, 1 / w, 1 / h);
    set();
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const splat = (x: number, y: number, dx: number, dy: number) => {
    if (!velocity || !dye) return;
    const pixels = Math.hypot(dx, dy) * window.innerWidth;
    const force = Math.max(0.16, Math.min(pixels / 90, 1.6)) * (lite ? 0.7 : 0.9);
    const radius = (lite ? 0.0034 : 0.0018) + Math.min(pixels, 280) * 0.000012;
    const aspect = canvas.width / canvas.height;
    const nx = dx / (Math.hypot(dx, dy) || 1);
    const ny = dy / (Math.hypot(dx, dy) || 1);
    trail = (trail + Math.max(pixels, 8) * 0.0035) % PALETTE.length;
    const index = Math.floor(trail) % PALETTE.length;
    const next = PALETTE[(index + 1) % PALETTE.length];
    const mix = trail - index;
    const color = PALETTE[index].map((channel, i) => channel * (1 - mix) + next[i] * mix);

    draw(velocity.write, prog.splatVel, () => {
      bind(0, velocity!.read.tex);
      gl.uniform1i(loc(gl, prog.splatVel, "uTarget"), 0);
      gl.uniform2f(loc(gl, prog.splatVel, "uPoint"), x, y);
      gl.uniform2f(loc(gl, prog.splatVel, "uForce"), nx * force, ny * force);
      gl.uniform1f(loc(gl, prog.splatVel, "uRadius"), radius);
      gl.uniform1f(loc(gl, prog.splatVel, "uAspect"), aspect);
    });
    velocity.swap();

    const amount = vivid ? 0.82 : 0.7;
    draw(dye.write, prog.splatDye, () => {
      bind(0, dye!.read.tex);
      gl.uniform1i(loc(gl, prog.splatDye, "uTarget"), 0);
      gl.uniform2f(loc(gl, prog.splatDye, "uPoint"), x, y);
      gl.uniform3f(loc(gl, prog.splatDye, "uColor"), color[0], color[1], color[2]);
      gl.uniform1f(loc(gl, prog.splatDye, "uRadius"), radius * 1.35);
      gl.uniform1f(loc(gl, prog.splatDye, "uAspect"), aspect);
      gl.uniform1f(loc(gl, prog.splatDye, "uAmount"), amount);
    });
    dye.swap();
  };

  const step = (dt: number) => {
    if (!velocity || !dye || !pressure || !divergence || !curl) return;
    gl.disable(gl.BLEND);

    draw(curl, prog.curl, () => {
      bind(0, velocity!.read.tex);
      gl.uniform1i(loc(gl, prog.curl, "uVelocity"), 0);
    });

    draw(velocity.write, prog.vorticity, () => {
      bind(0, velocity!.read.tex);
      bind(1, curl!.tex);
      gl.uniform1i(loc(gl, prog.vorticity, "uVelocity"), 0);
      gl.uniform1i(loc(gl, prog.vorticity, "uCurl"), 1);
      gl.uniform1f(loc(gl, prog.vorticity, "uCurlStrength"), lite ? 12 : 22);
      gl.uniform1f(loc(gl, prog.vorticity, "uDt"), dt);
    });
    velocity.swap();

    draw(divergence, prog.divergence, () => {
      bind(0, velocity!.read.tex);
      gl.uniform1i(loc(gl, prog.divergence, "uVelocity"), 0);
    });

    draw(pressure.write, prog.clear, () => {
      gl.uniform1f(loc(gl, prog.clear, "uValue"), 0.5);
    });
    pressure.swap();

    const iterations = lite ? 10 : 18;
    for (let i = 0; i < iterations; i += 1) {
      draw(pressure.write, prog.pressure, () => {
        bind(0, pressure!.read.tex);
        bind(1, divergence!.tex);
        gl.uniform1i(loc(gl, prog.pressure, "uPressure"), 0);
        gl.uniform1i(loc(gl, prog.pressure, "uDivergence"), 1);
      });
      pressure.swap();
    }

    draw(velocity.write, prog.gradient, () => {
      bind(0, pressure!.read.tex);
      bind(1, velocity!.read.tex);
      gl.uniform1i(loc(gl, prog.gradient, "uPressure"), 0);
      gl.uniform1i(loc(gl, prog.gradient, "uVelocity"), 1);
    });
    velocity.swap();

    draw(velocity.write, prog.advect, () => {
      bind(0, velocity!.read.tex);
      bind(1, velocity!.read.tex);
      gl.uniform1i(loc(gl, prog.advect, "uSource"), 0);
      gl.uniform1i(loc(gl, prog.advect, "uVelocity"), 1);
      gl.uniform1f(loc(gl, prog.advect, "uDt"), dt);
      gl.uniform1f(loc(gl, prog.advect, "uDissipation"), 0.55);
      gl.uniform1f(loc(gl, prog.advect, "uDecay"), 1);
      gl.uniform1f(loc(gl, prog.advect, "uVelScale"), 0.42);
    });
    velocity.swap();

    draw(dye.write, prog.advect, () => {
      bind(0, dye!.read.tex);
      bind(1, velocity!.read.tex);
      gl.uniform1i(loc(gl, prog.advect, "uSource"), 0);
      gl.uniform1i(loc(gl, prog.advect, "uVelocity"), 1);
      gl.uniform1f(loc(gl, prog.advect, "uDt"), dt);
      gl.uniform1f(loc(gl, prog.advect, "uDissipation"), vivid ? 0.42 : 0.62);
      gl.uniform1f(loc(gl, prog.advect, "uDecay"), 0);
      gl.uniform1f(loc(gl, prog.advect, "uVelScale"), 0.9);
    });
    dye.swap();

    for (const stamp of queue) {
      const dist = Math.hypot(stamp.dx, stamp.dy) * window.innerWidth;
      const steps = Math.min(10, Math.max(1, Math.ceil(dist / (lite ? 18 : 10))));
      for (let i = 0; i < steps; i += 1) {
        const t = steps === 1 ? 1 : i / (steps - 1);
        splat(stamp.x - stamp.dx * (1 - t), stamp.y - stamp.dy * (1 - t), stamp.dx, stamp.dy);
      }
    }
    queue.length = 0;

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    draw(null, prog.display, () => {
      bind(0, dye!.read.tex);
      gl.uniform1i(loc(gl, prog.display, "uDye"), 0);
      gl.uniform1f(loc(gl, prog.display, "uGain"), vivid ? 3.2 : 2.8);
      gl.uniform1f(loc(gl, prog.display, "uAlpha"), (vivid ? 0.94 : 0.78) * presence);
    });
    gl.disable(gl.BLEND);
  };

  const loop = (now: number) => {
    if (!running) return;
    frame = requestAnimationFrame(loop);
    if (document.hidden) return;
    const dt = Math.min(0.033, (now - last) / 1000);
    last = now;
    const idle = now - lastMove;
    if (hasPointer && queue.length === 0 && idle > 2400) {
      running = false;
      cancelAnimationFrame(frame);
      if (dye) {
        gl.disable(gl.BLEND);
        draw(dye.write, prog.clear, () => gl.uniform1f(loc(gl, prog.clear, "uValue"), 0));
        dye.swap();
        draw(dye.write, prog.clear, () => gl.uniform1f(loc(gl, prog.clear, "uValue"), 0));
        dye.swap();
      }
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      return;
    }
    presence = idle > 800 ? Math.max(0, 1 - (idle - 800) / 1500) : 1;
    step(dt || 0.016);
  };

  const wake = () => {
    lastMove = performance.now();
    if (!running) {
      running = true;
      last = performance.now();
      frame = requestAnimationFrame(loop);
    }
  };

  const onPoint = (event: PointerEvent, seed: boolean) => {
    const under = document.elementFromPoint(event.clientX, event.clientY);
    const surface = under?.closest("[data-surface]")?.getAttribute("data-surface");
    vivid = document.documentElement.dataset.theme === "dark" || surface !== "light";
    const x = event.clientX / window.innerWidth;
    const y = 1 - event.clientY / window.innerHeight;
    if (seed || !hasPointer) {
      prevX = x;
      prevY = y;
      hasPointer = true;
      return;
    }
    queue.push({ x, y, dx: x - prevX, dy: y - prevY });
    prevX = x;
    prevY = y;
    wake();
  };

  const onDown = (event: PointerEvent) => {
    if (event.pointerType === "mouse") return;
    onPoint(event, true);
  };

  const onMove = (event: PointerEvent) => onPoint(event, false);

  const onResize = () => resize();
  const onHide = () => {
    if (document.hidden) {
      running = false;
      cancelAnimationFrame(frame);
    }
  };

  resize();
  if (!velocity || !dye || !pressure || !divergence || !curl) {
    destroyTargets();
    dropPrograms();
    return null;
  }

  window.addEventListener("pointerdown", onDown, { passive: true });
  window.addEventListener("pointermove", onMove, { passive: true });
  window.addEventListener("resize", onResize);
  document.addEventListener("visibilitychange", onHide);
  return () => {
    running = false;
    cancelAnimationFrame(frame);
    window.removeEventListener("pointerdown", onDown);
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("resize", onResize);
    document.removeEventListener("visibilitychange", onHide);
    destroyTargets();
    dropPrograms();
  };
}
