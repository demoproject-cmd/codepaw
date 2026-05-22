'use client'

import React from 'react'
import type { EvolutionStage } from '@/lib/pet'

interface PixelPetProps {
  stage: EvolutionStage
  level: number
  mood: string
  size?: 'sm' | 'md' | 'lg'
}

const sizeMap = {
  sm: 80,
  md: 140,
  lg: 200,
}

function EggStage({ size, level }: { size: number; level: number }) {
  const crackLevel = level >= 4 ? 'heavy' : level >= 3 ? 'light' : 'none'
  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      <div
        style={{
          width: size * 0.6,
          height: size * 0.75,
          borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%',
          background: 'linear-gradient(135deg, #c4b5fd, #8b5cf6)',
          position: 'relative',
          margin: 'auto',
          animation: crackLevel === 'heavy'
            ? 'eggShakeHeavy 0.3s infinite'
            : crackLevel === 'light'
            ? 'eggShakeLight 0.8s infinite'
            : 'eggRock 2s ease-in-out infinite',
          boxShadow: '0 0 20px rgba(139, 92, 246, 0.4)',
        }}
      >
        {/* Spots */}
        <div style={{
          position: 'absolute', top: '25%', left: '20%',
          width: size * 0.1, height: size * 0.1,
          borderRadius: '50%', background: 'rgba(255,255,255,0.3)',
        }} />
        <div style={{
          position: 'absolute', top: '45%', right: '25%',
          width: size * 0.08, height: size * 0.08,
          borderRadius: '50%', background: 'rgba(255,255,255,0.2)',
        }} />
        <div style={{
          position: 'absolute', top: '60%', left: '35%',
          width: size * 0.06, height: size * 0.06,
          borderRadius: '50%', background: 'rgba(255,255,255,0.25)',
        }} />
        {/* Cracks */}
        {crackLevel !== 'none' && (
          <div style={{
            position: 'absolute', top: '15%', left: '45%',
            width: 2, height: size * 0.3,
            background: 'rgba(255,255,255,0.6)',
            transform: 'rotate(15deg)',
            clipPath: 'polygon(0 0, 100% 0, 80% 30%, 120% 60%, 60% 80%, 100% 100%, 0 100%, 40% 70%, -20% 40%)',
          }} />
        )}
        {crackLevel === 'heavy' && (
          <div style={{
            position: 'absolute', top: '20%', left: '30%',
            width: 2, height: size * 0.25,
            background: 'rgba(255,255,255,0.5)',
            transform: 'rotate(-20deg)',
          }} />
        )}
      </div>
      {/* Glow */}
      <div style={{
        position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)',
        width: size * 0.5, height: size * 0.1,
        background: 'radial-gradient(ellipse, rgba(139,92,246,0.3), transparent)',
        borderRadius: '50%',
      }} />
    </div>
  )
}

