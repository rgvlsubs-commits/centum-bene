import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    'Supabase credentials not found. Please create a .env.local file with:\n' +
    'VITE_SUPABASE_URL=your_supabase_url\n' +
    'VITE_SUPABASE_ANON_KEY=your_supabase_anon_key\n\n' +
    'The app will run in demo mode with localStorage.'
  )
}

export const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null

export const isSupabaseConfigured = () => !!supabase

// Auth helpers
export const auth = {
  signUp: async (email, password, metadata = {}) => {
    if (!supabase) throw new Error('Supabase not configured')
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: metadata }
    })
    if (error) throw error
    return data
  },

  signIn: async (email, password) => {
    if (!supabase) throw new Error('Supabase not configured')
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    })
    if (error) throw error
    return data
  },

  signOut: async () => {
    if (!supabase) throw new Error('Supabase not configured')
    const { error } = await supabase.auth.signOut()
    if (error) throw error
  },

  getSession: async () => {
    if (!supabase) return null
    const { data: { session } } = await supabase.auth.getSession()
    return session
  },

  getUser: async () => {
    if (!supabase) return null
    const { data: { user } } = await supabase.auth.getUser()
    return user
  },

  onAuthStateChange: (callback) => {
    if (!supabase) return { data: { subscription: { unsubscribe: () => {} } } }
    return supabase.auth.onAuthStateChange(callback)
  }
}

// Database helpers
export const db = {
  // Groups
  createGroup: async (name, creatorId) => {
    if (!supabase) throw new Error('Supabase not configured')

    // Generate unique 6-character code
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
    let code = ''
    for (let i = 0; i < 6; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length))
    }

    const { data, error } = await supabase
      .from('groups')
      .insert({ name, code, created_by: creatorId })
      .select()
      .single()

    if (error) throw error

    // Add creator as member
    await supabase
      .from('group_members')
      .insert({ group_id: data.id, user_id: creatorId })

    return data
  },

  joinGroup: async (code, userId) => {
    if (!supabase) throw new Error('Supabase not configured')

    // Find group by code
    const { data: group, error: findError } = await supabase
      .from('groups')
      .select('*')
      .eq('code', code.toUpperCase())
      .single()

    if (findError) throw new Error('Group not found')

    // Add user as member
    const { error: joinError } = await supabase
      .from('group_members')
      .insert({ group_id: group.id, user_id: userId })

    if (joinError && joinError.code !== '23505') throw joinError // Ignore duplicate

    return group
  },

  getGroup: async (groupId) => {
    if (!supabase) throw new Error('Supabase not configured')

    const { data, error } = await supabase
      .from('groups')
      .select(`
        *,
        members:group_members(
          user:users(id, name, avatar_url)
        )
      `)
      .eq('id', groupId)
      .single()

    if (error) throw error
    return data
  },

  // Check-ins
  submitDailyCheckIn: async (userId, checkInData) => {
    if (!supabase) throw new Error('Supabase not configured')

    const { data, error } = await supabase
      .from('daily_check_ins')
      .insert({
        user_id: userId,
        date: new Date().toISOString().split('T')[0],
        ...checkInData
      })
      .select()
      .single()

    if (error) throw error
    return data
  },

  submitWeeklyCheckIn: async (userId, checkInData) => {
    if (!supabase) throw new Error('Supabase not configured')

    const { data, error } = await supabase
      .from('weekly_check_ins')
      .insert({
        user_id: userId,
        week_start: getWeekStart(),
        ...checkInData
      })
      .select()
      .single()

    if (error) throw error
    return data
  },

  // Rankings
  getGroupRankings: async (groupId) => {
    if (!supabase) throw new Error('Supabase not configured')

    const { data, error } = await supabase
      .from('rankings')
      .select(`
        *,
        user:users(id, name, avatar_url)
      `)
      .eq('group_id', groupId)
      .order('total_score', { ascending: false })

    if (error) throw error
    return data
  },

  // User profile
  getUserProfile: async (userId) => {
    if (!supabase) throw new Error('Supabase not configured')

    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', userId)
      .single()

    if (error) throw error
    return data
  },

  updateUserProfile: async (userId, updates) => {
    if (!supabase) throw new Error('Supabase not configured')

    const { data, error } = await supabase
      .from('users')
      .update(updates)
      .eq('id', userId)
      .select()
      .single()

    if (error) throw error
    return data
  }
}

// Helper to get the start of the current week (Monday)
function getWeekStart() {
  const now = new Date()
  const day = now.getDay()
  const diff = now.getDate() - day + (day === 0 ? -6 : 1)
  const monday = new Date(now.setDate(diff))
  return monday.toISOString().split('T')[0]
}

export default supabase
