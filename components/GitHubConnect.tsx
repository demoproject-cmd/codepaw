'use client'

import React, { useState } from 'react'
import type { GitHubData } from '@/lib/pet'

interface GitHubConnectProps {
  onConnect: (data: GitHubData) => void
  connected: boolean
  currentUsername?: string
}

export default function GitHubConnect({ onConnect, connected, currentUsername }: GitHubConnectProps) {
  const [username, setUsername] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleConnect = async () => {
    if (!username.trim()) return
    setLoading(true)
    setError('')

    try {
      const res = await fetch(`https://api.github.com/users/${username.trim()}`)
      if (!res.ok) throw new Error('User not found')
      const data = await res.json()
      onConnect({
        username: data.login,
        avatar: data.avatar_url,
        repos: data.public_repos,
        followers: data.followers,
        following: data.following,
      })
    } catch {
      setError('GitHub user not found')
    } finally {
      setLoading(false)
    }
  }

  if (connected && currentUsername) {
    return (
      <div style={{
        background: 'rgba(26,26,46,0.8)',
        borderRadius: 12,
        padding: 16,
        border: '1px solid rgba(52,211,153,0.3)',
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          marginBottom: 8,
        }}>
          <div style={{
            width: 32,
            height: 32,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #34d399, #10b981)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 16,
          }}>
            ✓
          </div>
          <div>
            <div style={{
              fontSize: 10,
              fontFamily: "'Press Start 2P', monospace",
              color: '#34d399',
            }}>
              CONNECTED
            </div>
            <div style={{
              fontSize: 13,
              fontFamily: "'JetBrains Mono', monospace",
              color: '#d1d5db',
            }}>
              @{currentUsername}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div style={{
      background: 'rgba(26,26,46,0.8)',
      borderRadius: 12,
      padding: 16,
      border: '1px solid rgba(139,92,246,0.2)',
    }}>
      <div style={{
        fontSize: 10,
        fontFamily: "'Press Start 2P', monospace",
        color: '#a78bfa',
        marginBottom: 12,
      }}>
        GITHUB CONNECT
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="GitHub username"
          style={{
            flex: 1,
            padding: '8px 12px',
            borderRadius: 8,
            border: '1px solid rgba(139,92,246,0.3)',
            background: '#0f0f1e',
            color: '#e5e7eb',
            fontSize: 13,
            fontFamily: "'JetBrains Mono', monospace",
            outline: 'none',
          }}
          onKeyDown={(e) => e.key === 'Enter' && handleConnect()}
        />
        <button
          onClick={handleConnect}
          disabled={loading || !username.trim()}
          style={{
            padding: '8px 16px',
            borderRadius: 8,
            border: 'none',
            background: loading ? '#4c1d95' : 'linear-gradient(135deg, #8b5cf6, #6d28d9)',
            color: 'white',
            fontSize: 11,
            fontFamily: "'Press Start 2P', monospace",
            cursor: loading ? 'wait' : 'pointer',
            opacity: !username.trim() ? 0.5 : 1,
            transition: 'all 0.2s ease',
          }}
        >
          {loading ? '...' : 'GO'}
        </button>
      </div>
      {error && (
        <div style={{
          marginTop: 8,
          fontSize: 11,
          color: '#f87171',
          fontFamily: "'JetBrains Mono', monospace",
        }}>
          {error}
        </div>
      )}
    </div>
  )
}
