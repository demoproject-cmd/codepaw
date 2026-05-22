'use client'

import React from 'react'

interface LeaderboardProps {
  playerName: string
  playerLevel: number
  playerXP: number
}

interface MockPlayer {
  name: string
  level: number
  xp: number
  avatar: string
}

const MOCK_PLAYERS: MockPlayer[] = [
  { name: 'CodeNinja42', level: 45, xp: 12500, avatar: '🥷' },
  { name: 'ByteWizard', level: 38, xp: 9800, avatar: '🧙' },
  { name: 'PixelDragon', level: 32, xp: 7600, avatar: '🐉' },
  { name: 'StackQueen', level: 28, xp: 6200, avatar: '👑' },
  { name: 'RustLord', level: 25, xp: 5100, avatar: '🦀' },
  { name: 'GitMaster', level: 22, xp: 4300, avatar: '📦' },
  { name: 'BugHunter', level: 19, xp: 3500, avatar: '🐛' },
  { name: 'CloudRunner', level: 16, xp: 2800, avatar: '☁️' },
  { name: 'DataMiner', level: 12, xp: 1900, avatar: '⛏️' },
  { name: 'NewCoder', level: 8, xp: 900, avatar: '🌱' },
]

function getMedal(index: number): string {
  if (index === 0) return '🥇'
  if (index === 1) return '🥈'
  if (index === 2) return '🥉'
  return ''
}

export default function Leaderboard({ playerName, playerLevel, playerXP }: LeaderboardProps) {
  const player = { name: playerName, level: playerLevel, xp: playerXP, avatar: '🐾' }
  const allPlayers = [...MOCK_PLAYERS, player].sort((a, b) => b.level - a.level || b.xp - a.xp)
  const playerIndex = allPlayers.findIndex((p) => p.name === playerName)

  return (
    <div>
      <div style={{
        fontSize: 10,
        fontFamily: "'Press Start 2P', monospace",
        color: '#a78bfa',
        marginBottom: 16,
      }}>
        🏆 LEADERBOARD
      </div>
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 6,
      }}>
        {allPlayers.map((p, i) => {
          const isPlayer = p.name === playerName
          const medal = getMedal(i)

          return (
            <div
              key={p.name}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '10px 14px',
                borderRadius: 8,
                background: isPlayer
                  ? 'linear-gradient(135deg, rgba(139,92,246,0.2), rgba(109,40,217,0.15))'
                  : 'rgba(26,26,46,0.6)',
                border: isPlayer
                  ? '1px solid rgba(139,92,246,0.4)'
                  : '1px solid rgba(255,255,255,0.05)',
                transition: 'all 0.2s ease',
              }}
            >
              {/* Rank */}
              <div style={{
                width: 30,
                fontSize: 14,
                textAlign: 'center',
                fontFamily: "'JetBrains Mono', monospace",
                color: i < 3 ? '#fbbf24' : '#6b7280',
                fontWeight: i < 3 ? 700 : 400,
              }}>
                {medal || `#${i + 1}`}
              </div>

              {/* Avatar */}
              <div style={{
                width: 36,
                height: 36,
                borderRadius: '50%',
                background: isPlayer
                  ? 'linear-gradient(135deg, #8b5cf6, #6d28d9)'
                  : 'rgba(26,26,46,0.8)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 18,
              }}>
                {p.avatar}
              </div>

              {/* Info */}
              <div style={{ flex: 1 }}>
                <div style={{
                  fontSize: 12,
                  fontFamily: "'JetBrains Mono', monospace",
                  color: isPlayer ? '#e5e7eb' : '#d1d5db',
                  fontWeight: isPlayer ? 700 : 400,
                }}>
                  {p.name} {isPlayer && <span style={{ color: '#a78bfa', fontSize: 10 }}>(you)</span>}
                </div>
              </div>

              {/* Level & XP */}
              <div style={{ textAlign: 'right' }}>
                <div style={{
                  fontSize: 12,
                  fontFamily: "'Press Start 2P', monospace",
                  color: isPlayer ? '#a78bfa' : '#9ca3af',
                }}>
                  Lv.{p.level}
                </div>
                <div style={{
                  fontSize: 10,
                  fontFamily: "'JetBrains Mono', monospace",
                  color: '#6b7280',
                }}>
                  {p.xp.toLocaleString()} XP
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