function BabyStage({ size }: { size: number }) {
  return (
    <div style={{ position: 'relative', width: size, height: size, animation: 'float 2s ease-in-out infinite' }}>
      {/* Body */}
      <div style={{
        width: size * 0.5, height: size * 0.45,
        borderRadius: '50%',
        background: 'linear-gradient(135deg, #34d399, #10b981)',
        position: 'absolute', top: '25%', left: '25%',
        boxShadow: '0 0 15px rgba(52, 211, 153, 0.3)',
      }}>
        {/* Eyes */}
        <div style={{
          position: 'absolute', top: '30%', left: '20%',
          width: size * 0.1, height: size * 0.12,
          borderRadius: '50%', background: '#1a1a2e',
        }}>
          <div style={{
            position: 'absolute', top: '15%', left: '25%',
            width: size * 0.04, height: size * 0.04,
            borderRadius: '50%', background: 'white',
          }} />
        </div>
        <div style={{
          position: 'absolute', top: '30%', right: '20%',
          width: size * 0.1, height: size * 0.12,
          borderRadius: '50%', background: '#1a1a2e',
        }}>
          <div style={{
            position: 'absolute', top: '15%', left: '25%',
            width: size * 0.04, height: size * 0.04,
            borderRadius: '50%', background: 'white',
          }} />
        </div>
        {/* Mouth */}
        <div style={{
          position: 'absolute', top: '60%', left: '50%',
          transform: 'translateX(-50%)',
          width: size * 0.08, height: size * 0.04,
          borderRadius: '0 0 50% 50%',
          background: '#065f46',
        }} />
        {/* Blush marks */}
        <div style={{
          position: 'absolute', top: '50%', left: '8%',
          width: size * 0.08, height: size * 0.05,
          borderRadius: '50%', background: 'rgba(244,114,182,0.4)',
        }} />
        <div style={{
          position: 'absolute', top: '50%', right: '8%',
          width: size * 0.08, height: size * 0.05,
          borderRadius: '50%', background: 'rgba(244,114,182,0.4)',
        }} />
      </div>
      {/* Shadow */}
      <div style={{
        position: 'absolute', bottom: '10%', left: '50%',
        transform: 'translateX(-50%)',
        width: size * 0.4, height: size * 0.06,
        background: 'radial-gradient(ellipse, rgba(0,0,0,0.2), transparent)',
        borderRadius: '50%',
      }} />
    </div>
  )
}

function JuniorStage({ size }: { size: number }) {
  return (
    <div style={{ position: 'relative', width: size, height: size, animation: 'float 2.5s ease-in-out infinite' }}>
      {/* Body */}
      <div style={{
        width: size * 0.4, height: size * 0.5,
        borderRadius: '30%',
        background: 'linear-gradient(135deg, #60a5fa, #3b82f6)',
        position: 'absolute', top: '25%', left: '30%',
        boxShadow: '0 0 20px rgba(96,165,250,0.3)',
      }}>
        {/* Star Eyes */}
        <div style={{
          position: 'absolute', top: '25%', left: '15%',
          fontSize: size * 0.12, color: '#fbbf24',
        }}>⭐</div>
        <div style={{
          position: 'absolute', top: '25%', right: '15%',
          fontSize: size * 0.12, color: '#fbbf24',
        }}>⭐</div>
        {/* Smile */}
        <div style={{
          position: 'absolute', top: '55%', left: '50%',
          transform: 'translateX(-50%)',
          width: size * 0.15, height: size * 0.06,
          borderRadius: '0 0 50% 50%',
          background: '#1e3a5f',
        }} />
      </div>
      {/* Arms */}
      <div style={{
        position: 'absolute', top: '40%', left: '12%',
        width: size * 0.12, height: size * 0.06,
        borderRadius: '30%',
        background: '#60a5fa',
        transform: 'rotate(-20deg)',
      }} />
      <div style={{
        position: 'absolute', top: '40%', right: '12%',
        width: size * 0.12, height: size * 0.06,
        borderRadius: '30%',
        background: '#60a5fa',
        transform: 'rotate(20deg)',
      }} />
      {/* Feet */}
      <div style={{
        position: 'absolute', bottom: '15%', left: '28%',
        width: size * 0.15, height: size * 0.08,
        borderRadius: '40%',
        background: '#3b82f6',
      }} />
      <div style={{
        position: 'absolute', bottom: '15%', right: '28%',
        width: size * 0.15, height: size * 0.08,
        borderRadius: '40%',
        background: '#3b82f6',
      }} />
      {/* Shadow */}
      <div style={{
        position: 'absolute', bottom: '5%', left: '50%',
        transform: 'translateX(-50%)',
        width: size * 0.4, height: size * 0.06,
        background: 'radial-gradient(ellipse, rgba(0,0,0,0.2), transparent)',
        borderRadius: '50%',
      }} />
    </div>
  )
}

