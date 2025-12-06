'use client'

import { useState, useRef, useEffect } from "react"

interface Message {
  sender: "user" | "ai"
  text: string
}

export default function ChatBubble() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const chatEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, loading, open])

  const sendMessage = async () => {
    if (!input.trim()) return
    const userMessage: Message = { sender: "user", text: input }
    setMessages(prev => [...prev, userMessage])
    setInput("")
    setLoading(true)

    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: userMessage.text })
      })

      const data = await res.json()
      const aiMessage: Message = { sender: "ai", text: data.answer }
      setMessages(prev => [...prev, aiMessage])
    } catch (err) {
      console.error(err)
      setMessages(prev => [...prev, { sender: "ai", text: "Error: Could not get answer." }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      {/* Floating Bubble */}
      <div className="fixed bottom-4 left-4 z-50">
        {!open && (
          <button
            onClick={() => setOpen(true)}
            className="w-14 h-14 rounded-full bg-blue-500 text-white shadow-lg flex items-center justify-center hover:bg-blue-600"
          >
            💬
          </button>
        )}

        {/* Chat Window */}
        {open && (
          <div className="flex flex-col w-80 h-[500px] bg-white border rounded-lg shadow-lg overflow-hidden">
            {/* Header */}
            <div className="bg-blue-500 text-white px-4 py-2 flex justify-between items-center">
              <span>Chat with AI</span>
              <button onClick={() => setOpen(false)} className="font-bold">✕</button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-2 space-y-2">
              {messages.map((m, idx) => (
                <div key={idx} className={`flex ${m.sender === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[70%] px-4 py-2 rounded-lg break-words 
                    ${m.sender === "user" ? "bg-blue-500 text-white rounded-br-none" : "bg-gray-200 text-black rounded-bl-none"}`}>
                    {m.text}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-gray-200 text-black px-4 py-2 rounded-lg rounded-bl-none animate-pulse">
                    AI is typing...
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Input */}
            <div className="flex border-t p-2 gap-2">
              <input
                className="flex-1 border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === "Enter" && sendMessage()}
                placeholder="Type your message..."
              />
              <button
                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                onClick={sendMessage}
              >
                Send
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  )
}
