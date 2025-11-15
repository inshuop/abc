'use client'

import { useState, useRef, useEffect } from 'react'

interface Message {
  id: number
  text: string
  sender: 'user' | 'astrologer'
  timestamp: Date
}

export default function AdminPanel() {
  const [messages, setMessages] = useState<Message[]>([])
  const [inputText, setInputText] = useState('')
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loginError, setLoginError] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const ADMIN_USERNAME = 'kadm'
  const ADMIN_PASSWORD = '12qw@34'

  // Check if already authenticated in session
  useEffect(() => {
    const auth = sessionStorage.getItem('adminAuth')
    if (auth === 'true') {
      setIsAuthenticated(true)
    }
  }, [])

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
      setIsAuthenticated(true)
      sessionStorage.setItem('adminAuth', 'true')
      setLoginError('')
    } else {
      setLoginError('Invalid username or password')
      setPassword('')
    }
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    sessionStorage.removeItem('adminAuth')
    setUsername('')
    setPassword('')
  }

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

  // Export chat as text file
  const exportChat = () => {
    if (messages.length === 0) {
      alert('No messages to export!')
      return
    }

    let chatText = '=== Divine Astrology - Chat History ===\n\n'
    chatText += `Exported on: ${new Date().toLocaleString()}\n`
    chatText += `Total Messages: ${messages.length}\n\n`
    chatText += '─'.repeat(50) + '\n\n'

    messages.forEach((msg) => {
      const time = msg.timestamp.toLocaleString()
      const sender = msg.sender === 'astrologer' ? '🔮 Astrologer' : '👤 User'
      chatText += `[${time}] ${sender}:\n${msg.text}\n\n`
    })

    chatText += '─'.repeat(50) + '\n'
    chatText += 'End of chat history\n'

    // Create and download file
    const blob = new Blob([chatText], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `astrology-chat-${new Date().getTime()}.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  // Clear all messages
  const clearMessages = async () => {
    if (messages.length === 0) {
      alert('No messages to clear!')
      return
    }

    const shouldExport = confirm('Do you want to export the chat before clearing?')
    if (shouldExport) {
      exportChat()
      // Wait a bit for download to start
      await new Promise(resolve => setTimeout(resolve, 500))
    }

    const shouldClear = confirm('Are you sure you want to clear all messages? This cannot be undone!')
    if (shouldClear) {
      try {
        await fetch('/api/messages', { method: 'DELETE' })
        fetchMessages()
      } catch (error) {
        console.error('Error clearing messages:', error)
      }
    }
  }

  // Load messages on mount and poll every 2 seconds
  useEffect(() => {
    if (isAuthenticated) {
      fetchMessages()
      const interval = setInterval(fetchMessages, 2000)
      return () => clearInterval(interval)
    }
  }, [isAuthenticated])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  // Only auto-scroll when new message is added, not on refresh
  useEffect(() => {
    if (messages.length > 0) {
      const lastMessage = messages[messages.length - 1]
      // Only scroll if message is very recent (within last 3 seconds)
      const timeDiff = new Date().getTime() - new Date(lastMessage.timestamp).getTime()
      if (timeDiff < 3000) {
        scrollToBottom()
      }
    }
  }, [messages])

  const handleSend = async () => {
    if (inputText.trim()) {
      try {
        await fetch('/api/messages', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            text: inputText,
            sender: 'astrologer'
          })
        })
        setInputText('')
        fetchMessages()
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

  // Login Screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center p-3 sm:p-4 mandala-bg">
        <div className="w-full max-w-md">
          <div className="bg-gradient-to-br from-astro-purple/40 to-astro-deep/40 backdrop-blur-lg rounded-2xl sm:rounded-3xl shadow-2xl border border-astro-gold/30 p-6 sm:p-8">
            {/* Login Header */}
            <div className="text-center mb-8">
              <div className="inline-block w-16 h-16 bg-gradient-to-br from-astro-gold to-astro-orange rounded-2xl flex items-center justify-center text-white font-bold text-3xl shadow-lg mb-4">
                D
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-astro-gold mb-2">
                Admin Login
              </h1>
              <p className="text-sm text-gray-400">
                🔮 Divine Astrology Admin Panel
              </p>
            </div>

            {/* Login Form */}
            <form onSubmit={handleLogin} className="space-y-5">
              {loginError && (
                <div className="bg-red-500/20 border border-red-500/50 rounded-xl p-3 text-red-200 text-sm text-center">
                  {loginError}
                </div>
              )}
              
              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">
                  Username
                </label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full bg-astro-purple/40 border border-astro-gold/40 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-astro-gold focus:border-transparent"
                  placeholder="Enter username"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-astro-purple/40 border border-astro-gold/40 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-astro-gold focus:border-transparent"
                  placeholder="Enter password"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-astro-gold to-astro-orange hover:from-astro-orange hover:to-astro-gold text-white font-semibold px-6 py-3 rounded-xl transition-all duration-300 shadow-lg hover:shadow-astro-gold/50"
              >
                Login to Admin Panel 🔐
              </button>
            </form>

            <div className="mt-6 text-center text-xs text-gray-500">
              <p>🌙 Authorized access only 🌟</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Admin Panel (after login)
  return (
    <div className="min-h-screen flex items-center justify-center p-3 sm:p-4 mandala-bg">
      <div className="w-full max-w-4xl">
        {/* Header */}
        <div className="text-center mb-4 sm:mb-6 px-2">
          <div className="inline-block bg-gradient-to-r from-astro-gold to-astro-orange text-white px-4 sm:px-6 py-1.5 sm:py-2 rounded-full font-bold mb-3 text-sm sm:text-base">
            🔮 ADMIN PANEL
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-astro-gold mb-2">
            Divine Consultation
          </h1>
          <p className="text-sm sm:text-base text-gray-300 flex items-center justify-center gap-2">
            <span>✨</span> Respond to seekers as the Astrologer <span>✨</span>
          </p>
        </div>

        {/* Chat Container */}
        <div className="bg-gradient-to-br from-astro-purple/40 to-astro-deep/40 backdrop-blur-lg rounded-2xl sm:rounded-3xl shadow-2xl border border-astro-gold/30 overflow-hidden">
          {/* Admin Controls */}
          <div className="bg-astro-deep/60 border-b border-astro-gold/30 p-3 sm:p-4 flex flex-col sm:flex-row justify-between items-center gap-3">
            <div className="text-xs sm:text-sm text-gray-300">
              <span className="text-astro-gold font-semibold">{messages.length}</span> messages
            </div>
            <div className="flex gap-2 sm:gap-3 w-full sm:w-auto">
              <button
                onClick={exportChat}
                className="flex-1 sm:flex-none bg-green-600/80 hover:bg-green-600 text-white px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300"
              >
                <span className="hidden sm:inline">💾 Export Chat</span>
                <span className="sm:hidden">💾 Export</span>
              </button>
              <button
                onClick={clearMessages}
                className="flex-1 sm:flex-none bg-red-600/80 hover:bg-red-600 text-white px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300"
              >
                <span className="hidden sm:inline">🗑️ Clear All</span>
                <span className="sm:hidden">🗑️ Clear</span>
              </button>
              <button
                onClick={handleLogout}
                className="flex-1 sm:flex-none bg-gray-600/80 hover:bg-gray-600 text-white px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300"
              >
                <span className="hidden sm:inline">🚪 Logout</span>
                <span className="sm:hidden">🚪</span>
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div className="h-[60vh] sm:h-[500px] max-h-[600px] overflow-y-auto p-3 sm:p-6 space-y-3 sm:space-y-4 scrollbar-thin scrollbar-thumb-astro-gold scrollbar-track-transparent">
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
                      <span className="text-xs sm:text-sm text-astro-gold font-semibold">You (Astrologer)</span>
                    </div>
                  )}
                  {message.sender === 'user' && (
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs sm:text-sm font-semibold opacity-80">User</span>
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
          <div className="border-t border-astro-gold/30 p-3 sm:p-4 bg-astro-deep/60">
            <div className="flex gap-2 sm:gap-3">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Reply as Astrologer..."
                className="flex-1 bg-astro-purple/40 border border-astro-gold/40 rounded-full px-4 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-astro-gold focus:border-transparent"
              />
              <button
                onClick={handleSend}
                className="bg-gradient-to-r from-astro-gold to-astro-orange hover:from-astro-orange hover:to-astro-gold text-white font-semibold px-5 sm:px-8 py-2.5 sm:py-3 rounded-full text-sm sm:text-base transition-all duration-300 shadow-lg hover:shadow-astro-gold/50 focus:outline-none focus:ring-2 focus:ring-astro-gold whitespace-nowrap"
              >
                <span className="hidden sm:inline">Reply 🔮</span>
                <span className="sm:hidden">🔮</span>
              </button>
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="text-center mt-4 sm:mt-6 text-gray-400 text-xs sm:text-sm px-2">
          <p>🌙 May the stars guide your path 🌟</p>
        </div>
      </div>
    </div>
  )
}
