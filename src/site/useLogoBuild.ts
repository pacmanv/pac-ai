import { useEffect, useRef, useState } from 'react'
import mp4 from '../assets/brand/pacos-build.mp4'
import webm from '../assets/brand/pacos-build.webm'
import { REDUCED_MOTION } from '../fx/motion'

/** 'wait' until the clip can play, then 'playing', then 'done' (the still logo, for good) */
export type BuildState = 'wait' | 'playing' | 'done'

/** The clip is a bonus on larger screens. Same breakpoint as the phone styles in site.css. */
const WANTED = '(min-width: 761px)'
/** Must match --hold in site.css: after this the plain CSS entrance starts and the clip is dropped. */
const HOLD = 1800

/** The build plays once per visit, not on every return to the home page. */
let seen = false

const VERTEX = 'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}'
// The clip carries colour in its top two thirds and transparency, at half height, in the bottom third.
const FRAGMENT =
  'precision mediump float;uniform sampler2D t;varying vec2 v;void main(){float y=1.-v.y;vec3 c=texture2D(t,vec2(v.x,min(y,.998)*2./3.)).rgb;float a=texture2D(t,vec2(v.x,(2.+max(y,.004))/3.)).r;a=smoothstep(.04,.96,a);gl_FragColor=vec4(c*a,a);}'

/** Returns a function that draws the video's current frame, transparency included; null without WebGL. */
function painter(canvas: HTMLCanvasElement, video: HTMLVideoElement): (() => void) | null {
  const gl = canvas.getContext('webgl', { premultipliedAlpha: true })
  const program = gl?.createProgram()
  if (!gl || !program) return null
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type)
    if (!shader) return null
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null
  gl.useProgram(program)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0)
  gl.vertexAttribPointer(gl.getAttribLocation(program, 'p'), 2, gl.FLOAT, false, 0, 0)
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
  for (const side of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, side, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
  return () => {
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, video)
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
  }
}

/**
 * Plays the logo's build clip once over the still logo. Nothing waits for it: if it is not ready
 * within HOLD, or can't play at all, the CSS entrance in site.css runs instead.
 */
export function useLogoBuild() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [state, setState] = useState<BuildState>(seen ? 'done' : 'wait')

  useEffect(() => {
    const saveData = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData
    const target = canvas.current
    if (seen || !target || saveData || !matchMedia(WANTED).matches || matchMedia(REDUCED_MOTION).matches) return

    const video = document.createElement('video')
    video.muted = true
    video.playsInline = true
    video.preload = 'auto'
    video.src = video.canPlayType('video/webm; codecs="av01.0.08M.08"') ? webm : mp4

    let frame = 0
    let limit = 0
    const stop = () => {
      cancelAnimationFrame(frame)
      clearTimeout(limit)
      video.removeAttribute('src')
      video.load()
    }
    const finish = () => {
      setState('done')
      stop()
    }
    const start = async () => {
      seen = true
      // the CSS entrance's own clock says whether it is still holding
      const still = target.parentElement?.querySelector('.logo__section img')?.getAnimations()[0]
      const draw = Number(still?.currentTime ?? HOLD) < HOLD - 100 ? painter(target, video) : null
      if (!draw) return stop()
      try {
        await video.play()
      } catch {
        return stop() // autoplay refused, for example in low power mode
      }
      const loop = () => {
        draw()
        frame = requestAnimationFrame(loop)
      }
      loop()
      setState('playing')
      video.addEventListener('ended', finish, { once: true })
      limit = window.setTimeout(finish, 7000) // never leave the logo half built
    }
    video.addEventListener('canplaythrough', start, { once: true })
    return stop
  }, [])

  return { canvas, state }
}
