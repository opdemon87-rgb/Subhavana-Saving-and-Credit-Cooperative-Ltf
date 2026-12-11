import { prisma } from '@/lib/db'
import { handleErr, ok, requireAdmin } from '@/lib/api'

export async function GET() {
  try {
    const authorization = await requireAdmin()
    if (authorization instanceof Response) return authorization

    const members = await prisma.member.findMany({
      orderBy: { memberSince: 'desc' },
      select: {
        id: true,
        fullName: true,
        email: true,
        phone: true,
        province: true,
        role: true,
        kycStatus: true,
        memberSince: true,
      },
    })

    return ok(members)
  } catch (error) {
    return handleErr(error)
  }
}
