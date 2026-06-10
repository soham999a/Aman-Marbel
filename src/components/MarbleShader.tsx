'use client'

import { useEffect, useRef } from 'react'

export default function MarbleShader({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const cvs = canvasRef.current!
    const gl = cvs.getContext('webgl') || cvs.getContext('experimental-webgl') as WebGLRenderingContext | null
    if (!gl) return

    function syncSize() {
      const w = cvs.clientWidth || 1280
      const h = cvs.clientHeight || 720
      if (cvs.width !== w || cvs.height !== h) {
        cvs.width = w
        cvs.height = h
      }
    }

    if (typeof ResizeObserver !== 'undefined') {
      new ResizeObserver(syncSize).observe(cvs)
    }
    syncSize()

    const vs = `attribute vec2 a_position;
varying vec2 v_texCoord;
void main() {
  v_texCoord = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}`

    const fs = `precision highp float;
varying vec2 v_texCoord;
uniform float u_time;
uniform vec2 u_resolution;

float noise(vec2 p) {
    return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
}

void main() {
    vec2 uv = v_texCoord;
    float n = 0.0;
    vec2 p = uv * 3.0;
    for(float i=1.0; i<6.0; i++) {
        p += vec2(0.7/i*sin(i*p.y+u_time*0.1 + 0.3*i), 0.4/i*sin(i*p.x+u_time*0.1 + 0.5*i));
        n += 0.5/i * sin(p.x + p.y);
    }
    vec3 charcoal = vec3(0.118, 0.118, 0.118);
    vec3 gold = vec3(0.784, 0.631, 0.396);
    float mask = smoothstep(0.1, 0.4, n);
    vec3 color = mix(charcoal, gold * 0.4, mask * 0.3);
    color += 0.05 * sin(uv.y * 10.0 + u_time * 0.2);
    gl_FragColor = vec4(color, 1.0);
}`

    const prog = gl.createProgram()!
    function createShader(type: number, src: string) {
      const s = gl!.createShader(type)!
      gl!.shaderSource(s, src)
      gl!.compileShader(s)
      return s
    }
    const g2 = gl
    g2.attachShader(prog, createShader(g2.VERTEX_SHADER, vs))
    g2.attachShader(prog, createShader(g2.FRAGMENT_SHADER, fs))
    g2.linkProgram(prog)
    g2.useProgram(prog)

    const buf = g2.createBuffer()!
    g2.bindBuffer(g2.ARRAY_BUFFER, buf)
    g2.bufferData(g2.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), g2.STATIC_DRAW)

    const pos = g2.getAttribLocation(prog, 'a_position')
    g2.enableVertexAttribArray(pos)
    g2.vertexAttribPointer(pos, 2, g2.FLOAT, false, 0, 0)

    const uTime = g2.getUniformLocation(prog, 'u_time')
    const uRes = g2.getUniformLocation(prog, 'u_resolution')

    let mouse = { x: cvs.width / 2, y: cvs.height / 2 }
    const handleMouse = (event: MouseEvent) => {
      const rect = cvs.getBoundingClientRect()
      if (rect.width && rect.height) {
        mouse.x = ((event.clientX - rect.left) / rect.width) * cvs.width
        mouse.y = (1.0 - (event.clientY - rect.top) / rect.height) * cvs.height
      }
    }
    window.addEventListener('mousemove', handleMouse)

    function render(t: number) {
      if (typeof ResizeObserver === 'undefined') syncSize()
      g2.viewport(0, 0, cvs.width, cvs.height)
      if (uTime) g2.uniform1f(uTime, t * 0.001)
      if (uRes) g2.uniform2f(uRes, cvs.width, cvs.height)
      g2.drawArrays(g2.TRIANGLE_STRIP, 0, 4)
      animId = requestAnimationFrame(render)
    }

    let animId = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('mousemove', handleMouse)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{ display: 'block', width: '100%', height: '100%' }}
    />
  )
}
