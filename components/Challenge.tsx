'use client'

import React, { useState, useCallback, useRef } from 'react'
import { getChallengeThemes } from '@/lib/pet'

type ChallengeType = 'algorithm' | 'debug' | 'optimize' | 'explain'

interface ChallengeProps {
  level: number
  onComplete: () => void
}

const CHALLENGE_TYPES: { type: ChallengeType; icon: string; label: string }[] = [
  { type: 'algorithm', icon: '🧮', label: 'Algorithm' },
  { type: 'debug', icon: '🐛', label: 'Debug' },
  { type: 'optimize', icon: '⚡', label: 'Optimize' },
  { type: 'explain', icon: '📖', label: 'Explain' },
]

function getDifficulty(level: number): string {
  if (level <= 5) return 'beginner'
  if (level <= 15) return 'intermediate'
  if (level <= 30) return 'advanced'
  return 'expert'
}

export default function Challenge({ level, onComplete }: ChallengeProps) {
  const [selectedType, setSelectedType] = useState<ChallengeType | null>(null)
  const [challengeText, setChallengeText] = useState('')
  const [reasoningText, setReasoningText] = useState('')
  const [loading, setLoading] = useState(false)
  const [completed, setCompleted] = useState(false)
  const abortRef = useRef<AbortController | null>(null)

  const generateChallenge = useCallback(async (type: ChallengeType) => {
    if (loading) return
    abortRef.current?.abort()
    abortRef.current = new AbortController()

    setSelectedType(type)
    setLoading(true)
    setChallengeText('')
    setReasoningText('')
    setCompleted(false)

    const themes = getChallengeThemes()
    const difficulty = getDifficulty(level)
    const theme = themes[Math.floor(Math.random() * themes.length)]

    const systemPrompt = `You are a coding challenge generator for a developer pet game called CodePaw. 
The user is at level ${level} (difficulty: ${difficulty}). 
Generate a single ${type} coding challenge about ${theme}.
Keep it concise but clear. Include the problem statement, constraints, and expected output.
Format it as a clean challenge description.`

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: `Generate a ${difficulty} level ${type} challenge about ${theme}. Make it engaging and educational.` },
          ],
        }),
        signal: abortRef.current.signal,
      })

      const reader = response.body?.getReader()
      if (!reader) return

      const decoder = new TextDecoder()
      let buffer = ''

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
                setChallengeText((prev) => prev + parsed.content)
              }
              if (parsed.reasoning) {
                setReasoningText((prev) => prev + parsed.reasoning)
              }
            } catch {
              // skip
            }
          }
        }
      }
    } catch (err) {
      if ((err as Error).name !== 'AbortError') {
        setChallengeText('Failed to generate challenge. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }, [level, loading])

  const handleComplete = () => {
    setCompleted(true)
    onComplete()
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Challenge type selector */}
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        {CHALLENGE_TYPES.map((ct) => (
          <button
            key={ct.type}
            onClick={() => generateChallenge(ct.type)}
            disabled={loading}
            style={{
              padding: '10px 16px',
              borderRadius: 10,
              border: selectedType === ct.type
                ? '2px solid #8b5cf6'
                : '1px solid rgba(139,92,246,0.3)',
              background: selectedType === ct.type
                ? 'rgba(139,92,246,0.2)'
                : 'rgba(26,26,46,0.8)',
              color: '#e5e7eb',
              fontSize: 12,
              fontFamily: "'JetBrains Mono', monospace",
              cursor: loading ? 'wait' : 'pointer',
              transition: 'all 0.2s ease',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <span style={{ fontSize: 16 }}>{ct.icon}</span>
            {ct.label}
          </button>
        ))}
      </div>

      {/* Difficulty badge */}
      {selectedType && (
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          fontSize: 11,
          fontFamily: "'Press Start 2P', monospace",
          color: '#a78bfa',
        }}>
          <span>Difficulty:</span>
          <span style={{
            padding: '2px 8px',
            borderRadius: 4,
            background: 'rgba(139,92,246,0.2)',
            textTransform: 'uppercase',
          }}>
            {getDifficulty(level)}
          </span>
        </div>
      )}

      {/* Challenge content */}
      {(loading || challengeText) && (
        <div style={{
          background: 'rgba(15,15,30,0.8)',
          borderRadius: 12,
          padding: 20,
          border: '1px solid rgba(139,92,246,0.2)',
          minHeight: 150,
        }}>
          {reasoningText && (
            <div style={{
              marginBottom: 12,
              padding: 12,
              borderRadius: 8,
              background: 'rgba(139,92,246,0.05)',
              borderLeft: '3px solid #8b5cf6',
              fontSize: 12,
              fontFamily: "'JetBrains Mono', monospace",
              color: '#9ca3af',
              lineHeight: 1.6,
              whiteSpace: 'pre-wrap',
            }}>
              {reasoningText}
            </div>
          )}
          <div style={{
            fontSize: 14,
            fontFamily: "'JetBrains Mono', monospace",
            color: '#d1d5db',
            lineHeight: 1.8,
            whiteSpace: 'pre-wrap',
          }}>
            {challengeText}
            {loading && <span style={{ animation: 'blink 1s infinite' }}>▌</span>}
          </div>
        </div>
      )}

      {/* Action buttons */}
      {challengeText && !loading && (
        <div style={{ display: 'flex', gap: 10 }}>
          {!completed ? (
            <>
              <button
                onClick={handleComplete}
                style={{
                  padding: '10px 20px',
                  borderRadius: 8,
                  border: 'none',
                  background: 'linear-gradient(135deg, #34d399, #10b981)',
                  color: 'white',
                  fontSize: 12,
                  fontFamily: "'Press Start 2P', monospace",
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
              >
                ✅ Complete
              </button>
              <button
                onClick={() => selectedType && generateChallenge(selectedType)}
                style={{
                  padding: '10px 20px',
                  borderRadius: 8,
                  border: '1px solid rgba(139,92,246,0.3)',
                  background: 'rgba(26,26,46,0.8)',
                  color: '#a78bfa',
                  fontSize: 12,
                  fontFamily: "'Press Start 2P', monospace",
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
              >
                🔄 New Challenge
              </button>
            </>
          ) : (
            <div style={{
              padding: '10px 20px',
              borderRadius: 8,
              background: 'rgba(52,211,153,0.15)',
              border: '1px solid rgba(52,211,153,0.3)',
              color: '#34d399',
              fontSize: 12,
              fontFamily: "'Press Start 2P', monospace",
            }}>
              🎉 +25 XP Earned!
            </div>
          )}
        </div>
      )}

      {/* Empty state */}
      {!selectedType && !loading && (
        <div style={{
          textAlign: 'center',
          padding: 40,
          color: '#6b7280',
          fontSize: 13,
          fontFamily: "'JetBrains Mono', monospace",
        }}>
          Select a challenge type to begin! 🎯
        </div>
      )}
    </div>
  )
}
