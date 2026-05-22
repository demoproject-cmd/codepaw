'use client'

import React from 'react'

interface StatCardProps {
  icon: string
  label: string
  value: string | number
}

export default function StatCard({ icon, label, value }: StatCardProps) {
  return (
    <div style={{
      background: 'linear-gradient(135deg, rgba(26,26,46,0.9), rgba(15,15,30,0.9))',
      borderRadius: 12,
      padding: '16px 20px',
      border: '1px solid rgba(139,92,246,0.15)',
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      transition: 'all 0.2s ease',
      cursor: 'default',
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.borderColor = 'rgba(139,92,246,0.4)'
      e.currentTarget.style.transform = 'translateY(-1px)'
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.borderColor = 'rgba(139,92,246,0.15)'
      e.currentTarget.style.transform = 'translateY(0)'
    }}
    >
      <div style={{
        width: 40,
        height: 40,
        borderRadius: 10,
        background: 'rgba(139,92,246,0.1)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 20,
        flexShrink: 0,
      }}>
        {icon}
      </div>
      <div>
        <div style={{
          fontSize: 10,
          fontFamily: "'Press Start 2P', monospace",
          color: '#6b7280',
          marginBottom: 4,
          textTransform: 'uppercase',
        }}>
          {label}
        </div>
        <div style={{
          fontSize: 20,
          fontWeight: 700,
          fontFamily: "'JetBrains Mono', monospace",
          color: '#e5e7eb',
        }}>
          {value}
        </div>
      </div>
    </div>
  )
}
