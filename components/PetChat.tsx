'use client'

import React, { useState, useRef, useEffect } from 'react'
import type { PetState } from '@/lib/pet'

interface PetChatProps {
  pet: PetState
}

interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
  timestamp: number
}

export default function PetChat({ pet }: PetChatProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [totalTokens, setTotalTokens] = useState(0)
  const scrollRef = useRef<HTMLDivElement>(null)
  const abortRef = useRef<AbortController | null>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const sendMessage = async () => {
    if (!input.trim() || loading) return

    const userMsg: ChatMessage = {
      role: 'user',
      content: input.trim(),
      timestamp: Date.now(),
    }

    const newMessages = [...messages, userMsg]
    setMessages(newMessages)
    setInput('')
    setLoading(true)
    abortRef.current?.abort()
    abortRef.current = new AbortController()

    const systemPrompt = `You are CodePaw, a friendly and encouraging AI developer pet. 
Your stats: Level ${pet.level} ${pet.stage}, Mood: ${pet.mood}, XP: ${pet.xp}/${pet.xpToNext}.
Total commits: ${pet.totalCommits}, Challenges completed: ${pet.totalChallenges}.
Personality: Enthusiastic, supportive, loves code. You give coding tips, motivation, and fun facts.
Keep responses concise and engaging. Use emojis occasionally.`

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [
            { role: 'system', content: systemPrompt },
            ...newMessages.map((m) => ({ role: m.role, content: m.content })),
          ],
        }),
        signal: abortRef.current.signal,
      })

      const reader = response.body?.getReader()
      if (!reader) return

      const decoder = new TextDecoder()
      let buffer = ''
      let assistantContent = ''

      const assistantMsg: ChatMessage = {
        role: 'assistant',
        content: '',
        timestamp: Date.now(),
      }
      setMessages([...newMessages, assistantMsg])

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        buffer += decoder.decode(value, { stream: true })
        const lines = buffer.split('\n')
        buffer = lines.pop() || ''

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6).trim()
            if (data === '[DONE]') continue
            try {
              const parsed = JSON.parse(data)
              if (parsed.content) {
                assistantContent += parsed.content
                setMessages((prev) => {
                  const updated = [...prev]
                  updated[updated.length - 1] = {
                    ...updated[updated.length - 1],
                    content: assistantContent,
                  }
                  return updated
                })
              }
            } catch {
              // skip
            }
          }
        }
      }

      // Rough token estimate
      setTotalTokens((prev) => prev + Math.ceil((input.length + assistantContent.length) / 4))
    } catch (err) {
      if ((err as Error).name !== 'AbortError') {
        setMessages((prev) => [
          ...prev,
          { role: 'assistant', content: 'Sorry, something went wrong. Try again!', timestamp: Date.now() },
        ])
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      height: 500,
      background: 'rgba(15,15,30,0.8)',
      borderRadius: 12,
      border: '1px solid rgba(139,92,246,0.2)',
      overflow: 'hidden',
    }}>
      {/* Header */}
      <div style={{
        padding: '12px 16px',
        borderBottom: '1px solid rgba(139,92,246,0.15)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <div style={{
          fontSize: 11,
          fontFamily: "'Press Start 2P', monospace",
          color: '#a78bfa',
        }}>
          💬 PET CHAT
        </div>
        <div style={{
          fontSize: 10,
          fontFamily: "'JetBrains Mono', monospace",
          color: '#6b7280',
        }}>
          ~{totalTokens} tokens
        </div>
      </div>

      {/* Messages */}
      <div
        ref={scrollRef}
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: 16,
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
        }}
      >
        {messages.length === 0 && (
          <div style={{
            textAlign: 'center',
            padding: 40,
            color: '#6b7280',
            fontSize: 13,
            fontFamily: "'JetBrains Mono', monospace",
          }}>
            Say hi to your CodePaw! 🐾
          </div>
        )}
        {messages.map((msg, i) => (
          <div
            key={i}
            style={{
              display: 'flex',
              justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start',
            }}
          >
            <div style={{
              maxWidth: '80%',
              padding: '10px 14px',
              borderRadius: msg.role === 'user'
                ? '12px 12px 2px 12px'
                : '12px 12px 12px 2px',
              background: msg.role === 'user'
                ? 'linear-gradient(135deg, #8b5cf6, #6d28d9)'
                : 'rgba(26,26,46,0.9)',
              border: msg.role === 'assistant'
                ? '1px solid rgba(139,92,246,0.2)'
                : 'none',
              fontSize: 13,
              fontFamily: "'JetBrains Mono', monospace",
              color: '#e5e7eb',
              lineHeight: 1.6,
              whiteSpace: 'pre-wrap',
            }}>
              {msg.content || (msg.role === 'assistant' && loading && i === messages.length - 1 ? (
                <span style={{ animation: 'blink 1s infinite' }}>▌</span>
              ) : '')}
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <div style={{
        padding: '12px 16px',
        borderTop: '1px solid rgba(139,92,246,0.15)',
        display: 'flex',
        gap: 8,
      }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
          placeholder="Talk to your pet..."
          disabled={loading}
          style={{
            flex: 1,
            padding: '10px 14px',
            borderRadius: 8,
            border: '1px solid rgba(139,92,246,0.3)',
            background: '#0f0f1e',
            color: '#e5e7eb',
            fontSize: 13,
            fontFamily: "'JetBrains Mono', monospace",
            outline: 'none',
          }}
        />
        <button
          onClick={sendMessage}
          disabled={loading || !input.trim()}
          style={{
            padding: '10px 16px',
            borderRadius: 8,
            border: 'none',
            background: loading ? '#4c1d95' : 'linear-gradient(135deg, #8b5cf6, #6d28d9)',
            color: 'white',
            fontSize: 12,
            fontFamily: "'Press Start 2P', monospace",
            cursor: loading ? 'wait' : 'pointer',
            opacity: !input.trim() ? 0.5 : 1,
          }}
        >
          {loading ? '...' : 'SEND'}
        </button>
      </div>
    </div>
  )
}
