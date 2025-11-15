import { NextRequest, NextResponse } from 'next/server'

interface Message {
  id: number
  text: string
  sender: 'user' | 'astrologer'
  timestamp: string
}

// In-memory storage (resets when server restarts)
let messages: Message[] = [
  {
    id: 1,
    text: "Namaste 🙏 Welcome to Divine Astrology. I am here to guide you on your spiritual journey. How may I assist you today?",
    sender: 'astrologer',
    timestamp: new Date().toISOString()
  }
]

// GET - Fetch all messages
export async function GET() {
  return NextResponse.json({ messages })
}

// POST - Add new message
export async function POST(request: NextRequest) {
  const body = await request.json()
  const newMessage: Message = {
    id: messages.length + 1,
    text: body.text,
    sender: body.sender,
    timestamp: new Date().toISOString()
  }
  messages.push(newMessage)
  return NextResponse.json({ message: newMessage })
}

// DELETE - Clear all messages (optional, for testing)
export async function DELETE() {
  messages = [
    {
      id: 1,
      text: "Namaste 🙏 Welcome to Divine Astrology. I am here to guide you on your spiritual journey. How may I assist you today?",
      sender: 'astrologer',
      timestamp: new Date().toISOString()
    }
  ]
  return NextResponse.json({ messages })
}
