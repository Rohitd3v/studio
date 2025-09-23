import { createClient } from './client'

export async function promoteUserToAdmin(userId: string) {
  const supabase = createClient()
  
  const { error } = await supabase
    .from('user_profiles')
    .update({ role: 'admin' })
    .eq('id', userId)

  if (error) {
    console.error('Error promoting user to admin:', error)
    return { success: false, error: error.message }
  }

  return { success: true }
}

export async function getCurrentUserRole() {
  const supabase = createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) {
    return { role: null, user: null }
  }

  const { data: profile } = await supabase
    .from('user_profiles')
    .select('role')
    .eq('id', user.id)
    .single()

  return { role: profile?.role || 'user', user }
}
