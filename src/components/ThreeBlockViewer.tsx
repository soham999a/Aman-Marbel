'use client'

import { useEffect, useRef } from 'react'

export default function ThreeBlockViewer({ className = '' }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let scene: any, camera: any, renderer: any, block: any, animId: number

    const init = async () => {
      const THREE = await import('three')

      const width = container.clientWidth || window.innerWidth
      const height = container.clientHeight || window.innerHeight

      scene = new THREE.Scene()
      camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000)
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
      renderer.setSize(width, height)
      renderer.setPixelRatio(window.devicePixelRatio)
      container.appendChild(renderer.domElement)

      const geometry = new THREE.BoxGeometry(2, 3, 0.5)
      const material = new THREE.MeshPhongMaterial({
        color: 0xf5f2eb,
        specular: 0x8b7355,
        shininess: 100,
      })

      block = new THREE.Mesh(geometry, material)
      scene.add(block)

      const ambientLight = new THREE.AmbientLight(0xffffff, 0.5)
      scene.add(ambientLight)

      const pointLight = new THREE.PointLight(0xc8a165, 1)
      pointLight.position.set(5, 5, 5)
      scene.add(pointLight)

      camera.position.z = 7

      const animate = () => {
        animId = requestAnimationFrame(animate)
        block.rotation.y += 0.005
        block.rotation.x += 0.002
        renderer.render(scene, camera)
      }
      animate()

      const handleResize = () => {
        const w = container.clientWidth || window.innerWidth
        const h = container.clientHeight || window.innerHeight
        renderer.setSize(w, h)
        camera.aspect = w / h
        camera.updateProjectionMatrix()
      }
      window.addEventListener('resize', handleResize)
      ;(window as any).__threeResizeHandler = handleResize
    }

    init()

    return () => {
      if (animId) cancelAnimationFrame(animId)
      if (renderer) {
        renderer.dispose()
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement)
        }
      }
      const handler = (window as any).__threeResizeHandler
      if (handler) window.removeEventListener('resize', handler)
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className={className}
    />
  )
}
