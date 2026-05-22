// CodePaw — Pet State Management
// Gamified developer pet with evolution, mood, and activity tracking

export type EvolutionStage = 'egg' | 'baby' | 'junior' | 'senior' | 'legend'
export type PetMood = 'happy' | 'hungry' | 'sleepy' | 'excited'

export interface Activity {
  id: string
  icon: string
  description: string
  xpEarned: number
  timestamp: number
}

export interface GitHubData {
  username: string
  avatar: string
  repos: number
  followers: number
  following: number
}

export interface Achievement {
  id: string
  name: string
  icon: string
  description: string
  unlocked: boolean
  progress: number
  maxProgress: number
}

export interface PetState {
  name: string
  stage: EvolutionStage
  level: number
  xp: number
  xpToNext: number
  mood: PetMood
  hunger: number
  happiness: number
  energy: number
  totalCommits: number
  totalChallenges: number
  streak: number
  lastFed: number
  lastPetted: number
  github: GitHubData | null
  activities: Activity[]
  achievements: Achievement[]
  createdAt: number
}

export const STAGES: { stage: EvolutionStage; name: string; minLevel: number; maxLevel: number; color: string }[] = [
  { stage: 'egg', name: 'Mystery Egg', minLevel: 1, maxLevel: 5, color: '#a78bfa' },
  { stage: 'baby', name: 'Code Hatchling', minLevel: 6, maxLevel: 15, color: '#34d399' },
  { stage: 'junior', name: 'Junior Dev', minLevel: 16, maxLevel: 30, color: '#60a5fa' },
  { stage: 'senior', name: 'Senior Hero', minLevel: 31, maxLevel: 50, color: '#f59e0b' },
  { stage: 'legend', name: 'Legendary Coder', minLevel: 51, maxLevel: 100, color: '#ef4444' },
]

const CHALLENGE_THEMES = [
  'binary search', 'linked lists', 'binary trees', 'dynamic programming',
  'sorting algorithms', 'graph traversal', 'hash maps', 'stacks and queues',
  'recursion', 'greedy algorithms', 'string manipulation', 'array processing',
  'bit manipulation', 'backtracking', 'memoization', 'graph shortest path',
  'heap operations', 'trie data structure', 'union-find', 'topological sort',
  'segment trees', 'sliding window', 'two pointers', 'divide and conquer',
]

const ACHIEVEMENT_DEFS: Omit<Achievement, 'unlocked' | 'progress'>[] = [
  { id: 'first_commit', name: 'First Commit', icon: '🌱', description: 'Make your first commit', maxProgress: 1 },
  { id: 'ten_commits', name: 'Getting Started', icon: '💪', description: 'Make 10 commits', maxProgress: 10 },
  { id: 'first_challenge', name: 'Challenge Accepted', icon: '⚔️', description: 'Complete your first challenge', maxProgress: 1 },
  { id: 'five_challenges', name: 'Problem Solver', icon: '🧩', description: 'Complete 5 challenges', maxProgress: 5 },
  { id: 'ten_challenges', name: 'Code Warrior', icon: '🛡️', description: 'Complete 10 challenges', maxProgress: 10 },
  { id: 'hatch_egg', name: 'Hatched!', icon: '🐣', description: 'Evolve past egg stage', maxProgress: 1 },
  { id: 'reach_junior', name: 'Junior Dev', icon: '🚀', description: 'Reach Junior stage', maxProgress: 1 },
  { id: 'reach_senior', name: 'Senior Hero', icon: '🏆', description: 'Reach Senior stage', maxProgress: 1 },
  { id: 'reach_legend', name: 'Legendary', icon: '👑', description: 'Reach Legend stage', maxProgress: 1 },
  { id: 'github_connected', name: 'Connected', icon: '🔗', description: 'Connect your GitHub account', maxProgress: 1 },
]

const STORAGE_KEY = 'codepaw_pet_state'

export function calculateXPToNext(level: number): number {
  return Math.floor(50 * Math.pow(1.3, level - 1))
}

export function getStage(level: number): EvolutionStage {
  for (const s of STAGES) {
    if (level >= s.minLevel && level <= s.maxLevel) return s.stage
  }
  return 'legend'
}

export function calculateMood(pet: PetState): PetMood {
  if (pet.hunger < 20) return 'hungry'
  if (pet.energy < 20) return 'sleepy'
  if (pet.happiness > 80) return 'excited'
  return 'happy'
}

