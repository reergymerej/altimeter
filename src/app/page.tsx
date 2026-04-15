'use client'

import Image from 'next/image'
import { useState, useEffect } from 'react'

export default function Home() {
    const [rotation, setRotation] = useState(0)

    useEffect(() => {
        const interval = setInterval(() => {
            setRotation(Math.floor(Math.random() * 360))
        }, 1000)

        return () => clearInterval(interval)
    }, [])


  return (
    <div className="fixed inset-0 bg-black flex items-center justify-center">
      <div className="relative inline-block">
        <Image
          src="/altimeter.png"
          alt="Altimeter"
          width={400}
          height={400}
          className="w-auto h-auto max-w-[80vw] max-h-[80vh] object-contain block"
          priority
        />
        {/* Horizontal arrow with tail centered in container */}
        <div className="absolute border-width-2 border-green-300"
            style={{
                position: 'absolute',
                top: 'calc(50% - 70px)', // Center the arrow vertically
                left: 'calc(50% - 20px)', // Center the arrow horizontally
                rotate: `${rotation}deg`, // Rotate the arrow to point right
                transformOrigin: 'bottom center', // Set the transform origin to the bottom center of the arrow
            }}
        >
          <svg
            className="text-black transform"
            style={{
              width: 40,
              height: 80,
            }}
            viewBox="0 0 60 200"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="xMidYMid meet"
          >
            <path
              d="M25 200V40H15L30 0L45 40H35V200H25Z"
              fill="currentColor"
            />
          </svg>
        </div>
      </div>
    </div>
  )
}