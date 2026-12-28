/**
 * A fullscreen WebGL "pixel field": slow noise drawn as chunky blocks, one
 * canvas pixel per block, in two near-black greys. Blocks close to the pointer
 * light up lime. It is the same pixel language as the headlines (pixelText.ts).
 * One triangle, one fragment shader, a few thousand fragments per frame.
 */

const VERT = /* glsl */ `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`

const FRAG = /* glsl */ `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;   // canvas pixels, origin bottom-left
uniform float uScroll; // page scroll in viewport heights
uniform float uEnergy; // 0..1, swells briefly on clicks and page changes

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}

float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 5; i++) { v += a * noise(p); p = m * p; a *= 0.5; }
  return v;
}

void main() {
  vec2 cell = floor(gl_FragCoord.xy);
  vec2 p = cell / uRes.y;
  vec2 m = uMouse / uRes.y;
  float t = uTime * 0.05;

  float f = fbm(p * 2.2 + vec2(t, uScroll * 0.35 - t * 0.6));
  // every block gets its own threshold, so the edges between tones break up into pixels
  float grit = hash(cell) - 0.5;
  float level = f + grit * 0.22;

  vec3 col = vec3(0.020, 0.024, 0.031);
  col = mix(col, vec3(0.043, 0.049, 0.060), step(0.52, level));
  col = mix(col, vec3(0.066, 0.074, 0.089), step(0.66, level));

  float d = length(p - m);
  float near = exp(-d * 9.0) * (0.55 + uEnergy) + uEnergy * 0.10;
  col = mix(col, vec3(0.78, 1.0, 0.24), step(0.93, hash(cell + 7.0) + near * 0.3) * min(near, 0.32));

  gl_FragColor = vec4(col, 1.0);
}
`

/** canvas pixels per CSS pixel: one block is 10 CSS pixels, scaled up crisp by the browser */
const RENDER_SCALE = 1 / 10

export class ShaderField {
  private gl: WebGLRenderingContext
  private program: WebGLProgram
  private buffer: WebGLBuffer | null
  private uniforms: Record<string, WebGLUniformLocation | null> = {}
  private raf = 0
  private start = performance.now()
  /** starts far off the canvas, so nothing lights up until a pointer moves */
  private mouse = { x: -9, y: -9, tx: -9, ty: -9 }
  private energy = 0
  private scroll = 0
  private running = false
  private readonly onResize = () => this.resize()
  private readonly onVisibility = () => (document.hidden ? this.stop() : this.play())

  private constructor(
    private canvas: HTMLCanvasElement,
    gl: WebGLRenderingContext,
    private animate: boolean,
  ) {
    this.gl = gl
    this.program = this.link()
    this.buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(this.program, 'aPos')
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
    for (const name of ['uRes', 'uTime', 'uMouse', 'uScroll', 'uEnergy']) {
      this.uniforms[name] = gl.getUniformLocation(this.program, name)
    }
    this.resize()
    window.addEventListener('resize', this.onResize)
    document.addEventListener('visibilitychange', this.onVisibility)
  }

  /** Returns null when WebGL is unavailable; the plain background behind the canvas then shows instead. */
  static create(canvas: HTMLCanvasElement, animate: boolean): ShaderField | null {
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' })
    if (!gl || gl.isContextLost()) return null
    try {
      return new ShaderField(canvas, gl, animate)
    } catch (err) {
      console.warn('ShaderField disabled:', err)
      return null
    }
  }

  private link(): WebGLProgram {
    const gl = this.gl
    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!
      gl.shaderSource(s, src)
      gl.compileShader(s)
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? 'shader')
      return s
    }
    const p = gl.createProgram()!
    gl.attachShader(p, compile(gl.VERTEX_SHADER, VERT))
    gl.attachShader(p, compile(gl.FRAGMENT_SHADER, FRAG))
    gl.linkProgram(p)
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) ?? 'link')
    gl.useProgram(p)
    return p
  }

  private resize() {
    const w = Math.max(1, Math.round(window.innerWidth * RENDER_SCALE))
    const h = Math.max(1, Math.round(window.innerHeight * RENDER_SCALE))
    this.canvas.width = w
    this.canvas.height = h
    this.gl.viewport(0, 0, w, h)
    if (!this.running) this.draw(performance.now())
  }

  /** pointer position in CSS pixels */
  pointer(x: number, y: number) {
    this.mouse.tx = x / window.innerWidth
    this.mouse.ty = 1 - y / window.innerHeight
    if (this.mouse.x < -1) {
      this.mouse.x = this.mouse.tx
      this.mouse.y = this.mouse.ty
    }
  }

  setScroll(viewports: number) {
    this.scroll = viewports
    if (!this.running) this.draw(performance.now())
  }

  /** a brief swell of brightness: clicks, page changes */
  pulse(amount = 1) {
    this.energy = Math.min(1.4, this.energy + amount)
  }

  play() {
    if (!this.animate || this.running || document.hidden) return
    this.running = true
    const loop = (now: number) => {
      this.draw(now)
      this.raf = requestAnimationFrame(loop)
    }
    this.raf = requestAnimationFrame(loop)
  }

  stop() {
    this.running = false
    cancelAnimationFrame(this.raf)
  }

  private draw(now: number) {
    const gl = this.gl
    const m = this.mouse
    m.x += (m.tx - m.x) * 0.06
    m.y += (m.ty - m.y) * 0.06
    this.energy *= 0.965
    const t = this.animate ? (now - this.start) / 1000 : 12
    gl.uniform2f(this.uniforms.uRes, this.canvas.width, this.canvas.height)
    gl.uniform1f(this.uniforms.uTime, t)
    gl.uniform2f(this.uniforms.uMouse, m.x * this.canvas.width, m.y * this.canvas.height)
    gl.uniform1f(this.uniforms.uScroll, this.scroll)
    gl.uniform1f(this.uniforms.uEnergy, this.energy)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }

  destroy() {
    this.stop()
    window.removeEventListener('resize', this.onResize)
    document.removeEventListener('visibilitychange', this.onVisibility)
    // free GPU resources but keep the context: React may mount this canvas again
    this.gl.deleteBuffer(this.buffer)
    this.gl.deleteProgram(this.program)
  }
}
