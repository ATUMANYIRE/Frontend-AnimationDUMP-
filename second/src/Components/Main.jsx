import React, { useRef, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'

function Model({ mouse }) {
  const { scene } = useGLTF('/sofa.glb')
  const ref = useRef()


  useFrame(() => {
    if (ref.current) {
      ref.current.rotation.y += (mouse.current.x * 0.3 - ref.current.rotation.y) * 0.05
      ref.current.rotation.x += (mouse.current.y * 0.2 - ref.current.rotation.x) * 0.05
    }
  })

  
  return <primitive ref={ref} object={scene} scale={3.5} position={[0, -1.8, -1]} />
}

const Main = () => {
  const mouse = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <div className="relative w-full h-screen bg-[#a0a8b0] overflow-hidden">
      
      <div className="absolute inset-0 z-0 opacity-60">
        <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
          <ambientLight intensity={0.7} />
          <directionalLight position={[2, 5, 5]} intensity={1} />
          <Model mouse={mouse} />
        </Canvas>
      </div>

      
      <div className="relative z-10 flex justify-center items-center h-full pointer-events-none">
        <p className="font-dancing text-white text-[19rem] font-bold tracking-wide drop-shadow-2xl">
          Vision
        </p>
      </div>
    </div>
  )
}

export default Main
