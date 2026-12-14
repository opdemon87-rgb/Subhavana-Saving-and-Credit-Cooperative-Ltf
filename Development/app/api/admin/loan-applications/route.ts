import { prisma } from '@/lib/db'
import { handleErr, ok, requireAdmin } from '@/lib/api'

export async function GET() {
  try {
    const authorization = await requireAdmin()
    if (authorization instanceof Response) return authorization

    const applications = await prisma.loanApplication.findMany({
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        referenceNo: true,
        fullName: true,
        email: true,
        phone: true,
        loanType: true,
        amount: true,
        durationMonths: true,
        purpose: true,
        status: true,
        createdAt: true,
      },
    })

    return ok(applications)
  } catch (error) {
    return handleErr(error)
  }
}
