'use client'

import React, { useState, useEffect, useCallback } from 'react'
import PixelPet from '@/components/PixelPet'
import XPBar from '@/components/XPBar'
import MoodBadge from '@/components/MoodBadge'
import StatCard from '@/components/StatCard'
import ActivityFeed from '@/components/ActivityFeed'
import GitHubConnect from '@/components/GitHubConnect'
import Challenge from '@/components/Challenge'
import PetChat from '@/components/PetChat'
import Achievements from '@/components/Achievements'
import EvolutionTimeline from '@/components/EvolutionTimeline'
import Leaderboard from '@/components/Leaderboard'
import {
  loadPet, savePet, feedPet, petPet, addCommits, completeChallenge,
  type PetState, type GitHubData, getAchievementProgress, STAGES,
} from '@/lib/pet'

type Tab = 'stats' | 'challenges' | 'chat' | 'rankings'

const TABS: { id: Tab; icon: string; label: string }[] = [
  { id: 'stats', icon: '📊', label: 'Stats' },
  { id: 'challenges', icon: '⚔️', label: 'Challenges' },
  { id: 'chat', icon: '💬', label: 'Chat' },
  { id: 'rankings', icon: '🏆', label: 'Rankings' },
]

export default function DashboardPage() {
  const [pet, setPet] = useState<PetState | null>(null)
  const [activeTab, setActiveTab] = useState<Tab>('stats')
  const [editingName, setEditingName] = useState(false)
  const [newName, setNewName] = useState('')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setPet(loadPet())
  }, [])

  useEffect(() => {
    if (pet) savePet(pet)
  }, [pet])

  const handleFeed = useCallback(() => {
    setPet((p) => (p ? feedPet(p) : p))
  }, [])

  const handlePet = useCallback(() => {
    setPet((p) => (p ? petPet(p) : p))
  }, [])

  const handleChallengeComplete = useCallback(() => {
    setPet((p) => (p ? completeChallenge(p) : p))
  }, [])

  const handleGitHubConnect = useCallback((data: GitHubData) => {
    setPet((p) => {
      if (!p) return p
      const updated = { ...p, github: data }
      // Unlock achievement
      const achievements = updated.achievements.map((a) =>
        a.id === 'github_connected' ? { ...a, progress: 1, unlocked: true } : a
      )
      return { ...updated, achievements }
    })
  }, [])

  const handleCommit = useCallback(() => {
    setPet((p) => (p ? addCommits(p, Math.floor(Math.random() * 5) + 1) : p))
  }, [])

  const handleNameSave = useCallback(() => {
    if (newName.trim()) {
      setPet((p) => (p ? { ...p, name: newName.trim() } : p))
    }
    setEditingName(false)
  }, [newName])

  if (!pet) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#0a0a0f',
      }}>
        <div style={{
          fontSize: 14,
          fontFamily: "'Press Start 2P', monospace",
          color: '#a78bfa',
          animation: 'pulse 1.5s infinite',
        }}>
          Loading...
        </div>
      </div>
    )
  }

  const stageInfo = STAGES.find((s) => s.stage === pet.stage)
  const achievementProgress = getAchievementProgress(pet)

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0a0a0f',
      position: 'relative',
    }}>
      {/* Background orbs */}
      <div style={{
        position: 'fixed', top: '-15%', left: '-10%',
        width: 400, height: 400, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(139,92,246,0.06), transparent 70%)',
        filter: 'blur(40px)',
      }} />
      <div style={{
        position: 'fixed', bottom: '-15%', right: '-10%',
        width: 500, height: 500, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(52,211,153,0.04), transparent 70%)',
        filter: 'blur(40px)',
      }} />

      <div style={{
        maxWidth: 1100,
        margin: '0 auto',
        padding: '24px 20px',
        position: 'relative',
        zIndex: 1,
      }}>
        {/* Header */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 24,
          flexWrap: 'wrap',
          gap: 12,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              fontSize: 20,
              fontFamily: "'Press Start 2P', monospace",
            }}>
              <span className="rainbow-text">🐾 CodePaw</span>
            </div>
          </div>
          <div style={{
            fontSize: 11,
            fontFamily: "'JetBrains Mono', monospace",
            color: '#6b7280',
          }}>
            Powered by MiMo V2.5 Pro
          </div>
        </div>

        {/* Main layout */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '280px 1fr',
          gap: 24,
        }}>
          {/* Sidebar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {/* Pet card */}
            <div style={{
              background: 'rgba(26,26,46,0.7)',
              borderRadius: 16,
              padding: 24,
              border: '1px solid rgba(139,92,246,0.15)',
              textAlign: 'center',
            }}>
              {/* Pet name */}
              <div style={{ marginBottom: 16 }}>
                {editingName ? (
                  <div style={{ display: 'flex', gap: 6, justifyContent: 'center' }}>
                    <input
                      type="text"
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleNameSave()}
                      style={{
                        width: 120,
                        padding: '6px 10px',
                        borderRadius: 6,
                        border: '1px solid rgba(139,92,246,0.3)',
                        background: '#0f0f1e',
                        color: '#e5e7eb',
                        fontSize: 12,
                        fontFamily: "'JetBrains Mono', monospace",
                        outline: 'none',
                        textAlign: 'center',
                      }}
                    />
                    <button
                      onClick={handleNameSave}
                      style={{
                        padding: '6px 10px',
                        borderRadius: 6,
                        border: 'none',
                        background: '#8b5cf6',
                        color: 'white',
                        fontSize: 10,
                        cursor: 'pointer',
                        fontFamily: "'Press Start 2P', monospace",
                      }}
                    >
                      OK
                    </button>
                  </div>
                ) : (
                  <div
                    onClick={() => { setEditingName(true); setNewName(pet.name) }}
                    style={{
                      fontSize: 14,
                      fontFamily: "'Press Start 2P', monospace",
                      color: '#e5e7eb',
                      cursor: 'pointer',
                      transition: 'color 0.2s',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = '#a78bfa' }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = '#e5e7eb' }}
                  >
                    {pet.name} ✏️
                  </div>
                )}
              </div>

              {/* Stage label */}
              <div style={{
                fontSize: 10,
                fontFamily: "'Press Start 2P', monospace",
                color: stageInfo?.color || '#a78bfa',
                marginBottom: 16,
              }}>
                {stageInfo?.name}
              </div>

              {/* Pet display */}
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 16 }}>
                <PixelPet stage={pet.stage} level={pet.level} mood={pet.mood} size="md" />
              </div>

              {/* Mood */}
              <div style={{ marginBottom: 16 }}>
                <MoodBadge mood={pet.mood} />
              </div>

              {/* XP Bar */}
              <XPBar xp={pet.xp} xpToNext={pet.xpToNext} level={pet.level} />
            </div>

            {/* Action buttons */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 10,
            }}>
              <button
                onClick={handleFeed}
                style={{
                  padding: '12px 10px',
                  borderRadius: 10,
                  border: '1px solid rgba(52,211,153,0.3)',
                  background: 'rgba(52,211,153,0.1)',
                  color: '#34d399',
                  fontSize: 11,
                  fontFamily: "'Press Start 2P', monospace",
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(52,211,153,0.2)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(52,211,153,0.1)'
                }}
              >
                🍖 Feed
              </button>
              <button
                onClick={handlePet}
                style={{
                  padding: '12px 10px',
                  borderRadius: 10,
                  border: '1px solid rgba(244,114,182,0.3)',
                  background: 'rgba(244,114,182,0.1)',
                  color: '#f472b6',
                  fontSize: 11,
                  fontFamily: "'Press Start 2P', monospace",
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(244,114,182,0.2)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(244,114,182,0.1)'
                }}
              >
                💝 Pet
              </button>
            </div>

            {/* Commit button */}
            <button
              onClick={handleCommit}
              style={{
                padding: '12px 16px',
                borderRadius: 10,
                border: '1px solid rgba(96,165,250,0.3)',
                background: 'rgba(96,165,250,0.1)',
                color: '#60a5fa',
                fontSize: 11,
                fontFamily: "'Press Start 2P', monospace",
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                width: '100%',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(96,165,250,0.2)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(96,165,250,0.1)'
              }}
            >
              📦 Simulate Commits
            </button>

            {/* GitHub connect */}
            <GitHubConnect
              onConnect={handleGitHubConnect}
              connected={!!pet.github}
              currentUsername={pet.github?.username}
            />

            {/* Quick stats */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 10,
            }}>
              <StatCard icon="📦" label="Commits" value={pet.totalCommits} />
              <StatCard icon="⚔️" label="Challenges" value={pet.totalChallenges} />
              <StatCard icon="🔥" label="Streak" value={`${pet.streak}d`} />
              <StatCard icon="🏅" label="Achievements" value={`${achievementProgress.unlocked}/${achievementProgress.total}`} />
            </div>
          </div>

          {/* Main content */}
          <div>
            {/* Tabs */}
            <div style={{
              display: 'flex',
              gap: 4,
              marginBottom: 20,
              background: 'rgba(26,26,46,0.6)',
              borderRadius: 12,
              padding: 4,
              border: '1px solid rgba(139,92,246,0.1)',
            }}>
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    flex: 1,
                    padding: '10px 12px',
                    borderRadius: 8,
                    border: 'none',
                    background: activeTab === tab.id
                      ? 'linear-gradient(135deg, rgba(139,92,246,0.3), rgba(109,40,217,0.2))'
                      : 'transparent',
                    color: activeTab === tab.id ? '#e5e7eb' : '#6b7280',
                    fontSize: 11,
                    fontFamily: "'Press Start 2P', monospace",
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 6,
                  }}
                >
                  <span>{tab.icon}</span>
                  <span style={{ display: 'inline' }}>{tab.label}</span>
                </button>
              ))}
            </div>

            {/* Tab content */}
            <div style={{
              background: 'rgba(26,26,46,0.5)',
              borderRadius: 16,
              padding: 24,
              border: '1px solid rgba(139,92,246,0.1)',
              minHeight: 500,
            }}>
              {activeTab === 'stats' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
                  {/* Stats grid */}
                  <div>
                    <div style={{
                      fontSize: 10,
                      fontFamily: "'Press Start 2P', monospace",
                      color: '#a78bfa',
                      marginBottom: 14,
                    }}>
                      STATISTICS
                    </div>
                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                      gap: 10,
                    }}>
                      <StatCard icon="📦" label="Commits" value={pet.totalCommits} />
                      <StatCard icon="⚔️" label="Challenges" value={pet.totalChallenges} />
                      <StatCard icon="🔥" label="Streak" value={`${pet.streak}d`} />
                      <StatCard icon="🍖" label="Hunger" value={`${Math.round(pet.hunger)}%`} />
                      <StatCard icon="😊" label="Happiness" value={`${Math.round(pet.happiness)}%`} />
                      <StatCard icon="⚡" label="Energy" value={`${Math.round(pet.energy)}%`} />
                      {pet.github && (
                        <>
                          <StatCard icon="👥" label="Followers" value={pet.github.followers} />
                          <StatCard icon="📁" label="Repos" value={pet.github.repos} />
                        </>
                      )}
                    </div>
                  </div>

                  {/* Evolution timeline */}
                  <EvolutionTimeline currentStage={pet.stage} />

                  {/* Activity feed */}
                  <div>
                    <div style={{
                      fontSize: 10,
                      fontFamily: "'Press Start 2P', monospace",
                      color: '#a78bfa',
                      marginBottom: 14,
                    }}>
                      ACTIVITY LOG
                    </div>
                    <ActivityFeed activities={pet.activities} />
                  </div>

                  {/* Achievements */}
                  <Achievements achievements={pet.achievements} />
                </div>
              )}

              {activeTab === 'challenges' && (
                <Challenge level={pet.level} onComplete={handleChallengeComplete} />
              )}

              {activeTab === 'chat' && (
                <PetChat pet={pet} />
              )}

              {activeTab === 'rankings' && (
                <Leaderboard
                  playerName={pet.name}
                  playerLevel={pet.level}
                  playerXP={pet.xp}
                />
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={{
          textAlign: 'center',
          marginTop: 40,
          padding: '20px 0',
          fontSize: 10,
          fontFamily: "'JetBrains Mono', monospace",
          color: '#4b5563',
          borderTop: '1px solid rgba(139,92,246,0.1)',
        }}>
          CodePaw v0.1.0 · Built with Next.js 16 · Powered by Xiaomi MiMo V2.5 Pro
        </div>
      </div>
    </div>
  )
}
