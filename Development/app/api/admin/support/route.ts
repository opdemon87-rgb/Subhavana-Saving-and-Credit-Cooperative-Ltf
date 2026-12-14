import { prisma } from '@/lib/db'
import { handleErr, ok, requireAdmin } from '@/lib/api'

export async function GET() {
  try {
    const authorization = await requireAdmin()
    if (authorization instanceof Response) return authorization

    const requests = await prisma.supportRequest.findMany({
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        ticketNo: true,
        anonymous: true,
        fullName: true,
        email: true,
        phone: true,
        category: true,
        subject: true,
        message: true,
        status: true,
        createdAt: true,
      },
    })

    return ok(requests)
  } catch (error) {
    return handleErr(error)
  }
}
