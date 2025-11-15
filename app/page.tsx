'use client'

import { useState, useRef, useEffect } from 'react'

interface Message {
  id: number
  text: string
  sender: 'user' | 'astrologer'
  timestamp: Date
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([])
  const [inputText, setInputText] = useState('')
  const [isChatOpen, setIsChatOpen] = useState(false)
  const [quickInput, setQuickInput] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Fetch messages from server
  const fetchMessages = async () => {
    try {
      const response = await fetch('/api/messages')
      const data = await response.json()
      setMessages(data.messages.map((msg: any) => ({
        ...msg,
        timestamp: new Date(msg.timestamp)
      })))
    } catch (error) {
      console.error('Error fetching messages:', error)
    }
  }

  // Load messages on mount and poll every 2 seconds
  useEffect(() => {
    fetchMessages()
    const interval = setInterval(fetchMessages, 2000)
    return () => clearInterval(interval)
  }, [])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleSend = async () => {
    if (inputText.trim()) {
      try {
        await fetch('/api/messages', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            text: inputText,
            sender: 'user'
          })
        })
        setInputText('')
        fetchMessages()
        setTimeout(() => scrollToBottom(), 100)
      } catch (error) {
        console.error('Error sending message:', error)
      }
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const handleQuickInputFocus = () => {
    setIsChatOpen(true)
    setInputText(quickInput)
  }

  return (
    <>
      <div className="min-h-screen p-3 sm:p-4 py-20 sm:py-24 mandala-bg">
        <div className="w-full max-w-6xl mx-auto">
          {/* Welcome Banner */}
          <div className="text-center mb-6 sm:mb-8 px-2">
            <div className="inline-block mb-4">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-astro-gold via-astro-orange to-astro-gold rounded-2xl flex items-center justify-center text-white font-bold text-3xl sm:text-4xl shadow-2xl transform hover:rotate-6 transition-transform">
                D
              </div>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-astro-gold mb-3">
              Divine Astrology Consultation
            </h1>
            <p className="text-base sm:text-lg text-gray-300 mb-4 max-w-2xl mx-auto leading-relaxed">
              Welcome to your spiritual sanctuary. Connect with our experienced astrologer for personalized guidance on life, career, relationships, and spiritual growth.
            </p>
            <div className="flex flex-wrap justify-center gap-3 sm:gap-4 text-xs sm:text-sm mb-6">
              <div className="bg-astro-deep/40 border border-astro-gold/30 rounded-full px-4 py-2 flex items-center gap-2">
                <span className="text-astro-gold">⭐</span>
                <span className="text-gray-300">Vedic Astrology</span>
              </div>
              <div className="bg-astro-deep/40 border border-astro-gold/30 rounded-full px-4 py-2 flex items-center gap-2">
                <span className="text-astro-gold">🌙</span>
                <span className="text-gray-300">Birth Chart Reading</span>
              </div>
              <div className="bg-astro-deep/40 border border-astro-gold/30 rounded-full px-4 py-2 flex items-center gap-2">
                <span className="text-astro-gold">✨</span>
                <span className="text-gray-300">Life Guidance</span>
              </div>
            </div>
            
            {/* Quick Chat Input */}
            <div className="max-w-2xl mx-auto mt-8">
              <div className="bg-gradient-to-br from-astro-purple/40 to-astro-deep/40 backdrop-blur-lg rounded-2xl sm:rounded-3xl shadow-2xl border border-astro-gold/30 p-4 sm:p-6">
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={quickInput}
                    onChange={(e) => setQuickInput(e.target.value)}
                    onFocus={handleQuickInputFocus}
                    placeholder="Type your question to start consultation..."
                    className="flex-1 bg-astro-purple/40 border border-astro-gold/40 rounded-full px-4 sm:px-6 py-3 sm:py-4 text-sm sm:text-base text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-astro-gold focus:border-transparent"
                  />
                  <button
                    onClick={() => setIsChatOpen(true)}
                    className="bg-gradient-to-r from-astro-gold to-astro-orange hover:from-astro-orange hover:to-astro-gold text-white font-semibold px-6 sm:px-8 py-3 sm:py-4 rounded-full text-sm sm:text-base transition-all duration-300 shadow-lg hover:shadow-astro-gold/50"
                  >
                    💬
                  </button>
                </div>
                <p className="text-center text-xs sm:text-sm text-gray-400 mt-3">
                  Click or start typing to open full chat window
                </p>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-6 mb-6 mt-8">
            {/* Info Section */}
            <div className="lg:col-span-2">
              <div className="bg-gradient-to-br from-astro-purple/40 to-astro-deep/40 backdrop-blur-lg rounded-2xl sm:rounded-3xl shadow-2xl border border-astro-gold/30 p-6 sm:p-8">
                <h2 className="text-2xl sm:text-3xl font-bold text-astro-gold mb-4">
                  Why Choose Divine Astrology?
                </h2>
                <div className="space-y-4 text-gray-300">
                  <div className="flex gap-4 items-start">
                    <div className="flex-shrink-0 w-10 h-10 bg-astro-gold/20 rounded-full flex items-center justify-center text-astro-gold text-xl">
                      🔮
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Expert Guidance</h3>
                      <p className="text-sm sm:text-base text-gray-400">Experienced astrologers with deep knowledge of Vedic traditions</p>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start">
                    <div className="flex-shrink-0 w-10 h-10 bg-astro-gold/20 rounded-full flex items-center justify-center text-astro-gold text-xl">
                      ⚡
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Real-Time Chat</h3>
                      <p className="text-sm sm:text-base text-gray-400">Instant responses to your questions and concerns</p>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start">
                    <div className="flex-shrink-0 w-10 h-10 bg-astro-gold/20 rounded-full flex items-center justify-center text-astro-gold text-xl">
                      🌟
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Personalized Insights</h3>
                      <p className="text-sm sm:text-base text-gray-400">Customized readings based on your unique birth chart</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Info Sidebar */}
            <div className="space-y-6">
              {/* Services */}
              <div className="bg-gradient-to-br from-astro-purple/40 to-astro-deep/40 backdrop-blur-lg rounded-2xl sm:rounded-3xl shadow-xl border border-astro-gold/30 p-5 sm:p-6">
                <h3 className="text-xl font-bold text-astro-gold mb-4 flex items-center gap-2">
                  <span>🔮</span> Our Services
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-2">
                    <span className="text-astro-orange mt-1">✦</span>
                    <span className="text-gray-300">Personal Horoscope Reading</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-astro-orange mt-1">✦</span>
                    <span className="text-gray-300">Career & Finance Guidance</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-astro-orange mt-1">✦</span>
                    <span className="text-gray-300">Relationship Compatibility</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-astro-orange mt-1">✦</span>
                    <span className="text-gray-300">Health & Wellness Insights</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-astro-orange mt-1">✦</span>
                    <span className="text-gray-300">Spiritual Life Purpose</span>
                  </div>
                </div>
              </div>

              {/* Testimonial */}
              <div className="bg-gradient-to-br from-astro-gold/10 to-astro-orange/10 backdrop-blur-lg rounded-2xl sm:rounded-3xl shadow-xl border border-astro-gold/30 p-5 sm:p-6">
                <div className="text-center">
                  <div className="text-3xl mb-3">⭐⭐⭐⭐⭐</div>
                  <p className="text-sm sm:text-base text-gray-300 italic mb-3">
                    "The guidance I received was incredibly accurate and helpful. Truly transformative!"
                  </p>
                  <p className="text-xs text-gray-500">- Satisfied Seeker</p>
                </div>
              </div>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="text-center mt-4 sm:mt-6 text-gray-400 text-xs sm:text-sm px-2">
            <p>🌙 May the stars guide your path 🌟</p>
          </div>
        </div>
      </div>

      {/* Fullscreen Chat Modal */}
      {isChatOpen && (
        <div className="fixed inset-0 z-50 bg-astro-deep/95 backdrop-blur-md flex items-center justify-center p-0 sm:p-4">
          <div className="w-full h-full sm:h-[90vh] sm:max-w-4xl bg-gradient-to-br from-astro-purple/40 to-astro-deep/40 backdrop-blur-lg sm:rounded-3xl shadow-2xl border-0 sm:border border-astro-gold/30 flex flex-col">
            {/* Chat Header */}
            <div className="bg-astro-deep/80 border-b border-astro-gold/30 p-4 sm:p-5 flex justify-between items-center sm:rounded-t-3xl">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-astro-gold flex items-center gap-2">
                  <span>🔮</span> Astrologer Chat
                </h2>
                <p className="text-xs sm:text-sm text-gray-400 mt-1">Your spiritual guide is here</p>
              </div>
              <button
                onClick={() => setIsChatOpen(false)}
                className="w-10 h-10 sm:w-12 sm:h-12 bg-red-600/80 hover:bg-red-600 rounded-full flex items-center justify-center text-white text-xl sm:text-2xl transition-all duration-300 shadow-lg"
                aria-label="Close chat"
              >
                ✕
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-3 sm:space-y-4 scrollbar-thin scrollbar-thumb-astro-gold scrollbar-track-transparent">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] sm:max-w-[75%] md:max-w-[70%] rounded-xl sm:rounded-2xl p-3 sm:p-4 ${
                      message.sender === 'user'
                        ? 'bg-gradient-to-r from-astro-orange to-astro-gold text-white'
                        : 'bg-astro-deep/60 border border-astro-gold/40 text-gray-100'
                    }`}
                  >
                    {message.sender === 'astrologer' && (
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xl sm:text-2xl">🔮</span>
                        <span className="text-xs sm:text-sm text-astro-gold font-semibold">Astrologer</span>
                      </div>
                    )}
                    <p className="text-sm sm:text-base leading-relaxed break-words">{message.text}</p>
                    <p className="text-xs opacity-60 mt-2">
                      {message.timestamp.toLocaleTimeString('en-US', { 
                        hour: '2-digit', 
                        minute: '2-digit' 
                      })}
                    </p>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="border-t border-astro-gold/30 p-4 sm:p-5 bg-astro-deep/80 sm:rounded-b-3xl">
              <div className="flex gap-2 sm:gap-3">
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your message..."
                  className="flex-1 bg-astro-purple/40 border border-astro-gold/40 rounded-full px-4 sm:px-6 py-3 sm:py-4 text-sm sm:text-base text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-astro-gold focus:border-transparent"
                />
                <button
                  onClick={handleSend}
                  className="bg-gradient-to-r from-astro-gold to-astro-orange hover:from-astro-orange hover:to-astro-gold text-white font-semibold px-6 sm:px-10 py-3 sm:py-4 rounded-full text-sm sm:text-base transition-all duration-300 shadow-lg hover:shadow-astro-gold/50 focus:outline-none focus:ring-2 focus:ring-astro-gold whitespace-nowrap"
                >
                  <span className="hidden sm:inline">Send 🪔</span>
                  <span className="sm:hidden">🪔</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
