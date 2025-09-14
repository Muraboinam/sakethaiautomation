"use client"

import { memo, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react"
import {
  AnimatePresence,
  motion,
  useAnimation,
  useMotionValue,
  useTransform,
} from "framer-motion"

export const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect

type UseMediaQueryOptions = {
  defaultValue?: boolean
  initializeWithValue?: boolean
}

const IS_SERVER = typeof window === "undefined"

export function useMediaQuery(
  query: string,
  {
    defaultValue = false,
    initializeWithValue = true,
  }: UseMediaQueryOptions = {}
): boolean {
  const getMatches = (query: string): boolean => {
    if (IS_SERVER) {
      return defaultValue
    }
    return window.matchMedia(query).matches
  }

  const [matches, setMatches] = useState<boolean>(() => {
    if (initializeWithValue) {
      return getMatches(query)
    }
    return defaultValue
  })

  const handleChange = () => {
    setMatches(getMatches(query))
  }

  useIsomorphicLayoutEffect(() => {
    const matchMedia = window.matchMedia(query)
    handleChange()

    matchMedia.addEventListener("change", handleChange)

    return () => {
      matchMedia.removeEventListener("change", handleChange)
    }
  }, [query])

  return matches
}

// AI Automation tools and platforms
const aiTools = [
  {
    name: "ChatGPT",
    image: "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
    description: "AI Conversational Assistant"
  },
  {
    name: "Automation Platform",
    image: "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
    description: "Process Automation"
  },
  {
    name: "Data Analytics",
    image: "https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
    description: "AI-Powered Analytics"
  },
  {
    name: "Document AI",
    image: "https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
    description: "Document Processing"
  },
  {
    name: "Workflow Engine",
    image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
    description: "Automated Workflows"
  },
  {
    name: "AI Assistant",
    image: "https://images.pexels.com/photos/8386434/pexels-photo-8386434.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
    description: "Virtual Assistant"
  },
  {
    name: "Machine Learning",
    image: "https://images.pexels.com/photos/3861458/pexels-photo-3861458.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
    description: "ML Platform"
  },
  {
    name: "Business Intelligence",
    image: "https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
    description: "BI & Reporting"
  }
]

const duration = 0.15
const transition = { duration, ease: [0.32, 0.72, 0, 1], filter: "blur(4px)" }
const transitionOverlay = { duration: 0.5, ease: [0.32, 0.72, 0, 1] }

const Carousel = memo(
  ({
    controls,
    cards,
  }: {
    controls: any
    cards: typeof aiTools
  }) => {
    const isScreenSizeSm = useMediaQuery("(max-width: 640px)")
    const [isDragging, setIsDragging] = useState(false)
    const autoRotateRef = useRef<NodeJS.Timeout>()
    const cylinderWidth = isScreenSizeSm ? 1000 : 1600
    const faceCount = cards.length
    const faceWidth = cylinderWidth / faceCount
    const radius = cylinderWidth / (2 * Math.PI)
    const rotation = useMotionValue(0)
    const transform = useTransform(
      rotation,
      (value) => `rotate3d(0, 1, 0, ${value}deg)`
    )

    // Auto-rotation effect
    useEffect(() => {
      if (!isDragging) {
        autoRotateRef.current = setInterval(() => {
          rotation.set(rotation.get() + 0.2)
        }, 16) // ~60fps
      } else {
        if (autoRotateRef.current) {
          clearInterval(autoRotateRef.current)
        }
      }

      return () => {
        if (autoRotateRef.current) {
          clearInterval(autoRotateRef.current)
        }
      }
    }, [isDragging, rotation])

    return (
      <div
        className="flex h-full items-center justify-center"
        style={{
          perspective: "1000px",
          transformStyle: "preserve-3d",
          willChange: "transform",
        }}
      >
        <motion.div
          drag="x"
          className="relative flex h-full origin-center cursor-grab justify-center active:cursor-grabbing"
          style={{
            transform,
            rotateY: rotation,
            width: cylinderWidth,
            transformStyle: "preserve-3d",
          }}
          onDragStart={() => setIsDragging(true)}
          onDrag={(_, info) =>
            rotation.set(rotation.get() + info.offset.x * 0.05)
          }
          onDragEnd={(_, info) => {
            controls.start({
              rotateY: rotation.get() + info.velocity.x * 0.05,
              transition: {
                type: "spring",
                stiffness: 100,
                damping: 30,
                mass: 0.1,
              },
            })
            // Resume auto-rotation after a delay
            setTimeout(() => setIsDragging(false), 2000)
          }}
          animate={controls}
        >
          {cards.map((tool, i) => (
            <motion.div
              key={`key-${tool.name}-${i}`}
              className="absolute flex h-full origin-center items-center justify-center"
              style={{
                width: `${faceWidth}px`,
                transform: `rotateY(${
                  i * (360 / faceCount)
                }deg) translateZ(${radius}px)`,
              }}
            >
              <div className="flex flex-col items-center space-y-3 text-center">
                <img
                  src={tool.image}
                  alt={tool.name}
                  className="pointer-events-none w-32 h-32 rounded-xl object-cover shadow-lg"
                />
                <div className="text-center">
                  <h3 className="text-white font-semibold text-base drop-shadow-lg">{tool.name}</h3>
                  <p className="text-white/80 text-sm drop-shadow-md">{tool.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    )
  }
)

function ThreeDPhotoCarousel() {
  const controls = useAnimation()
  const cards = useMemo(() => aiTools, [])

  useEffect(() => {
    console.log("AI Tools loaded:", cards)
  }, [cards])

  return (
    <motion.div layout className="relative">
      <div className="relative h-[400px] w-full overflow-hidden">
        <Carousel
          controls={controls}
          cards={cards}
        />
      </div>
    </motion.div>
  )
}

export { ThreeDPhotoCarousel }