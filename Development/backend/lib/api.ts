import { NextResponse } from 'next/server'
import { ZodError } from 'zod'

export const ok = <T>(data: T, status = 200) =>
  NextResponse.json({ ok: true, data }, { status })

export const fail = (error: string, status = 400, extra?: object) =>
  NextResponse.json({ ok: false, error, ...extra }, { status })

export function handleErr(e: unknown) {
  if (e instanceof ZodError)
    return fail('Validation failed', 422, { issues: e.flatten().fieldErrors })
  console.error(e)
  return fail('Server error', 500)
}