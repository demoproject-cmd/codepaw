'use client'

import React, { useEffect, useState } from 'react'
import PixelPet from '@/components/PixelPet'

const FEATURES = [
  { icon: '🐾', title: 'AI Pet Companion', desc: 'Raise a virtual pet that evolves as you code' },
  { icon: '⚔️', title: 'Coding Challenges', desc: 'AI-generated challenges powered by MiMo V2.5 Pro' },
  { icon: '💬', title: 'Pet Chat', desc: 'Talk to your pet with real AI conversations' },
  { icon: '📊', title: 'Track Progress', desc: 'Monitor commits, streaks, and achievements' },
  { icon: '🏆', title: 'Leaderboard', desc: 'Compete with other developers' },
  { icon: '🔗', title: 'GitHub Integration', desc: 'Connect your GitHub profile for real stats' },
]

export default function LandingPage() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0a0a0f',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Background gradient orbs */}
      <div style={{
        position: 'fixed',
        top: '-20%',
        left: '-10%',
        width: 500,
        height: 500,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(139,92,246,0.08), transparent 70%)',
        filter: 'blur(40px)',
      }} />
      <div style={{
        position: 'fixed',
        bottom: '-20%',
        right: '-10%',
        width: 600,
        height: 600,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(52,211,153,0.06), transparent 70%)',
        filter: 'blur(40px)',
      }} />
      <div style={{
        position: 'fixed',
        top: '30%',
        right: '20%',
        width: 300,
        height: 300,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(96,165,250,0.05), transparent 70%)',
        filter: 'blur(40px)',
      }} />

      {/* Content */}
      <div style={{
        maxWidth: 900,
        margin: '0 auto',
        padding: '60px 24px',
        position: 'relative',
        zIndex: 1,
      }}>
        {/* Hero section */}
        <div style={{
          textAlign: 'center',
          marginBottom: 80,
          animation: mounted ? 'fadeInUp 0.8s ease-out' : 'none',
          opacity: mounted ? 1 : 0,
        }}>
          {/* Pet hero */}
          <div style={{
            marginBottom: 40,
            display: 'flex',
            justifyContent: 'center',
          }}>
            <div style={{ animation: 'float 3s ease-in-out infinite' }}>
              <PixelPet stage="baby" level={6} mood="excited" size="lg" />
            </div>
          </div>

          {/* Title */}
          <h1 style={{
            fontSize: 48,
            fontFamily: "'Press Start 2P', monospace",
            marginBottom: 20,
            lineHeight: 1.4,
          }}>
            <span className="rainbow-text">CodePaw</span>
          </h1>

          {/* Subtitle */}
          <p style={{
            fontSize: 16,
            fontFamily: "'JetBrains Mono', monospace",
            color: '#9ca3af',
            maxWidth: 600,
            margin: '0 auto 40px',
            lineHeight: 1.8,
          }}>
            Your AI-powered developer pet. Level up your coding skills while raising a virtual companion that evolves with every commit.
          </p>

          {/* CTA Button */}
          <a
            href="/dashboard"
            style={{
              display: 'inline-block',
              padding: '16px 32px',
              borderRadius: 12,
              background: 'linear-gradient(135deg, #8b5cf6, #6d28d9)',
              color: 'white',
              fontSize: 14,
              fontFamily: "'Press Start 2P', monospace",
              textDecoration: 'none',
              border: '2px solid rgba(139,92,246,0.5)',
              boxShadow: '0 0 30px rgba(139,92,246,0.3)',
              transition: 'all 0.3s ease',
              cursor: 'pointer',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = '0 0 50px rgba(139,92,246,0.5)'
              e.currentTarget.style.transform = 'translateY(-2px)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = '0 0 30px rgba(139,92,246,0.3)'
              e.currentTarget.style.transform = 'translateY(0)'
            }}
          >
            🚀 Launch Dashboard
          </a>

          {/* Powered by */}
          <div style={{
            marginTop: 24,
            fontSize: 11,
            fontFamily: "'JetBrains Mono', monospace",
            color: '#6b7280',
          }}>
            Powered by <span style={{ color: '#a78bfa' }}>Xiaomi MiMo V2.5 Pro</span>
          </div>
        </div>

        {/* Features grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: 20,
          animation: mounted ? 'fadeInUp 0.8s ease-out 0.2s both' : 'none',
        }}>
          {FEATURES.map((f, i) => (
            <div
              key={i}
              style={{
                background: 'rgba(26,26,46,0.6)',
                borderRadius: 14,
                padding: 24,
                border: '1px solid rgba(139,92,246,0.1)',
                transition: 'all 0.3s ease',
                cursor: 'default',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(139,92,246,0.3)'
                e.currentTarget.style.transform = 'translateY(-4px)'
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.3)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(139,92,246,0.1)'
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              <div style={{ fontSize: 32, marginBottom: 12 }}>{f.icon}</div>
              <div style={{
                fontSize: 13,
                fontFamily: "'Press Start 2P', monospace",
                color: '#e5e7eb',
                marginBottom: 8,
                lineHeight: 1.4,
              }}>
                {f.title}
              </div>
              <div style={{
                fontSize: 13,
                fontFamily: "'JetBrains Mono', monospace",
                color: '#9ca3af',
                lineHeight: 1.6,
              }}>
                {f.desc}
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div style={{
          textAlign: 'center',
          marginTop: 80,
          paddingBottom: 40,
          fontSize: 11,
          fontFamily: "'JetBrains Mono', monospace",
          color: '#4b5563',
        }}>
          Built with Next.js 16 · React 19 · TypeScript · Tailwind CSS v4
          <br />
          <span style={{ color: '#6b7280' }}>
            ✨ Powered by Xiaomi MiMo V2.5 Pro
          </span>
        </div>
      </div>
    </div>
  )
}