function SeniorStage({ size }: { size: number }) {
  return (
    <div style={{ position: 'relative', width: size, height: size, animation: 'float 3s ease-in-out infinite' }}>
      {/* Crown */}
      <div style={{
        position: 'absolute', top: '10%', left: '50%',
        transform: 'translateX(-50%)',
        fontSize: size * 0.18,
      }}>👑</div>
      {/* Body */}
      <div style={{
        width: size * 0.45, height: size * 0.55,
        borderRadius: '30% 30% 40% 40%',
        background: 'linear-gradient(135deg, #f59e0b, #d97706)',
        position: 'absolute', top: '25%', left: '27%',
        boxShadow: '0 0 25px rgba(245,158,11,0.4)',
      }}>
        {/* Eyes */}
        <div style={{
          position: 'absolute', top: '20%', left: '18%',
          width: size * 0.09, height: size * 0.1,
          borderRadius: '50%', background: '#1a1a2e',
        }}>
          <div style={{
            position: 'absolute', top: '15%', left: '30%',
            width: size * 0.03, height: size * 0.03,
            borderRadius: '50%', background: 'white',
          }} />
        </div>
        <div style={{
          position: 'absolute', top: '20%', right: '18%',
          width: size * 0.09, height: size * 0.1,
          borderRadius: '50%', background: '#1a1a2e',
        }}>
          <div style={{
            position: 'absolute', top: '15%', left: '30%',
            width: size * 0.03, height: size * 0.03,
            borderRadius: '50%', background: 'white',
          }} />
        </div>
        {/* Smile */}
        <div style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translateX(-50%)',
          width: size * 0.12, height: size * 0.06,
          borderRadius: '0 0 50% 50%',
          background: '#92400e',
        }} />
      </div>
      {/* Cape */}
      <div style={{
        position: 'absolute', top: '30%', left: '15%',
        width: size * 0.2, height: size * 0.45,
        borderRadius: '0 0 50% 50%',
        background: 'linear-gradient(180deg, #ef4444, #dc2626)',
        clipPath: 'polygon(30% 0, 100% 0, 100% 100%, 0 80%)',
      }} />
      {/* Feet */}
      <div style={{
        position: 'absolute', bottom: '12%', left: '25%',
        width: size * 0.15, height: size * 0.08,
        borderRadius: '40%', background: '#d97706',
      }} />
      <div style={{
        position: 'absolute', bottom: '12%', right: '25%',
        width: size * 0.15, height: size * 0.08,
        borderRadius: '40%', background: '#d97706',
      }} />
      {/* Shadow */}
      <div style={{
        position: 'absolute', bottom: '5%', left: '50%',
        transform: 'translateX(-50%)',
        width: size * 0.45, height: size * 0.06,
        background: 'radial-gradient(ellipse, rgba(0,0,0,0.15), transparent)',
        borderRadius: '50%',
      }} />
    </div>
  )
}

