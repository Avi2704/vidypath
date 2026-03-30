import React, { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Camera,
  X,
  Zap,
  RefreshCcw,
  Check,
  Image as ImageIcon,
  Loader2,
  Sparkles,
  ArrowRight,
  Info
} from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'

export default function ScanSolve() {
  const navigate = useNavigate()
  const videoRef = useRef(null)
  const canvasRef = useRef(null)
  const [stream, setStream] = useState(null)
  const [capturedImage, setCapturedImage] = useState(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [solution, setSolution] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    startCamera()
    return () => stopCamera()
  }, [])

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
        audio: false
      })
      setStream(mediaStream)
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream
      }
    } catch (err) {
      setError("Could not access camera. Please check permissions.")
      console.error(err)
    }
  }

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop())
      setStream(null)
    }
  }

  const capturePhoto = () => {
    if (!videoRef.current || !canvasRef.current) return

    const video = videoRef.current
    const canvas = canvasRef.current
    canvas.width = video.videoWidth
    canvas.height = video.videoHeight

    const context = canvas.getContext('2d')
    context.drawImage(video, 0, 0, canvas.width, canvas.height)

    const dataUrl = canvas.toDataURL('image/webp')
    setCapturedImage(dataUrl)
    stopCamera()
  }

  const analyzeImage = () => {
    setIsAnalyzing(true)
    // Mocking AI Vision API call
    setTimeout(() => {
      setSolution({
        question: "Find the value of x if 3x + 12 = 30",
        steps: [
          "Subtract 12 from both sides: 3x = 30 - 12",
          "Simplify: 3x = 18",
          "Divide by 3: x = 18 / 3",
          "Final Result: x = 6"
        ],
        concept: "Linear Equations",
        language: "English"
      })
      setIsAnalyzing(false)
    }, 2500)
  }

  const retake = () => {
    setCapturedImage(null)
    setSolution(null)
    startCamera()
  }

  return (
    <div className="fixed inset-0 bg-black z-50 flex flex-col">
      {/* Header */}
      <div className="p-4 flex justify-between items-center bg-black/50 backdrop-blur-md absolute top-0 left-0 right-0 z-20">
        <button onClick={() => navigate(-1)} className="p-2 text-white hover:bg-white/10 rounded-full transition-all">
          <X className="w-6 h-6" />
        </button>
        <div className="flex items-center gap-2 text-white">
          <Sparkles className="w-5 h-5 text-saffron" />
          <span className="font-extrabold text-sm uppercase tracking-widest">VidyaPath AI Vision</span>
        </div>
        <div className="w-10" />
      </div>

      {!capturedImage && !error && (
        <div className="flex-1 relative overflow-hidden">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            className="w-full h-full object-cover"
          />
          {/* Viewfinder Overlay */}
          <div className="absolute inset-0 border-[40px] border-black/40 flex items-center justify-center">
             <div className="w-full max-w-xs aspect-square border-2 border-dashed border-white/50 rounded-3xl relative">
                <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-saffron rounded-tl-xl" />
                <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-saffron rounded-tr-xl" />
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-saffron rounded-bl-xl" />
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-saffron rounded-br-xl" />
             </div>
          </div>
          <div className="absolute bottom-10 left-0 right-0 flex flex-col items-center gap-6">
            <p className="text-white text-xs font-bold bg-black/40 px-4 py-2 rounded-full backdrop-blur-md">
              Position the question inside the frame
            </p>
            <div className="flex items-center gap-8">
               <button className="p-4 bg-white/10 text-white rounded-full backdrop-blur-md">
                 <ImageIcon className="w-6 h-6" />
               </button>
               <button
                 onClick={capturePhoto}
                 className="w-20 h-20 rounded-full bg-white flex items-center justify-center p-1 border-4 border-white/30"
               >
                 <div className="w-full h-full rounded-full border-4 border-indigo bg-white" />
               </button>
               <button className="p-4 bg-white/10 text-white rounded-full backdrop-blur-md">
                 <Zap className="w-6 h-6" />
               </button>
            </div>
          </div>
        </div>
      )}

      {error && (
        <div className="flex-1 flex flex-col items-center justify-center p-10 text-center">
          <div className="w-20 h-20 bg-red-500/10 text-red-500 rounded-full flex items-center justify-center mb-6">
            <Info className="w-10 h-10" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Camera Error</h2>
          <p className="text-white/60 mb-8">{error}</p>
          <Button onClick={() => window.location.reload()} variant="outline" className="text-white border-white/20">
            Try Again
          </Button>
        </div>
      )}

      {capturedImage && !solution && (
        <div className="flex-1 flex flex-col bg-cream relative">
          <img src={capturedImage} alt="Captured" className="flex-1 object-contain bg-black" />

          <div className="p-8 bg-white rounded-t-[40px] -mt-10 relative z-10 shadow-2xl">
            {isAnalyzing ? (
              <div className="py-12 flex flex-col items-center justify-center text-center">
                <Loader2 className="w-12 h-12 text-saffron animate-spin mb-4" />
                <h3 className="text-xl font-extrabold text-indigo mb-2">Analyzing Question...</h3>
                <p className="text-indigo-mid opacity-60 text-sm">Identifying text and math symbols</p>
              </div>
            ) : (
              <div className="space-y-6">
                <h3 className="text-2xl font-extrabold text-indigo">Ready to solve?</h3>
                <p className="text-indigo-mid font-medium">Click solve to get step-by-step AI explanation in your preferred language.</p>
                <div className="flex gap-4">
                  <Button variant="outline" onClick={retake} className="flex-1 py-4 flex items-center justify-center gap-2">
                    <RefreshCcw className="w-5 h-5" /> Retake
                  </Button>
                  <Button onClick={analyzeImage} className="flex-[2] py-4 flex items-center justify-center gap-2">
                    <Check className="w-5 h-5" /> Solve with AI
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {solution && (
        <div className="flex-1 flex flex-col bg-cream overflow-y-auto">
          <div className="h-48 shrink-0 bg-black">
             <img src={capturedImage} alt="Captured" className="w-full h-full object-contain opacity-50" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-6 -mt-10 bg-cream rounded-t-[40px] relative z-10 space-y-6 pb-24"
          >
             <div className="flex justify-between items-start">
               <div>
                 <span className="px-3 py-1 bg-saffron text-white text-[10px] font-bold rounded-full uppercase tracking-widest">
                   Solved by AI
                 </span>
                 <h2 className="text-2xl font-extrabold text-indigo mt-3">{solution.question}</h2>
               </div>
               <button onClick={retake} className="p-2 bg-indigo-light text-indigo rounded-xl">
                 <RefreshCcw className="w-5 h-5" />
               </button>
             </div>

             <div className="space-y-4">
                {solution.steps.map((step, i) => (
                  <Card key={i} className="p-4 border-indigo-light/50 flex gap-4 items-start bg-white shadow-sm">
                    <div className="w-8 h-8 rounded-lg bg-indigo text-white flex items-center justify-center shrink-0 font-bold text-sm">
                      {i + 1}
                    </div>
                    <p className="text-sm font-bold text-indigo-mid leading-relaxed">{step}</p>
                  </Card>
                ))}
             </div>

             <Card className="p-6 bg-indigo text-white border-none overflow-hidden relative">
                <div className="relative z-10">
                  <h4 className="font-bold flex items-center gap-2 mb-2">
                    <Info className="w-4 h-4 text-saffron" /> Core Concept
                  </h4>
                  <p className="text-sm opacity-80 mb-4">{solution.concept}</p>
                  <Button variant="secondary" size="sm" className="rounded-lg flex items-center gap-2">
                    Learn this topic <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
                <div className="absolute right-0 top-0 w-32 h-32 bg-white/5 rounded-full -mr-10 -mt-10" />
             </Card>
          </motion.div>

          <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-indigo-light flex gap-4">
             <Button variant="outline" className="flex-1" onClick={() => navigate('/doubt-solver')}>
               Save Doubt
             </Button>
             <Button className="flex-1">Share Solution</Button>
          </div>
        </div>
      )}

      <canvas ref={canvasRef} className="hidden" />
    </div>
  )
}
