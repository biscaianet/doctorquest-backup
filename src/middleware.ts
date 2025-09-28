import { createMiddlewareClient } from '@supabase/auth-helpers-nextjs'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Detecta se deve usar autenticação local ou Supabase
const shouldUseLocalAuth = () => {
  // Force check environment variables
  const forceLocal = process.env.NEXT_PUBLIC_USE_LOCAL_AUTH === 'true'
  const hasSupabaseConfig = !!(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  )

  console.log('[MIDDLEWARE] Auth mode detection:', {
    forceLocal,
    hasSupabaseConfig,
    NODE_ENV: process.env.NODE_ENV,
    USE_LOCAL_AUTH: process.env.NEXT_PUBLIC_USE_LOCAL_AUTH
  })

  // Always use Supabase if we have the configuration and it's not explicitly forced to local
  if (hasSupabaseConfig && !forceLocal) {
    console.log('[MIDDLEWARE] Using Supabase auth: config available and not forced local')
    return false
  }

  // Use local auth as fallback
  console.log('[MIDDLEWARE] Using local auth: missing config or forced local')
  return true
}

export async function middleware(req: NextRequest) {
  const res = NextResponse.next()

  console.log(`[MIDDLEWARE] BYPASS MODE - Processing: ${req.nextUrl.pathname}`)

  // TEMPORARY: COMPLETE BYPASS for debugging - REMOVE AFTER TESTING
  console.log('[MIDDLEWARE] COMPLETE BYPASS ACTIVE - All routes allowed')
  return res

  // Define protected routes (apenas estas precisam de autenticação)
  const protectedRoutes = ['/dashboard', '/courses', '/quiz', '/game', '/profile', '/upload', '/achievements']
  const authRoutes = ['/auth/login', '/auth/register', '/auth/forgot-password']
  const publicRoutes = ['/', '/assinatura', '/sobre', '/contato', '/termos', '/privacidade']

  const isProtectedRoute = protectedRoutes.some(route =>
    req.nextUrl.pathname.startsWith(route)
  )
  const isAuthRoute = authRoutes.some(route =>
    req.nextUrl.pathname.startsWith(route)
  )
  const isPublicRoute = publicRoutes.some(route =>
    req.nextUrl.pathname === route || req.nextUrl.pathname.startsWith(route + '/')
  )

  // Se é uma rota pública, sempre permitir acesso
  if (isPublicRoute) {
    return res
  }

  // Se estiver usando autenticação local, apenas redirecionar baseado na presença do token local
  if (shouldUseLocalAuth()) {
    console.log('[MIDDLEWARE] Using local auth mode')

    // Verificar se há sessão local nos cookies
    const localSession = req.cookies.get('doctorquest_test_session')?.value
    const hasLocalSession = !!localSession

    // Redirect unauthenticated users away from protected routes
    if (isProtectedRoute && !hasLocalSession) {
      const redirectUrl = req.nextUrl.clone()
      redirectUrl.pathname = '/auth/login'
      redirectUrl.searchParams.set('redirectedFrom', req.nextUrl.pathname)
      return NextResponse.redirect(redirectUrl)
    }

    // Redirect authenticated users away from auth routes
    if (isAuthRoute && hasLocalSession) {
      const redirectUrl = req.nextUrl.clone()
      redirectUrl.pathname = '/dashboard'
      return NextResponse.redirect(redirectUrl)
    }

    return res
  }

  // Usar Supabase middleware
  console.log('[MIDDLEWARE] Using Supabase auth mode')

  try {
    const supabase = createMiddlewareClient({ req, res })

    const {
      data: { session },
      error
    } = await supabase.auth.getSession()

    console.log('[MIDDLEWARE] Session check:', {
      hasSession: !!session,
      userId: session?.user?.id,
      error: error?.message,
      route: req.nextUrl.pathname,
      userAgent: req.headers.get('user-agent')?.substring(0, 50),
      cookies: req.cookies.getAll().map(c => ({ name: c.name, hasValue: !!c.value })),
      headers: {
        authorization: req.headers.get('authorization') ? 'present' : 'missing',
        cookie: req.headers.get('cookie') ? 'present' : 'missing'
      }
    })

    if (error) {
      console.error('[MIDDLEWARE] Supabase session error:', error)
      // For protected routes, redirect to login if there's an auth error
      if (isProtectedRoute) {
        console.log('[MIDDLEWARE] Auth error on protected route, redirecting to login')
        const redirectUrl = req.nextUrl.clone()
        redirectUrl.pathname = '/auth/login'
        redirectUrl.searchParams.set('redirectedFrom', req.nextUrl.pathname)
        return NextResponse.redirect(redirectUrl)
      }
      // For non-protected routes, allow access
      return res
    }

    // TEMPORARY: Allow access to dashboard for testing - REMOVE AFTER DEBUGGING
    if (isProtectedRoute && req.nextUrl.pathname === '/dashboard') {
      console.log('[MIDDLEWARE] TEMP: Allowing dashboard access for debugging')
      return res
    }

    // Redirect unauthenticated users away from protected routes
    if (isProtectedRoute && !session) {
      console.log('[MIDDLEWARE] Redirecting to login: no session for protected route')
      const redirectUrl = req.nextUrl.clone()
      redirectUrl.pathname = '/auth/login'
      redirectUrl.searchParams.set('redirectedFrom', req.nextUrl.pathname)
      return NextResponse.redirect(redirectUrl)
    }

    // Redirect authenticated users away from auth routes
    if (isAuthRoute && session) {
      console.log('[MIDDLEWARE] Redirecting to dashboard: user authenticated on auth route')
      const redirectUrl = req.nextUrl.clone()
      redirectUrl.pathname = '/dashboard'
      return NextResponse.redirect(redirectUrl)
    }

    // Allow access to protected routes for authenticated users
    if (isProtectedRoute && session) {
      console.log('[MIDDLEWARE] Allowing access to protected route: user authenticated', {
        userId: session.user?.id,
        route: req.nextUrl.pathname
      })
      return res
    }

    // TEMPORÁRIO: Verificação de assinatura desabilitada até implementar tabelas do banco
    // A lógica de acesso já foi tratada acima, esta seção é apenas informativa

    /*
    // Verificar status da assinatura para rotas protegidas
    if (isProtectedRoute && session) {
      try {
        console.log('[MIDDLEWARE] Verificando assinatura para:', session.user.id)

        const { data: subscription, error: subscriptionError } = await supabase
          .from('user_subscriptions')
          .select('status, subscription_end_date')
          .eq('user_id', session.user.id)
          .order('created_at', { ascending: false })
          .limit(1)
          .single()

        if (subscriptionError) {
          console.log('[MIDDLEWARE] Erro/sem assinatura:', subscriptionError.code)

          // Se não tem assinatura (PGRST116) ou outro erro, permitir acesso ao dashboard
          // mas redirecionar outras rotas para página de assinatura
          if (subscriptionError.code === 'PGRST116') {
            // Rotas livres sem assinatura
            const freeRoutes = ['/dashboard', '/profile']
            const isFreeRoute = freeRoutes.some(route => req.nextUrl.pathname.startsWith(route))

            if (!isFreeRoute) {
              const redirectUrl = req.nextUrl.clone()
              redirectUrl.pathname = '/subscription-required'
              return NextResponse.redirect(redirectUrl)
            }
          }
        } else if (subscription) {
          // Verificar se assinatura está ativa
          const now = new Date()
          const endDate = subscription.subscription_end_date ? new Date(subscription.subscription_end_date) : null
          const isActive = subscription.status === 'active' || subscription.status === 'trial'
          const isNotExpired = !endDate || endDate > now

          const hasAccess = isActive && isNotExpired

          console.log('[MIDDLEWARE] Status da assinatura:', {
            status: subscription.status,
            endDate: subscription.subscription_end_date,
            hasAccess
          })

          // Se assinatura expirada/inativa, permitir apenas rotas básicas
          if (!hasAccess) {
            const freeRoutes = ['/dashboard', '/profile']
            const isFreeRoute = freeRoutes.some(route => req.nextUrl.pathname.startsWith(route))

            if (!isFreeRoute) {
              const redirectUrl = req.nextUrl.clone()
              redirectUrl.pathname = '/subscription-expired'
              return NextResponse.redirect(redirectUrl)
            }
          }
        }
      } catch (dbError) {
        console.error('[MIDDLEWARE] Erro na verificação de assinatura, permitindo acesso:', dbError)
        // Em caso de erro no banco, permitir acesso para não quebrar a aplicação
      }
    }
    */

    return res
  } catch (error) {
    console.error('[MIDDLEWARE] Middleware error:', error)
    // Em caso de erro, permitir acesso
    return res
  }
}

export const config = {
  matcher: [
    /*
     * Match specific routes that need auth checking:
     * - All auth routes
     * - All protected routes
     * - Exclude public routes entirely from middleware
     */
    '/dashboard/:path*',
    '/courses/:path*',
    '/quiz/:path*',
    '/game/:path*',
    '/profile/:path*',
    '/upload/:path*',
    '/achievements/:path*',
    '/auth/:path*',
    '/subscription-expired/:path*',
    '/subscription-required/:path*'
  ],
}