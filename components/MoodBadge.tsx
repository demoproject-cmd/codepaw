'use client'

import React from 'react'
import type { PetMood } from '@/lib/pet'

interface MoodBadgeProps {
  mood: PetMood
}

const moodConfig: Record<PetMood, { emoji: string; label: string; color: string; bg: string }> = {
  happy: { emoji: '😊', label: 'Happy', color: '#34d399', bg: 'rgba(52,211,153,0.15)' },
  hungry: { emoji: '😋', label: 'Hungry', color: '#f87171', bg: 'rgba(248,113,113,0.15)' },
  sleepy: { emoji: '😴', label: 'Sleepy', color: '#60a5fa', bg: 'rgba(96,165,250,0.15)' },
  excited: { emoji: '🤩', label: 'Excited', color: '#fbbf24', bg: 'rgba(251,191,36,0.15)' },
}

export default function MoodBadge({ mood }: MoodBadgeProps) {
  const config = moodConfig[mood]

  return (
    <div style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      padding: '6px 14px',
      borderRadius: 20,
      background: config.bg,
      border: `1px solid ${config.color}40`,
      fontSize: 13,
      fontFamily: "'JetBrains Mono', monospace",
      color: config.color,
    }}>
      <span style={{ fontSize: 16 }}>{config.emoji}</span>
      <span style={{ fontWeight: 600 }}>{config.label}</span>
    </div>
  )
}
