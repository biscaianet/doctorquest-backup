import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url)
  const code = requestUrl.searchParams.get('code')
  const origin = requestUrl.origin

  if (code) {
    const supabase = createClient()

    try {
      const { data, error } = await supabase.auth.exchangeCodeForSession(code)

      if (error) {
        console.error('OAuth callback error:', error)
        return NextResponse.redirect(`${origin}/auth/login?error=oauth_error`)
      }

      if (data.session) {
        console.log('OAuth successful, redirecting to dashboard')
        return NextResponse.redirect(`${origin}/dashboard`)
      }
    } catch (err) {
      console.error('OAuth callback exception:', err)
      return NextResponse.redirect(`${origin}/auth/login?error=oauth_error`)
    }
  }

  console.log('No code provided in OAuth callback')
  return NextResponse.redirect(`${origin}/auth/login?error=oauth_error`)
}