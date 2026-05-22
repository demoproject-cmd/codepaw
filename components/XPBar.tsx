'use client'

import React from 'react'

interface XPBarProps {
  xp: number
  xpToNext: number
  level: number
}

export default function XPBar({ xp, xpToNext, level }: XPBarProps) {
  const percentage = Math.min((xp / xpToNext) * 100, 100)

  return (
    <div style={{ width: '100%' }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        marginBottom: 6,
        fontSize: 11,
        fontFamily: "'Press Start 2P', monospace",
        color: '#a78bfa',
      }}>
        <span>LV.{level}</span>
        <span>{xp} / {xpToNext} XP</span>
      </div>
      <div style={{
        width: '100%',
        height: 16,
        background: '#1a1a2e',
        borderRadius: 8,
        overflow: 'hidden',
        border: '1px solid rgba(139,92,246,0.3)',
        position: 'relative',
      }}>
        <div style={{
          width: `${percentage}%`,
          height: '100%',
          background: 'linear-gradient(90deg, #8b5cf6, #a78bfa, #c4b5fd)',
          borderRadius: 8,
          transition: 'width 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
          position: 'relative',
          overflow: 'hidden',
        }}>
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '50%',
            background: 'linear-gradient(180deg, rgba(255,255,255,0.2), transparent)',
            borderRadius: '8px 8px 0 0',
          }} />
        </div>
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          fontSize: 8,
          fontFamily: "'Press Start 2P', monospace",
          color: 'white',
          textShadow: '1px 1px 2px rgba(0,0,0,0.8)',
          zIndex: 1,
        }}>
          {Math.round(percentage)}%
        </div>
      </div>
    </div>
  )
}
