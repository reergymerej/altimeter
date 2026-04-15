import Image from 'next/image'

export default function Home() {
  return (
    <div className="fixed inset-0 bg-black flex items-center justify-center">
      <div className="relative w-full h-full max-w-2xl max-h-2xl flex items-center justify-center">
        <Image
          src="/altimeter.png"
          alt="Altimeter"
          width={400}
          height={400}
          className="w-auto h-auto max-w-[80vw] max-h-[80vh] object-contain"
          priority
        />
        {/* Black vertical arrow centered on top of image - scales with image */}
        <div className="absolute inset-0 flex items-center justify-center">
          <svg
            className="w-[15%] h-[50%] text-black"
            viewBox="0 0 60 200"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="xMidYMid meet"
          >
            <path
              d="M30 0L50 30H40V200H20V30H10L30 0Z"
              fill="currentColor"
            />
          </svg>
        </div>
      </div>
    </div>
  )
}