'use client'

import React from 'react'
import { STAGES, type EvolutionStage } from '@/lib/pet'

interface EvolutionTimelineProps {
  currentStage: EvolutionStage
}

const stageIcons: Record<EvolutionStage, string> = {
  egg: '🥚',
  baby: '🐣',
  junior: '🚀',
  senior: '🏆',
  legend: '👑',
}

export default function EvolutionTimeline({ currentStage }: EvolutionTimelineProps) {
  const currentIndex = STAGES.findIndex((s) => s.stage === currentStage)

  return (
    <div>
      <div style={{
        fontSize: 10,
        fontFamily: "'Press Start 2P', monospace",
        color: '#a78bfa',
        marginBottom: 16,
      }}>
        EVOLUTION PATH
      </div>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'relative',
        padding: '0 10px',
      }}>
        {/* Connection line */}
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '30px',
          right: '30px',
          height: 2,
          background: 'rgba(139,92,246,0.2)',
          transform: 'translateY(-50%)',
          zIndex: 0,
        }}>
          <div style={{
            width: `${(currentIndex / (STAGES.length - 1)) * 100}%`,
            height: '100%',
            background: 'linear-gradient(90deg, #8b5cf6, #a78bfa)',
            transition: 'width 0.8s ease',
          }} />
        </div>

        {STAGES.map((s, i) => {
          const isActive = i === currentIndex
          const isCompleted = i < currentIndex

          return (
            <div
              key={s.stage}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 8,
                zIndex: 1,
                position: 'relative',
              }}
            >
              <div style={{
                width: 44,
                height: 44,
                borderRadius: '50%',
                background: isActive
                  ? `linear-gradient(135deg, ${s.color}, ${s.color}cc)`
                  : isCompleted
                  ? 'rgba(139,92,246,0.3)'
                  : 'rgba(26,26,46,0.8)',
                border: isActive
                  ? `2px solid ${s.color}`
                  : isCompleted
                  ? '2px solid rgba(139,92,246,0.5)'
                  : '2px solid rgba(255,255,255,0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 20,
                boxShadow: isActive
                  ? `0 0 20px ${s.color}40`
                  : 'none',
                transition: 'all 0.3s ease',
                animation: isActive ? 'pulse 2s infinite' : 'none',
              }}>
                {stageIcons[s.stage]}
              </div>
              <div style={{
                fontSize: 8,
                fontFamily: "'Press Start 2P', monospace",
                color: isActive ? s.color : isCompleted ? '#a78bfa' : '#6b7280',
                textAlign: 'center',
                lineHeight: 1.4,
              }}>
                {s.name}
              </div>
              <div style={{
                fontSize: 9,
                fontFamily: "'JetBrains Mono', monospace",
                color: '#6b7280',
              }}>
                Lv.{s.minLevel}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
