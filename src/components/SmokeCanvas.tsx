import { useEffect, useRef } from 'react'
import { smoke } from '../lib/smoke'

const VERT = /* glsl */ `
attribute vec2 aPos;
void main() {
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`

/*
  Fumaça de incenso: ruído fractal dobrado sobre si mesmo (domain warping),
  subindo devagar. As cores são as da marca: vinho, carmim e dourado.
*/
const FRAG = /* glsl */ `
precision highp float;

uniform vec2 uRes;
uniform float uTime;
uniform float uScroll;
uniform float uIntensity;
uniform float uWarmth;
uniform float uGather;
uniform vec2 uPointer;
uniform float uPointerPower;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = m * p;
    a *= 0.5;
  }
  return v;
}

// Cristas do ruído viram fios finos, como os de um incenso.
float strand(float n) {
  n = 1.0 - abs(2.0 * n - 1.0);
  return n * n * n;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / min(uRes.x, uRes.y);
  float t = uTime * 0.04;

  // O toque/cursor abre um redemoinho na fumaça.
  vec2 d = p - uPointer;
  float near = exp(-dot(d, d) * 5.0) * uPointerPower;
  vec2 q = p * vec2(1.3, 1.1) + near * 0.4 * vec2(-d.y, d.x);

  // A fumaça sobe com o tempo e acompanha a rolagem da página.
  q.y -= t * 1.5 + uScroll * 0.5;
  q.x += sin(q.y * 0.8 + t * 1.3) * 0.1;

  vec2 w1 = vec2(fbm(q + vec2(0.0, t)), fbm(q + vec2(5.2, 1.3) - t));
  vec2 w2 = vec2(
    fbm(q + 3.0 * w1 + vec2(1.7, 9.2) + 0.6 * t),
    fbm(q + 3.0 * w1 + vec2(8.3, 2.8) - 0.5 * t)
  );

  // Corpo: a névoa larga. Fios: os filamentos brilhantes dentro dela.
  float body = smoothstep(0.34, 0.78, fbm(q + 2.8 * w2));
  float strands = strand(fbm(q * 1.15 + 3.4 * w2 + vec2(3.1, 7.7)));
  strands += 0.6 * strand(fbm(q * 2.1 - 2.2 * w1 + vec2(9.4, 0.6) + 0.3 * t));

  // A fumaça nasce na base da tela e se desfaz ao subir.
  float rise = smoothstep(1.05, 0.05, uv.y);
  float density = body * rise * uIntensity;

  vec3 noite = vec3(0.110, 0.0, 0.0);
  vec3 oxblood = vec3(0.282, 0.0, 0.0);
  vec3 crimson = vec3(0.486, 0.0, 0.043);
  vec3 amber = vec3(0.906, 0.655, 0.329);
  vec3 bone = vec3(0.922, 0.875, 0.812);

  // Base: vinho no alto, noite na base, com um halo carmim no terço superior.
  vec3 col = mix(noite, oxblood, smoothstep(-0.15, 0.85, uv.y));
  float halo = exp(-pow(length((uv - vec2(0.5, 0.74)) * vec2(1.0, 1.3)), 2.0) * 3.0);
  col += crimson * halo * 0.6;

  col += crimson * density * 0.42;
  vec3 glow = mix(crimson * 1.6, mix(amber, bone, 0.2), clamp(uWarmth * (0.5 + 1.1 * w2.y), 0.0, 1.0));
  col += glow * strands * density * 0.4;

  // Brasa: um brilho âmbar se acende atrás do botão na chamada final.
  vec2 e = p - vec2(0.0, -0.06);
  float ember = exp(-dot(e, e) * 3.2);
  col += amber * ember * uGather * (0.07 + 0.22 * strands * body);
  col += crimson * ember * uGather * 0.12;

  // Vinheta para o texto respirar nas bordas.
  float vig = smoothstep(1.3, 0.3, length((uv - 0.5) * vec2(1.05, 1.0)));
  col *= mix(0.5, 1.0, vig);

  // Ruído fino contra faixas de degradê.
  col += (hash(gl_FragCoord.xy + fract(uTime)) - 0.5) / 255.0 * 2.0;

  gl_FragColor = vec4(col, 1.0);
}
`

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)
  if (!shader) return null
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.warn('[smoke] shader:', gl.getShaderInfoLog(shader))
    gl.deleteShader(shader)
    return null
  }
  return shader
}

/**
 * Fundo fixo da página. Se o WebGL falhar, o canvas some e fica o degradê do body.
 */
