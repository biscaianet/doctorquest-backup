import { createServerComponentClient } from '@supabase/auth-helpers-nextjs'
import { cookies } from 'next/headers'
import type { Database } from './types'

// Server-side Supabase client (server components only)
export const createServerClient = () =>
  createServerComponentClient<Database>({ cookies })