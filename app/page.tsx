"use client"

import type React from "react"
import { useState, useCallback, useEffect } from "react"
import { Button } from "@/components/ui/button"
import {
  Camera,
  Flame,
  Facebook,
  CheckCircle,
  MessageCircle,
  Heart,
  Upload,
  ScanEye,
  User,
  Calendar,
  GroupIcon as Gender,
  Home,
  Compass,
  MessageSquare,
  X,
  Star,
  MapPin,
  Lock,
} from "lucide-react"

export default function Component() {
  const [currentStage, setCurrentStage] = useState(0)
  const [showContent, setShowContent] = useState(true)
  const [fileName, setFileName] = useState<string | null>(null)
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string | null>(null)
  const [investigatedHandle, setInvestigatedHandle] = useState<string>("")
  const [investigatedAge, setInvestigatedAge] = useState<string>("")
  const [investigatedGender, setInvestigatedGender] = useState<string>("")
  const [investigatedLocation, setInvestigatedLocation] = useState<string>("")
  const [analysisProgress, setAnalysisProgress] = useState(0)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysisMessage, setAnalysisMessage] = useState("Initializing scan...")
  const [animationFrame, setAnimationFrame] = useState(0) // New state for animation frame
  const [timeLeft, setTimeLeft] = useState(10 * 60) // 10 minutes in seconds for the countdown
  const [randomNotifications, setRandomNotifications] = useState<
    { id: number; user: string; action: string; time: string }[]
  >([])

  // Data for random notifications
  const randomUsers = [
    "Ana Silva",
    "João Pereira",
    "Maria Oliveira",
    "Pedro Santos",
    "Camila Souza",
    "Lucas Costa",
    "Mariana Almeida",
    "Rafael Martins",
    "Beatriz Lima",
    "Gustavo Rocha",
    "Isabela Fernandes",
    "Felipe Gomes",
    "Lara Ribeiro",
    "Daniel Carvalho",
    "Sofia Mendes",
  ]
  const notificationActions = [
    "accessed the final result.",
    "downloaded the full report.",
    "viewed private data.",
    "initiated a new scan.",
    "shared the findings.",
    "verified the intelligence.",
  ]

  // Add these arrays for placeholder images
  const femalePlaceholders = [
    "/images/female-placeholder-1.jpeg",
    "/images/female-placeholder-2.jpeg",
    "/images/female-placeholder-3.jpeg",
    "/images/female-placeholder-4.jpeg",
    "/images/female-placeholder-5.jpeg",
    "/images/female-placeholder-6.avif", // New female image
    "/images/female-placeholder-7.jpeg", // New female image
    "/images/female-placeholder-8.jpeg", // New female image
  ]

  const malePlaceholders = [
    "/images/male-placeholder-1.jpeg",
    "/images/male-placeholder-2.jpeg",
    "/images/male-placeholder-3.jpeg",
    "/images/male-placeholder-4.jpeg",
    "/images/male-placeholder-5.jpeg",
    "/images/male-placeholder-6.jpeg", // Nova imagem masculina
    "/images/male-placeholder-7.png", // Nova imagem masculina
  ]

  // Cleanup for image preview URL
  useEffect(() => {
    return () => {
      if (imagePreviewUrl) {
        URL.revokeObjectURL(imagePreviewUrl)
      }
    }
  }, [imagePreviewUrl])

  // Countdown timer effect
  useEffect(() => {
    let timer: NodeJS.Timeout | undefined
    if (currentStage === 6 && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prevTime) => prevTime - 1)
      }, 1000)
    } else if (timeLeft === 0) {
      clearInterval(timer)
    }
    return () => clearInterval(timer)
  }, [currentStage, timeLeft])

  // Random notifications effect
  useEffect(() => {
    let notificationInterval: NodeJS.Timeout | undefined
    if (currentStage === 6) {
      notificationInterval = setInterval(() => {
        const randomUser = randomUsers[Math.floor(Math.random() * randomUsers.length)]
        const randomAction = notificationActions[Math.floor(Math.random() * notificationActions.length)]
        const newNotification = {
          id: Date.now(),
          user: randomUser,
          action: randomAction,
          time: "Just now",
        }
        setRandomNotifications((prevNotifications) => {
          const updated = [newNotification, ...prevNotifications]
          return updated.slice(0, 5) // Keep only the last 5 notifications
        })
      }, 3000) // Add a new notification every 3 seconds
    }
    return () => clearInterval(notificationInterval)
  }, [currentStage])

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes.toString().padStart(2, "0")}:${remainingSeconds.toString().padStart(2, "0")}`
  }

  const nextStage = useCallback(() => {
    setShowContent(false) // Start fade-out
    setTimeout(() => {
      setCurrentStage((prev) => prev + 1)
      setShowContent(true) // Start fade-in for next stage
      // Reset analysis states only when starting a new analysis, not just moving stages
      if (currentStage === 0) {
        // If coming from initial screen, reset all
        setFileName(null)
        setImagePreviewUrl(null)
        setInvestigatedHandle("")
        setInvestigatedAge("")
        setInvestigatedGender("")
        setInvestigatedLocation("")
        setAnalysisProgress(0)
        setIsAnalyzing(false)
      }
      // Reset timer when entering stage 6
      if (currentStage + 1 === 6) {
        setTimeLeft(10 * 60) // Reset to 10 minutes
        setRandomNotifications([]) // Clear previous notifications
      }
    }, 500) // Duration of fade-out
  }, [currentStage, imagePreviewUrl]) // Added currentStage to dependencies

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      const file = event.target.files[0]
      setFileName(file.name)
      if (imagePreviewUrl) {
        URL.revokeObjectURL(imagePreviewUrl) // Revoke previous URL if exists
      }
      setImagePreviewUrl(URL.createObjectURL(file))
    } else {
      setFileName(null)
      if (imagePreviewUrl) {
        URL.revokeObjectURL(imagePreviewUrl)
      }
      setImagePreviewUrl(null)
    }
  }

  const startAnalysis = useCallback(() => {
    setIsAnalyzing(true)
    setAnalysisProgress(0)
    setAnalysisMessage("Initializing facial recognition protocols...")
    setAnimationFrame(0) // Reset animation frame

    let progress = 0
    let frame = 0 // Local frame counter
    const intervalDuration = 150
    const totalDuration = 15000
    const increment = 100 / (totalDuration / intervalDuration)

    const messages = [
      "Analyzing facial biometrics and unique identifiers...",
      "Cross-referencing encrypted public and private databases...",
      "Establishing secure connection to social network APIs...",
      "Decrypting hidden profiles and shadow accounts...",
      "Extracting private message logs and media attachments...",
      "Identifying anomalous interaction patterns and suspicious likes...",
      "Compiling comprehensive intelligence report...",
      "Finalizing data integrity verification and extraction...",
      "Analysis complete. Results ready for decryption.",
    ]
    let messageIndex = 0

    const interval = setInterval(() => {
      progress += increment
      frame++ // Increment frame for cycling images

      if (progress <= 100) {
        setAnalysisProgress(Math.min(100, Math.round(progress)))

        const newIndex = Math.floor((progress / 100) * messages.length)
        if (newIndex > messageIndex && newIndex < messages.length) {
          messageIndex = newIndex
          setAnalysisMessage(messages[newIndex])
        }

        // Update animation frame for image cycling
        setAnimationFrame(frame)
      }
      if (progress >= 100) {
        clearInterval(interval)
        setTimeout(() => {
          nextStage()
        }, 500)
      }
    }, intervalDuration)
  }, [nextStage])

  const renderStage = () => {
    // Determine the match image based on gender
    const matchImageSrc =
      investigatedGender === "Feminino"
        ? "/images/tinder-match-female.jpeg"
        : investigatedGender === "Masculino"
          ? "/images/tinder-match-male.png" // Nova imagem para o match masculino
          : "/placeholder.svg?height=300&width=200" // Placeholder para 'Outro' ou não selecionado

    switch (currentStage) {
      case 0:
        return (
          <div className="text-center space-y-8">
            <p className="text-4xl md:text-5xl font-bold text-white tracking-wider animate-pulse">SPY 3</p>
            <h1 className="text-2xl md:text-3xl font-bold text-white tracking-wider animate-pulse">
              💔 FEELING BETRAYED?
            </h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
              “You deserve to know the truth. Even the conversations he tried to hide…”
            </p>
            <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
              Discover hidden profiles, private messages, and suspicious likes on:
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-3xl">
              <div className="flex flex-col items-center gap-2">
                <Camera className="text-purple-500" size={56} />
                <span className="text-white text-base">Instagram</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <Facebook className="text-blue-600" size={56} />
                <span className="text-white text-base">Facebook</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <Flame className="text-red-500" size={56} />
                <span className="text-white text-base">Tinder</span>
              </div>
            </div>
            <Button
              onClick={nextStage}
              className="mt-10 px-10 py-5 text-xl font-bold uppercase bg-gradient-to-r from-pink-500 to-red-600 text-white shadow-lg hover:from-pink-600 hover:to-red-700 transition-all duration-300 transform hover:scale-105 animate-pulse-slow"
            >
              ➡️ START SCANNING
            </Button>
          </div>
        )
      case 1: // NEW STAGE: Age and Gender
        return (
          <div className="text-center space-y-8">
            <p className="text-3xl md:text-4xl font-bold text-white animate-pulse">🔍 Target Information:</p>
            <div className="w-full max-w-md mx-auto space-y-5">
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="number"
                  placeholder="Age of the investigated person"
                  value={investigatedAge}
                  onChange={(e) => setInvestigatedAge(e.target.value)}
                  className="w-full p-3 pl-10 bg-gray-800/50 border border-gray-700 rounded-lg text-white text-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                  min="1"
                  max="120"
                />
              </div>
              <div className="relative">
                <Gender className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <select
                  value={investigatedGender}
                  onChange={(e) => setInvestigatedGender(e.target.value)}
                  className="w-full p-3 pl-10 bg-gray-800/50 border border-gray-700 rounded-lg text-white text-lg appearance-none focus:outline-none focus:ring-2 focus:ring-pink-500"
                >
                  <option value="" disabled>
                    Select Gender
                  </option>
                  <option value="Masculino">Male</option>
                  <option value="Feminino">Female</option>
                  <option value="Outro">Other</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-400">
                  <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                    <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                  </svg>
                </div>
              </div>
              {/* Novo campo para localização */}
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Location of the investigated person (e.g., New York, USA)"
                  value={investigatedLocation}
                  onChange={(e) => setInvestigatedLocation(e.target.value)}
                  className="w-full p-3 pl-10 bg-gray-800/50 border border-gray-700 rounded-lg text-white text-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>
            </div>
            <Button
              onClick={nextStage}
              disabled={!investigatedAge || !investigatedGender || !investigatedLocation} // Desabilita até que todos os campos estejam preenchidos
              className="mt-10 px-10 py-5 text-xl font-bold uppercase bg-gradient-to-r from-pink-500 to-red-600 text-white shadow-lg hover:from-pink-600 hover:to-red-700 transition-all duration-300 transform hover:scale-105 animate-pulse-slow disabled:opacity-50 disabled:cursor-not-allowed"
            >
              ➡️ CONTINUE
            </Button>
          </div>
        )
      case 2: // OLD STAGE 1: Upload and Handle
        return (
          <div className="text-center space-y-8">
            <p className="text-3xl md:text-4xl font-bold text-white animate-pulse">
              📸 Select a photo for facial analysis...
            </p>
            <div className="relative w-full max-w-md mx-auto border-2 border-dashed border-gray-600 p-6 rounded-lg text-gray-400 flex flex-col items-center justify-center gap-3 bg-gray-800/30 hover:border-gray-500 transition-colors duration-200 cursor-pointer">
              <input
                type="file"
                accept="image/*"
                className="absolute inset-0 opacity-0 cursor-pointer"
                onChange={handleFileChange}
                disabled={isAnalyzing}
              />
              {imagePreviewUrl ? (
                <img
                  src={imagePreviewUrl || "/placeholder.svg"}
                  alt="Preview"
                  className="max-h-40 max-w-full object-contain rounded-md"
                />
              ) : (
                <Upload size={40} className="text-gray-500" />
              )}
              <p className="text-base">
                {fileName ? `File selected: ${fileName}` : "Drag and drop or click to select"}
              </p>
              {fileName && !isAnalyzing && (
                <div className="mt-3 text-green-400 flex items-center gap-2 animate-fade-in">
                  <ScanEye size={20} />
                  <span className="text-lg">Ready to scan!</span>
                </div>
              )}
            </div>

            <p className="text-3xl md:text-4xl font-bold text-white animate-pulse mt-8">
              👤 Enter the @ of the person to be investigated:
            </p>
            <div className="relative w-full max-w-md mx-auto">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="@target_user"
                value={investigatedHandle}
                onChange={(e) => setInvestigatedHandle(e.target.value)}
                className="w-full p-3 pl-10 bg-gray-800/50 border border-gray-700 rounded-lg text-white text-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                disabled={isAnalyzing}
              />
            </div>

            {isAnalyzing && (
              <div className="w-full max-w-md mx-auto mt-8 space-y-3 animate-fade-in relative p-4 bg-gray-800/30 rounded-lg border border-gray-700 overflow-hidden">
                {/* Background grid for scanning effect */}
                <div
                  className="absolute inset-0 bg-grid-pattern opacity-5 animate-pulse-grid"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%239C92AC' fillOpacity='0.2' fillRule='evenodd'%3E%3Ccircle cx='3' cy='3' r='3'/%3E%3Ccircle cx='13' cy='13' r='3'/%3E%3C/g%3E%3C/svg%3E")`,
                  }}
                />
                <div className="relative z-10">
                  <p className="text-xl font-bold text-white font-mono">
                    <span className="text-green-400">[SCANNING]</span> {analysisMessage} ({analysisProgress}%)
                  </p>
                  <div className="w-full bg-gray-700 rounded-full h-3 mt-3">
                    <div
                      className="bg-gradient-to-r from-pink-500 to-red-600 h-3 rounded-full transition-all duration-200 ease-linear"
                      style={{ width: `${analysisProgress}%` }}
                    ></div>
                  </div>
                  <p className="text-lg font-bold text-gray-300 animate-pulse mt-3 font-mono">
                    <span className="text-yellow-400">[STATUS]</span> Searching for connected accounts...
                  </p>

                  {/* New section for uploaded photo appearing multiple times */}
                  {imagePreviewUrl && (
                    <div className="mt-6 grid grid-cols-3 gap-2">
                      {[...Array(9)].map((_, i) => {
                        let src = "/placeholder.svg" // Default placeholder
                        const currentPlaceholders =
                          investigatedGender === "Feminino" ? femalePlaceholders : malePlaceholders

                        // Determine the source based on analysis progress and square index
                        if (isAnalyzing && analysisProgress < 90) {
                          // During active analysis, all squares cycle through placeholders
                          src = currentPlaceholders[(animationFrame + i) % currentPlaceholders.length]
                        } else if (isAnalyzing && analysisProgress >= 90) {
                          // When analysis is almost done, the 9th square shows the uploaded image with checkmark
                          if (i === 8) {
                            src = imagePreviewUrl || "/placeholder.svg" // Ensure it's the uploaded image
                          } else {
                            // Other squares freeze on a specific placeholder from their list
                            src = currentPlaceholders[i % currentPlaceholders.length]
                          }
                        } else {
                          // Before analysis starts or if not analyzing, default placeholders
                          src = currentPlaceholders[i % currentPlaceholders.length]
                        }

                        return (
                          <div key={i} className="relative w-full h-24 rounded-md overflow-hidden">
                            <img
                              src={src || "/placeholder.svg"}
                              alt={`Scanned image ${i}`}
                              className={`w-full h-full object-cover ${
                                isAnalyzing && analysisProgress < 90 ? "animate-scan-image-pulse" : ""
                              }`}
                              style={{ animationDelay: `${i * 0.1}s` }} // Staggered animation
                            />
                            {i === 8 &&
                              isAnalyzing &&
                              analysisProgress >= 90 && ( // Show checkmark on the 9th image when analysis is almost done
                                <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                                  <CheckCircle size={40} className="text-green-500 animate-fade-in" />
                                </div>
                              )}
                          </div>
                        )
                      })}
                    </div>
                  )}
                </div>
              </div>
            )}

            <Button
              onClick={startAnalysis}
              disabled={!fileName || !investigatedHandle || isAnalyzing} // Disable until file AND handle are present
              className="mt-10 px-10 py-5 text-xl font-bold uppercase bg-gradient-to-r from-pink-500 to-red-600 text-white shadow-lg hover:from-pink-600 hover:to-red-700 transition-all duration-300 transform hover:scale-105 animate-pulse-slow disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isAnalyzing ? "ANALYZING..." : "➡️ CONTINUE"}
            </Button>
          </div>
        )
      case 3: // OLD STAGE 2: Detection and Notifications
        return (
          <div className="text-center space-y-8">
            <div className="grid gap-3 text-left max-w-xl mx-auto">
              <p className="text-lg md:text-xl text-green-400 flex items-center gap-2 animate-fade-in">
                <CheckCircle className="text-green-400" size={28} /> Instagram account found. Last access: 3h ago.
              </p>
              <p className="text-lg md:text-xl text-red-400 flex items-center gap-2 animate-fade-in-delay-1">
                <Flame className="text-red-400" size={28} /> Hidden Tinder profile detected.
              </p>
              <p className="text-lg md:text-xl text-blue-400 flex items-center gap-2 animate-fade-in-delay-2">
                {imagePreviewUrl ? (
                  <div className="relative w-7 h-7 rounded-full overflow-hidden border-2 border-blue-400 flex items-center justify-center">
                    <img
                      src={imagePreviewUrl || "/placeholder.svg"}
                      alt="User"
                      className="w-full h-full object-cover"
                    />
                    <MessageCircle
                      size={18}
                      className="absolute text-white bg-blue-500 rounded-full p-0.5 -bottom-1 -right-1"
                    />
                  </div>
                ) : (
                  <MessageCircle className="text-blue-400" size={28} />
                )}
                Private messages found.
              </p>
              <p className="text-lg md:text-xl text-pink-400 flex items-center gap-2 animate-fade-in-delay-3">
                <Heart className="text-pink-400" size={28} /> Suspicious likes identified on old posts.
              </p>
              {investigatedLocation && (
                <p className="text-lg md:text-xl text-purple-400 flex items-center gap-2 animate-fade-in-delay-4">
                  <MapPin className="text-purple-400" size={28} /> Location detected: {investigatedLocation}.
                </p>
              )}
              <div className="relative mt-6 p-3 bg-gray-800/50 rounded-lg border border-gray-700 animate-fade-in-delay-4">
                <p className="text-base text-white font-mono">
                  <span className="text-green-400">[SYSTEM_LOG]</span> New activity detected:
                </p>
                <p className="text-base text-white font-mono ml-3">
                  <span className="text-blue-400">[INSTAGRAM]</span> @user123 liked your photo.
                </p>
                <p className="text-base text-white font-mono ml-3">
                  <span className="text-blue-400">[INSTAGRAM]</span> New message from @secret_user.
                </p>
              </div>

              {/* Instagram-style notifications */}
              <div className="mt-6 space-y-3 text-left">
                {/* Notification 1: Liked Photo */}
                <div className="flex items-center gap-3 p-3 bg-gray-800/40 rounded-lg border border-gray-700 animate-fade-in-delay-5">
                  <img
                    src={imagePreviewUrl || "/placeholder.svg"}
                    alt="User Avatar"
                    className="w-10 h-10 rounded-full object-cover border-2 border-pink-500"
                  />
                  <div>
                    <p className="text-sm text-white font-bold">
                      {investigatedHandle || "@alvo"}
                      <span className="text-gray-400 font-normal ml-1">just received a like.</span>
                    </p>
                    <p className="text-xs text-gray-500">Just now</p>
                  </div>
                  <Heart size={20} className="text-pink-500 ml-auto" />
                </div>

                {/* Notification 2: Message received */}
                <div className="flex items-center gap-3 p-3 bg-gray-800/40 rounded-lg border border-gray-700 animate-fade-in-delay-6">
                  <img
                    src={imagePreviewUrl || "/placeholder.svg"}
                    alt="User Avatar"
                    className="w-10 h-10 rounded-full object-cover border-2 border-blue-500"
                  />
                  <div>
                    <p className="text-sm text-white font-bold">
                      {investigatedHandle || "@alvo"}
                      <span className="text-gray-400 font-normal ml-1">received a message.</span>
                    </p>
                    <p className="text-xs text-gray-500">2 minutes ago</p>
                  </div>
                  <MessageCircle size={20} className="text-blue-500 ml-auto" />
                </div>

                {/* Notification 3: Is typing... */}
                <div className="flex items-center gap-3 p-3 bg-gray-800/40 rounded-lg border border-gray-700 animate-fade-in-delay-7">
                  <img
                    src={imagePreviewUrl || "/placeholder.svg"}
                    alt="User Avatar"
                    className="w-10 h-10 rounded-full object-cover border-2 border-gray-500"
                  />
                  <div>
                    <p className="text-sm text-white font-bold">
                      {investigatedHandle || "@alvo"}
                      <span className="text-gray-400 font-normal ml-1">is typing...</span>
                    </p>
                    <p className="text-xs text-gray-500">Just now</p>
                  </div>
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse ml-auto"></span>
                </div>

                {/* Notification 4: Message received after typing (simulating "digita de novo") */}
                <div className="flex items-center gap-3 p-3 bg-gray-800/40 rounded-lg border border-gray-700 animate-fade-in-delay-8">
                  <img
                    src={imagePreviewUrl || "/placeholder.svg"}
                    alt="User Avatar"
                    className="w-10 h-10 rounded-full object-cover border-2 border-blue-500"
                  />
                  <div>
                    <p className="text-sm text-white font-bold">
                      {investigatedHandle || "@alvo"}
                      <span className="text-gray-400 font-normal ml-1">sent a new message.</span>
                    </p>
                    <p className="text-xs text-gray-500">1 minute ago</p>
                  </div>
                  <MessageCircle size={20} className="text-blue-500 ml-auto" />
                </div>
              </div>

              {/* Original section for blurred images and comments - adjusted delay */}
              <div className="mt-6 space-y-5 text-left">
                <p className="text-xl md:text-2xl text-white font-bold animate-fade-in-delay-9">
                  <span className="text-red-400">INTERCEPTED:</span> Suspicious Likes from{" "}
                  {investigatedHandle || "@alvo"}
                </p>

                {/* Liked Photo 1 */}
                <div className="flex flex-col gap-2 p-3 bg-gray-800/40 rounded-lg border border-gray-700 animate-fade-in-delay-10">
                  <div className="relative w-full h-64 rounded-md overflow-hidden">
                    <img
                      src="/images/liked-photo-1.jpeg"
                      alt="Liked Photo 1"
                      className="w-full h-full object-cover filter blur-sm"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                      <Lock size={48} className="text-white" />
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <Heart size={16} className="text-pink-400" />
                    <span className="text-sm text-gray-300">1.2K likes</span>
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <img
                      src={imagePreviewUrl || "/placeholder.svg"}
                      alt="User Avatar"
                      className="w-8 h-8 rounded-full object-cover border border-gray-500"
                    />
                    <div>
                      <p className="text-sm text-gray-300 font-bold">{investigatedHandle || "@alvo"}</p>
                      <p className="text-white text-sm">“That drink looks great! Miss a hangout like that.”</p>
                    </div>
                  </div>
                </div>

                {/* Liked Photo 2 */}
                <div className="flex flex-col gap-2 p-3 bg-gray-800/40 rounded-lg border border-gray-700 animate-fade-in-delay-11">
                  <div className="relative w-full h-64 rounded-md overflow-hidden">
                    <img
                      src="/images/liked-photo-2.jpeg"
                      alt="Liked Photo 2"
                      className="w-full h-full object-cover filter blur-sm"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                      <Lock size={48} className="text-white" />
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <Heart size={16} className="text-pink-400" />
                    <span className="text-sm text-gray-300">876 likes</span>
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <img
                      src={imagePreviewUrl || "/placeholder.svg"}
                      alt="User Avatar"
                      className="w-8 h-8 rounded-full object-cover border border-gray-500"
                    />
                    <div>
                      <p className="text-sm text-gray-300 font-bold">{investigatedHandle || "@alvo"}</p>
                      <p className="text-white text-sm">“What a night! You’re radiant in that photo.”</p>
                    </div>
                  </div>
                </div>

                {/* Liked Photo 3 */}
                <div className="flex flex-col gap-2 p-3 bg-gray-800/40 rounded-lg border border-gray-700 animate-fade-in-delay-12">
                  <div className="relative w-full h-64 rounded-md overflow-hidden">
                    <img
                      src="/images/liked-story-1.jpeg"
                      alt="Liked Story 1"
                      className="w-full h-full object-cover filter blur-sm"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                      <Lock size={48} className="text-white" />
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <Heart size={16} className="text-pink-400" />
                    <span className="text-sm text-gray-300">2.1K likes</span>
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <img
                      src={imagePreviewUrl || "/placeholder.svg"}
                      alt="User Avatar"
                      className="w-8 h-8 rounded-full object-cover border border-gray-500"
                    />
                    <div>
                      <p className="text-sm text-gray-300 font-bold">{investigatedHandle || "@alvo"}</p>
                      <p className="text-white text-sm">“Relaxing the right way! Love a good wine.”</p>
                    </div>
                  </div>
                </div>
                {/* Liked Photo 4 */}
                <div className="flex flex-col gap-2 p-3 bg-gray-800/40 rounded-lg border border-gray-700 animate-fade-in-delay-13">
                  <div className="relative w-full h-64 rounded-md overflow-hidden">
                    <img
                      src="/images/garotas-lindas-melhores-amigas-alegres-irmas-curtindo-a-festa.avif"
                      alt="Liked Photo 4 - Group of friends enjoying a party"
                      className="w-full h-full object-cover filter blur-sm"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                      <Lock size={48} className="text-white" />
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <Heart size={16} className="text-pink-400" />
                    <span className="text-sm text-gray-300">1.5K likes</span>
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <img
                      src={imagePreviewUrl || "/placeholder.svg"}
                      alt="User Avatar"
                      className="w-8 h-8 rounded-full object-cover border border-gray-500"
                    />
                    <div>
                      <p className="text-sm text-gray-300 font-bold">{investigatedHandle || "@alvo"}</p>
                      <p className="text-white text-sm">“Great energy! Wish I was there with you all.”</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <Button
              onClick={nextStage}
              className="mt-10 px-10 py-5 text-xl font-bold uppercase bg-gradient-to-r from-pink-500 to-red-600 text-white shadow-lg hover:from-pink-600 hover:to-red-700 transition-all duration-300 transform hover:scale-105 animate-pulse-slow"
            >
              ➡️ SEE MORE
            </Button>
          </div>
        )
      case 4: // NEW STAGE: Tinder Likes Screen
        return (
          <div className="flex flex-col w-full max-w-md mx-auto bg-black text-white rounded-lg shadow-lg h-[calc(100vh-4rem)] overflow-y-auto">
            {/* Top Bar */}
            <div className="relative flex items-center justify-between p-3 bg-gray-900 border-b border-gray-800 flex-shrink-0">
              {/* Left: User Profile */}
              <div className="flex items-center gap-2 z-10">
                <img
                  src={imagePreviewUrl || "/placeholder.svg?height=40&width=40&query=user profile"}
                  alt="User Profile"
                  className="w-10 h-10 rounded-full object-cover border-2 border-red-500"
                />
                <span className="text-white font-bold text-lg">{investigatedHandle || "@your_profile"}</span>
              </div>

              {/* Center: Tinder Logo (absolutely positioned) */}
              <span className="text-red-500 font-bold text-xl absolute left-1/2 -translate-x-1/2 z-0">tinder</span>

              {/* Right: Secondary Navigation */}
              <div className="flex space-x-3 text-gray-400 text-xs z-10">
                <span className="font-bold text-white border-b-2 border-red-500 pb-1">5 likes</span>
                <span className="hidden sm:block">Likes sent</span>
                <span className="hidden sm:block">
                  Highlights <span className="inline-block w-1.5 h-1.5 bg-red-500 rounded-full ml-0.5"></span>
                </span>
              </div>
            </div>

            {/* Main Content - "Veja quem já curtiu você." */}
            <div className="p-3 text-center bg-gray-900 flex-shrink-0">
              <p className="text-base text-gray-300">see who already liked you.</p>
            </div>

            {/* Super Like Notification with uploaded photo */}
            <div className="flex items-center justify-center gap-3 p-4 bg-blue-600/80 text-white font-bold text-lg rounded-lg mx-auto mt-4 w-[90%] animate-fade-in flex-shrink-0">
              <img
                src={imagePreviewUrl || "/placeholder.svg?height=40&width=40&query=super like sender"}
                alt="Super Like Sender"
                className="w-10 h-10 rounded-full object-cover border-2 border-yellow-300"
              />
              <span>You received a Super Like!</span>
              <Star size={24} className="text-yellow-300 fill-yellow-300" />
            </div>

            {/* Main Profile Card (unblurred) */}
            <div className="relative w-full h-96 bg-gray-800 rounded-lg overflow-hidden mx-auto mt-4 flex-shrink-0">
              <img
                src="/images/tinder-main-profile.jpeg"
                alt="Main Profile"
                className="w-full h-full object-cover" // No blur
              />
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                <p className="text-xl font-bold">Nova, 30</p>
                <p className="flex items-center gap-1 text-sm text-gray-300">
                  <span className="inline-block w-2 h-2 bg-green-500 rounded-full"></span> Online recently...
                </p>
              </div>
            </div>

            {/* Like/Nope Buttons below the main profile card */}
            <div className="flex justify-center gap-6 py-4 bg-gray-900 flex-shrink-0">
              <Button
                size="icon"
                className="w-16 h-16 rounded-full bg-gray-700/70 hover:bg-gray-600/70 border-2 border-gray-600"
              >
                <X size={32} className="text-gray-300" />
              </Button>
              <Button
                size="icon"
                className="w-16 h-16 rounded-full bg-gradient-to-r from-pink-500 to-red-600 hover:from-pink-600 hover:to-red-700 border-2 border-pink-500"
              >
                <Heart size={32} className="text-white" />
              </Button>
            </div>

            {/* Grid of other profiles (blurred, one with Match overlay) */}
            <div className="grid grid-cols-2 gap-2 p-2 bg-gray-950 flex-grow">
              {/* Card 1: With Match Overlay */}
              <div className="relative w-full h-60 bg-gray-800 rounded-lg overflow-hidden">
                <img
                  src={matchImageSrc || "/placeholder.svg"} // Conditional image source
                  alt={investigatedGender === "Feminino" ? "Female Match Profile" : "Male Match Profile"}
                  className="w-full h-full object-cover filter blur-md"
                />
                <span className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">Nova</span>
                <div className="absolute bottom-2 left-2 text-white text-sm">
                  <span className="bg-gray-700/70 px-2 py-1 rounded-full">30</span>
                  <p className="flex items-center gap-1 mt-1">
                    <span className="inline-block w-2 h-2 bg-green-500 rounded-full"></span> Online recently...
                  </p>
                </div>
                {/* Match Overlay */}
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-t from-pink-600 to-red-700 opacity-90 text-white text-xl font-bold uppercase">
                  <Heart size={24} className="mb-1" /> MATCH!
                </div>
              </div>

              {/* Card 2 */}
              <div className="relative w-full h-60 bg-gray-800 rounded-lg overflow-hidden">
                <img
                  src="/placeholder.svg?height=300&width=200"
                  alt="Profile 2"
                  className="w-full h-full object-cover filter blur-md"
                />
                <div className="absolute bottom-2 left-2 text-white text-sm">
                  <span className="bg-gray-700/70 px-2 py-1 rounded-full">28</span>
                  <p className="flex items-center gap-1 mt-1">
                    <span className="inline-block w-2 h-2 bg-green-500 rounded-full"></span> Online recently...
                  </p>
                </div>
              </div>

              {/* Card 3: Veja quem curtiu você */}
              <div className="relative w-full h-60 bg-gray-800 rounded-lg overflow-hidden">
                <img
                  src="/placeholder.svg?height=300&width=200"
                  alt="Profile 3"
                  className="w-full h-full object-cover filter blur-md"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-yellow-500/80 text-black text-base font-bold text-center p-3">
                  see who already liked you
                  <CheckCircle size={20} className="ml-1 text-black" />
                </div>
                <div className="absolute bottom-2 left-2 text-white text-sm">
                  <span className="bg-gray-700/70 px-2 py-1 rounded-full">29</span>
                  <p className="flex items-center gap-1 mt-1">
                    <span className="inline-block w-2 h-2 bg-green-500 rounded-full"></span> Online recently...
                  </p>
                </div>
              </div>

              {/* Card 4 */}
              <div className="relative w-full h-60 bg-gray-800 rounded-lg overflow-hidden">
                <img
                  src="/placeholder.svg?height=300&width=200"
                  alt="Profile 4"
                  className="w-full h-full object-cover filter blur-md"
                />
                <div className="absolute bottom-2 left-2 text-white text-sm">
                  <span className="bg-gray-700/70 px-2 py-1 rounded-full">24</span>
                  <p className="flex items-center gap-1 mt-1">
                    <span className="inline-block w-2 h-2 bg-green-500 rounded-full"></span> Online recently...
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Navigation */}
            <div className="flex justify-around items-center p-2 bg-gray-900 border-t border-gray-800 flex-shrink-0">
              <div className="flex flex-col items-center text-gray-400">
                <Home size={20} />
                <span className="text-xs">Home</span>
              </div>
              <div className="flex flex-col items-center text-gray-400">
                <Compass size={20} />
                <span className="text-xs">Explore</span>
              </div>
              <div className="relative flex flex-col items-center text-red-500">
                <Heart size={20} />
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-3.5 h-3.5 flex items-center justify-center">
                  5
                </span>
                <span className="text-xs">Likes</span>
              </div>
              <div className="flex flex-col items-center text-gray-400">
                <MessageSquare size={20} />
                <span className="text-xs">Chats</span>
              </div>
              <div className="flex flex-col items-center text-gray-400">
                <User size={20} />
                <span className="text-xs">Profile</span>
              </div>
            </div>

            <Button
              onClick={nextStage}
              className="mt-3 px-10 py-5 text-xl font-bold uppercase bg-gradient-to-r from-red-600 to-red-800 text-white shadow-lg hover:from-red-700 hover:to-gray-900 transition-all duration-300 transform hover:scale-105 animate-pulse-slow flex-shrink-0"
            >
              ➡️ UNLOCK DETAILS
            </Button>
          </div>
        )
      case 5: // OLD STAGE 3: Revelation
        return (
          <div className="text-center space-y-8">
            <div className="grid gap-3 text-left max-w-xl mx-auto">
              <p className="text-lg md:text-xl text-white animate-fade-in">
                <span className="text-red-400 font-bold">ALERT:</span> Private messages with suggestive content.
              </p>
              <p className="text-lg md:text-xl text-white animate-fade-in-delay-1">
                <span className="text-red-400 font-bold">ALERT:</span> Likes on unknown profiles' photos.
              </p>
              <p className="text-lg md:text-xl text-white animate-fade-in-delay-2">
                <span className="text-red-400 font-bold">ALERT:</span> Old interactions recovered.
              </p>
            </div>
            <Button
              onClick={nextStage}
              className="mt-10 px-10 py-5 text-xl font-bold uppercase bg-gradient-to-r from-red-600 to-red-800 text-white shadow-lg hover:from-red-700 hover:to-gray-900 transition-all duration-300 transform hover:scale-105 animate-pulse-slow"
            >
              ➡️ UNLOCK DETAILS
            </Button>
          </div>
        )
      case 6: // OLD STAGE 4: Final CTA
        return (
          <div className="text-center space-y-8">
            <p className="text-3xl md:text-4xl font-bold text-white max-w-2xl mx-auto leading-relaxed animate-fade-in">
              “Want full access to secret profiles, deleted conversations, and like history?”
            </p>
            {timeLeft > 0 ? (
              <p className="text-2xl md:text-3xl font-bold text-yellow-400 animate-pulse">
                Offer ends in: {formatTime(timeLeft)}
              </p>
            ) : (
              <p className="text-2xl md:text-3xl font-bold text-red-500">Offer expired!</p>
            )}
            <Button
              onClick={() =>
                (window.location.href = "https://pay.mundpay.com/01982e4d-fc8e-71f4-a541-0a44096af694?ref=")
              } // Simple alert for final CTA
              disabled={timeLeft === 0} // Disable button if offer expired
              className="mt-10 px-10 py-5 text-xl font-bold uppercase bg-gradient-to-r from-red-700 to-black text-white shadow-lg hover:from-red-800 hover:to-gray-900 transition-all duration-300 transform hover:scale-105 animate-pulse-slow disabled:opacity-50 disabled:cursor-not-allowed"
            >
              💣 SEE FINAL RESULT
            </Button>

            {/* Random Access Notifications */}
            <div className="mt-8 w-full max-w-md mx-auto text-left space-y-2 p-4 bg-gray-800/50 rounded-lg border border-gray-700">
              <p className="text-lg font-bold text-white mb-3">
                <span className="text-green-400">[LIVE FEED]</span> Recent Accesses:
              </p>
              {randomNotifications.map((notification) => (
                <div key={notification.id} className="flex items-center gap-2 text-sm text-gray-300 animate-fade-in">
                  <ScanEye size={16} className="text-blue-400" />
                  <span className="font-mono">
                    <span className="text-purple-300">{notification.user}</span> {notification.action}
                  </span>
                  <span className="ml-auto text-xs text-gray-500">{notification.time}</span>
                </div>
              ))}
            </div>
          </div>
        )
      default:
        return null
    }
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center p-4 overflow-hidden bg-gradient-to-br from-black via-gray-900 to-red-900 font-inter">
      {/* Changed font-roboto to font-inter */}
      {/* Background grid pattern */}
      <div
        className={`absolute inset-0 bg-grid-pattern opacity-10 animate-pulse-grid`}
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%239C92AC' fillOpacity='0.2' fillRule='evenodd'%3E%3Ccircle cx='3' cy='3' r='3'/%3E%3Ccircle cx='13' cy='13' r='3'/%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />
      {/* Content container with transition */}
      <div
        className={`relative z-10 transition-opacity duration-500 ${
          showContent ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        {renderStage()}
      </div>
    </div>
  )
}
