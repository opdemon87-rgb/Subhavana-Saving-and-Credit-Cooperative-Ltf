import { NextResponse } from 'next/server'
import { ZodError } from 'zod'
import { getSession, isAdminMember } from '@/lib/auth'


export function ok<T>(data: T, status = 200) {
  return NextResponse.json({ data }, { status })
}

export function fail(message: string, status = 400) {
  return NextResponse.json({ error: message }, { status })
}

export function handleErr(error: unknown) {
  if (error instanceof SyntaxError) {
    return fail('Invalid JSON request body')
  }

  if (error instanceof ZodError) {
    return NextResponse.json(
      {
        error: 'Invalid request',
        issues: error.flatten().fieldErrors,
      },
      { status: 400 },
    )
  }

  console.error('API request failed', error)
  return fail('An unexpected error occurred', 500)
}

export async function requireAdmin() {
  const session = await getSession()
  if (!session) return fail('Not authenticated', 401)
  if (!(await isAdminMember(session.sub))) {
    return fail('Admin access required', 403)
  }
  return session
}