function createActivity(icon: string, description: string, xpEarned: number): Activity {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
    icon,
    description,
    xpEarned,
    timestamp: Date.now(),
  }
}

function initAchievements(): Achievement[] {
  return ACHIEVEMENT_DEFS.map((def) => ({
    ...def,
    unlocked: false,
    progress: 0,
  }))
}

export function createDefaultPet(): PetState {
  return {
    name: 'CodePaw',
    stage: 'egg',
    level: 1,
    xp: 0,
    xpToNext: calculateXPToNext(1),
    mood: 'happy',
    hunger: 100,
    happiness: 80,
    energy: 100,
    totalCommits: 0,
    totalChallenges: 0,
    streak: 0,
    lastFed: Date.now(),
    lastPetted: Date.now(),
    github: null,
    activities: [],
    achievements: initAchievements(),
    createdAt: Date.now(),
  }
}

export function loadPet(): PetState {
  if (typeof window === 'undefined') return createDefaultPet()
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return createDefaultPet()
    const parsed = JSON.parse(raw) as PetState
    // Merge with defaults for new fields
    return { ...createDefaultPet(), ...parsed, achievements: parsed.achievements || initAchievements() }
  } catch {
    return createDefaultPet()
  }
}

export function savePet(pet: PetState): void {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(pet))
  } catch {
    // Storage full or unavailable
  }
}

function addXP(pet: PetState, amount: number): PetState {
  let { xp, level, xpToNext, stage } = pet
  xp += amount

  while (xp >= xpToNext && level < 100) {
    xp -= xpToNext
    level += 1
    xpToNext = calculateXPToNext(level)
    stage = getStage(level)
  }

  return { ...pet, xp, level, xpToNext, stage }
}

function updateAchievement(pet: PetState, id: string): PetState {
  const achievements = pet.achievements.map((a) => {
    if (a.id !== id) return a
    const progress = Math.min(a.progress + 1, a.maxProgress)
    return { ...a, progress, unlocked: progress >= a.maxProgress }
  })
  return { ...pet, achievements }
}

export function addCommits(pet: PetState, count: number = 1): PetState {
  const xpEarned = count * 5
  let updated = addXP(pet, xpEarned)
  updated.totalCommits += count

  const activity = createActivity('📦', `Pushed ${count} commit${count > 1 ? 's' : ''}`, xpEarned)
  updated.activities = [activity, ...updated.activities].slice(0, 50)

  updated = updateAchievement(updated, 'first_commit')
  if (updated.totalCommits >= 10) updated = updateAchievement(updated, 'ten_commits')

  updated.mood = calculateMood(updated)
  return updated
}

export function completeChallenge(pet: PetState): PetState {
  const xpEarned = 25
  let updated = addXP(pet, xpEarned)
  updated.totalChallenges += 1

  const activity = createActivity('⚔️', 'Completed a coding challenge', xpEarned)
  updated.activities = [activity, ...updated.activities].slice(0, 50)

  updated = updateAchievement(updated, 'first_challenge')
  if (updated.totalChallenges >= 5) updated = updateAchievement(updated, 'five_challenges')
  if (updated.totalChallenges >= 10) updated = updateAchievement(updated, 'ten_challenges')

  updated.mood = calculateMood(updated)
  return updated
}

export function feedPet(pet: PetState): PetState {
  const updated = {
    ...pet,
    hunger: Math.min(100, pet.hunger + 25),
    happiness: Math.min(100, pet.happiness + 5),
    lastFed: Date.now(),
  }

  const activity = createActivity('🍖', 'Fed your pet', 2)
  updated.activities = [activity, ...updated.activities].slice(0, 50)
  updated.mood = calculateMood(updated)

  return addXP(updated, 2)
}

export function petPet(pet: PetState): PetState {
  const updated = {
    ...pet,
    happiness: Math.min(100, pet.happiness + 15),
    energy: Math.min(100, pet.energy + 5),
    lastPetted: Date.now(),
  }

  const activity = createActivity('💝', 'Gave your pet some love', 1)
  updated.activities = [activity, ...updated.activities].slice(0, 50)
  updated.mood = calculateMood(updated)

  return addXP(updated, 1)
}

export function getChallengeThemes(): string[] {
  const shuffled = [...CHALLENGE_THEMES].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, 4)
}

export function getAchievementProgress(pet: PetState): { unlocked: number; total: number } {
  const unlocked = pet.achievements.filter((a) => a.unlocked).length
  return { unlocked, total: pet.achievements.length }
}