function LegendStage({ size }: { size: number }) {
  return (
    <div style={{ position: 'relative', width: size, height: size, animation: 'float 2s ease-in-out infinite' }}>
      {/* Rainbow aura */}
      <div style={{
        position: 'absolute', top: '10%', left: '10%',
        width: '80%', height: '80%',
        borderRadius: '50%',
        background: 'conic-gradient(#ef4444, #f59e0b, #34d399, #3b82f6, #8b5cf6, #ef4444)',
        opacity: 0.15,
        filter: 'blur(8px)',
        animation: 'spin 4s linear infinite',
      }} />
      {/* Halo */}
      <div style={{
        position: 'absolute', top: '5%', left: '50%',
        transform: 'translateX(-50%)',
        width: size * 0.35, height: size * 0.06,
        borderRadius: '50%',
        border: '2px solid #fbbf24',
        boxShadow: '0 0 10px #fbbf24',
      }} />
      {/* Wings */}
      <div style={{
        position: 'absolute', top: '25%', left: '5%',
        width: size * 0.2, height: size * 0.35,
        borderRadius: '50% 50% 50% 0',
        background: 'linear-gradient(135deg, rgba(255,255,255,0.8), rgba(200,200,255,0.4))',
        transform: 'rotate(-15deg)',
      }} />
      <div style={{
        position: 'absolute', top: '25%', right: '5%',
        width: size * 0.2, height: size * 0.35,
        borderRadius: '50% 50% 0 50%',
        background: 'linear-gradient(-135deg, rgba(255,255,255,0.8), rgba(200,200,255,0.4))',
        transform: 'rotate(15deg)',
      }} />
      {/* Body */}
      <div style={{
        width: size * 0.45, height: size * 0.55,
        borderRadius: '30%',
        background: 'linear-gradient(135deg, #ef4444, #dc2626, #b91c1c)',
        position: 'absolute', top: '25%', left: '27%',
        boxShadow: '0 0 30px rgba(239,68,68,0.5)',
      }}>
        {/* Star eyes */}
        <div style={{
          position: 'absolute', top: '22%', left: '15%',
          fontSize: size * 0.1, color: '#fbbf24',
        }}>✨</div>
        <div style={{
          position: 'absolute', top: '22%', right: '15%',
          fontSize: size * 0.1, color: '#fbbf24',
        }}>✨</div>
        {/* Crown */}
        <div style={{
          position: 'absolute', top: '-15%', left: '50%',
          transform: 'translateX(-50%)',
          fontSize: size * 0.15,
        }}>👑</div>
        {/* Smile */}
        <div style={{
          position: 'absolute', top: '52%', left: '50%',
          transform: 'translateX(-50%)',
          width: size * 0.12, height: size * 0.06,
          borderRadius: '0 0 50% 50%',
          background: '#7f1d1d',
        }} />
      </div>
      {/* Particles */}
      {['✨', '⭐', '💫', '🌟'].map((p, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            top: `${15 + i * 15}%`,
            left: i % 2 === 0 ? `${5 + i * 3}%` : 'auto',
            right: i % 2 !== 0 ? `${5 + i * 3}%` : 'auto',
            fontSize: size * 0.08,
            animation: `float ${1.5 + i * 0.3}s ease-in-out infinite`,
            animationDelay: `${i * 0.2}s`,
          }}
        >
          {p}
        </div>
      ))}
      {/* Shadow */}
      <div style={{
        position: 'absolute', bottom: '3%', left: '50%',
        transform: 'translateX(-50%)',
        width: size * 0.5, height: size * 0.06,
        background: 'radial-gradient(ellipse, rgba(239,68,68,0.2), transparent)',
        borderRadius: '50%',
      }} />
    </div>
  )
}

export default function PixelPet({ stage, level, size = 'md' }: PixelPetProps) {
  const px = sizeMap[size]

  const renderStage = () => {
    switch (stage) {
      case 'egg':
        return <EggStage size={px} level={level} />
      case 'baby':
        return <BabyStage size={px} />
      case 'junior':
        return <JuniorStage size={px} />
      case 'senior':
        return <SeniorStage size={px} />
      case 'legend':
        return <LegendStage size={px} />
      default:
        return <EggStage size={px} level={level} />
    }
  }

  return (
    <div style={{ position: 'relative', display: 'inline-block' }}>
      {renderStage()}
      {/* Level badge */}
      <div style={{
        position: 'absolute',
        top: 0,
        right: size === 'sm' ? -8 : -12,
        width: size === 'sm' ? 24 : size === 'md' ? 32 : 40,
        height: size === 'sm' ? 24 : size === 'md' ? 32 : 40,
        borderRadius: '50%',
        background: 'linear-gradient(135deg, #8b5cf6, #6d28d9)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: size === 'sm' ? 10 : size === 'md' ? 13 : 16,
        fontFamily: "'Press Start 2P', monospace",
        color: 'white',
        border: '2px solid rgba(255,255,255,0.3)',
        boxShadow: '0 0 10px rgba(139,92,246,0.5)',
      }}>
        {level}
      </div>
    </div>
  )
}
