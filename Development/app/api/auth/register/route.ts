import { Prisma } from '@prisma/client'
import bcrypt from 'bcryptjs'
import { NextRequest } from 'next/server'
import { prisma } from '@/lib/db'
import { fail, handleErr, ok } from '@/lib/api'
import { createSession } from '@/lib/auth'
import { registerSchema } from '@/lib/validation'

export async function POST(request: NextRequest) {
  try {
    const data = registerSchema.parse(await request.json())
    const passwordHash = await bcrypt.hash(data.password, 12)
    const member = await prisma.member.create({
      data: {
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        passwordHash,
        province: data.province,
        role: 'MEMBER',
        kycStatus: 'PENDING',
      },
      select: { id: true, email: true, fullName: true, role: true },
    })

    await createSession({
      sub: member.id,
      email: member.email,
      role: member.role,
      name: member.fullName,
    })

    return ok(member, 201)
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === 'P2002'
    ) {
      return fail('An account with this email or phone already exists', 409)
    }

    return handleErr(error)
  }
}
