'use client'

import React from 'react'
import type { Activity } from '@/lib/pet'

interface ActivityFeedProps {
  activities: Activity[]
}

function timeAgo(timestamp: number): string {
  const seconds = Math.floor((Date.now() - timestamp) / 1000)
  if (seconds < 60) return 'just now'
  const minutes = Math.floor(seconds / 60)
  if (minutes < 60) return `${minutes}m ago`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  return `${days}d ago`
}

export default function ActivityFeed({ activities }: ActivityFeedProps) {
  const visible = activities.slice(0, 20)

  if (visible.length === 0) {
    return (
      <div style={{
        textAlign: 'center',
        padding: 30,
        color: '#6b7280',
        fontSize: 13,
        fontFamily: "'JetBrains Mono', monospace",
      }}>
        No activity yet. Start coding! 🚀
      </div>
    )
  }

  return (
    <div style={{
      maxHeight: 300,
      overflowY: 'auto',
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      paddingRight: 4,
    }}>
      {visible.map((a) => (
        <div
          key={a.id}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '10px 14px',
            borderRadius: 8,
            background: 'rgba(26,26,46,0.6)',
            border: '1px solid rgba(255,255,255,0.05)',
            transition: 'background 0.2s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(26,26,46,0.9)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(26,26,46,0.6)'
          }}
        >
          <span style={{ fontSize: 18, flexShrink: 0 }}>{a.icon}</span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{
              fontSize: 12,
              color: '#d1d5db',
              fontFamily: "'JetBrains Mono', monospace",
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}>
              {a.description}
            </div>
          </div>
          <div style={{ textAlign: 'right', flexShrink: 0 }}>
            <div style={{
              fontSize: 11,
              color: '#a78bfa',
              fontFamily: "'JetBrains Mono', monospace",
              fontWeight: 600,
            }}>
              +{a.xpEarned} XP
            </div>
            <div style={{
              fontSize: 10,
              color: '#6b7280',
              fontFamily: "'JetBrains Mono', monospace",
            }}>
              {timeAgo(a.timestamp)}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