export function SmokeCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return

    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'low-power',
    })
    const vert = gl && compile(gl, gl.VERTEX_SHADER, VERT)
    const frag = gl && compile(gl, gl.FRAGMENT_SHADER, FRAG)
    const program = gl?.createProgram()
    if (!gl || !vert || !frag || !program) {
      canvas.style.display = 'none'
      return
    }
    gl.attachShader(program, vert)
    gl.attachShader(program, frag)
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      canvas.style.display = 'none'
      return
    }
    gl.useProgram(program)

    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const aPos = gl.getAttribLocation(program, 'aPos')
    gl.enableVertexAttribArray(aPos)
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)

    const u = {
      res: gl.getUniformLocation(program, 'uRes'),
      time: gl.getUniformLocation(program, 'uTime'),
      scroll: gl.getUniformLocation(program, 'uScroll'),
      intensity: gl.getUniformLocation(program, 'uIntensity'),
      warmth: gl.getUniformLocation(program, 'uWarmth'),
      gather: gl.getUniformLocation(program, 'uGather'),
      pointer: gl.getUniformLocation(program, 'uPointer'),
      pointerPower: gl.getUniformLocation(program, 'uPointerPower'),
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const coarse = window.matchMedia('(pointer: coarse)').matches

    // A fumaça é suave por natureza: renderizar abaixo da resolução da tela poupa bateria sem perda visível.
    const scale = coarse ? 0.6 : 0.66
    let width = 0
    let height = 0
    const resize = () => {
      const w = Math.max(2, Math.round(canvas.clientWidth * scale))
      const h = Math.max(2, Math.round(canvas.clientHeight * scale))
      if (w === width && h === height) return
      width = w
      height = h
      canvas.width = w
      canvas.height = h
      gl.viewport(0, 0, w, h)
      if (reduced.matches) draw(0)
    }

    // Posição do toque/cursor em coordenadas do shader, com suavização.
    const pointer = { x: 0, y: 0.2, tx: 0, ty: 0.2, power: 0, tpower: 0 }
    const onPointer = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      const min = Math.min(rect.width, rect.height)
      pointer.tx = (e.clientX - rect.left - rect.width / 2) / min
      pointer.ty = -(e.clientY - rect.top - rect.height / 2) / min
      pointer.tpower = 1
    }
    const onPointerEnd = () => {
      pointer.tpower = 0
    }

    const draw = (seconds: number) => {
      pointer.x += (pointer.tx - pointer.x) * 0.06
      pointer.y += (pointer.ty - pointer.y) * 0.06
      pointer.power += (pointer.tpower - pointer.power) * 0.04

      gl.uniform2f(u.res, width, height)
      gl.uniform1f(u.time, seconds)
      gl.uniform1f(u.scroll, smoke.scroll)
      gl.uniform1f(u.intensity, smoke.intensity)
      gl.uniform1f(u.warmth, smoke.warmth)
      gl.uniform1f(u.gather, smoke.gather)
      gl.uniform2f(u.pointer, pointer.x, pointer.y)
      gl.uniform1f(u.pointerPower, pointer.power)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }

    let frame = 0
    const start = performance.now()
    const loop = (now: number) => {
      draw((now - start) / 1000)
      frame = requestAnimationFrame(loop)
    }
    const play = () => {
      cancelAnimationFrame(frame)
      if (reduced.matches) {
        // Sem movimento: um quadro estático, redesenhado só quando a página rola.
        draw(0)
        return
      }
      if (!document.hidden) frame = requestAnimationFrame(loop)
    }
    const onScrollStatic = () => {
      if (reduced.matches) draw(0)
    }

    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    resize()
    play()

    window.addEventListener('pointermove', onPointer, { passive: true })
    window.addEventListener('pointerdown', onPointer, { passive: true })
    window.addEventListener('pointerup', onPointerEnd, { passive: true })
    window.addEventListener('pointercancel', onPointerEnd, { passive: true })
    window.addEventListener('scroll', onScrollStatic, { passive: true })
    document.addEventListener('visibilitychange', play)
    reduced.addEventListener('change', play)

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('pointermove', onPointer)
      window.removeEventListener('pointerdown', onPointer)
      window.removeEventListener('pointerup', onPointerEnd)
      window.removeEventListener('pointercancel', onPointerEnd)
      window.removeEventListener('scroll', onScrollStatic)
      document.removeEventListener('visibilitychange', play)
      reduced.removeEventListener('change', play)
    }
  }, [])

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-lvh w-full"
    />
  )
}
