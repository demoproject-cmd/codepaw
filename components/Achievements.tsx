'use client'

import React from 'react'
import type { Achievement } from '@/lib/pet'

interface AchievementsProps {
  achievements: Achievement[]
}

export default function Achievements({ achievements }: AchievementsProps) {
  return (
    <div>
      <div style={{
        fontSize: 10,
        fontFamily: "'Press Start 2P', monospace",
        color: '#a78bfa',
        marginBottom: 12,
      }}>
        ACHIEVEMENTS ({achievements.filter((a) => a.unlocked).length}/{achievements.length})
      </div>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))',
        gap: 10,
      }}>
        {achievements.map((a) => (
          <div
            key={a.id}
            style={{
              padding: 12,
              borderRadius: 10,
              background: a.unlocked
                ? 'linear-gradient(135deg, rgba(139,92,246,0.15), rgba(109,40,217,0.1))'
                : 'rgba(26,26,46,0.6)',
              border: a.unlocked
                ? '1px solid rgba(139,92,246,0.4)'
                : '1px solid rgba(255,255,255,0.05)',
              position: 'relative',
              overflow: 'hidden',
              opacity: a.unlocked ? 1 : 0.6,
              transition: 'all 0.3s ease',
            }}
          >
            {/* Shimmer effect for unlocked */}
            {a.unlocked && (
              <div style={{
                position: 'absolute',
                top: 0,
                left: '-100%',
                width: '50%',
                height: '100%',
                background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)',
                animation: 'shimmer 3s infinite',
              }} />
            )}
            <div style={{
              fontSize: 24,
              marginBottom: 6,
              filter: a.unlocked ? 'none' : 'grayscale(1)',
            }}>
              {a.icon}
            </div>
            <div style={{
              fontSize: 10,
              fontFamily: "'Press Start 2P', monospace",
              color: a.unlocked ? '#e5e7eb' : '#6b7280',
              marginBottom: 4,
              lineHeight: 1.4,
            }}>
              {a.name}
            </div>
            <div style={{
              fontSize: 10,
              fontFamily: "'JetBrains Mono', monospace",
              color: '#9ca3af',
              marginBottom: 6,
            }}>
              {a.description}
            </div>
            {/* Progress bar */}
            {!a.unlocked && a.maxProgress > 1 && (
              <div style={{
                width: '100%',
                height: 4,
                borderRadius: 2,
                background: 'rgba(255,255,255,0.1)',
                overflow: 'hidden',
              }}>
                <div style={{
                  width: `${(a.progress / a.maxProgress) * 100}%`,
                  height: '100%',
                  background: 'linear-gradient(90deg, #8b5cf6, #a78bfa)',
                  borderRadius: 2,
                  transition: 'width 0.5s ease',
                }} />
              </div>
            )}
            {a.unlocked && (
              <div style={{
                fontSize: 9,
                fontFamily: "'Press Start 2P', monospace",
                color: '#34d399',
                marginTop: 4,
              }}>
                ✓ UNLOCKED
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
