import { z } from 'zod'
import { prisma } from '@/lib/db'
import { fail, handleErr, ok, requireAdmin } from '@/lib/api'

const updateStatusSchema = z.object({
  status: z.enum(['UNDER_REVIEW', 'APPROVED', 'REJECTED']),
})

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const authorization = await requireAdmin()
    if (authorization instanceof Response) return authorization

    const { id } = await params
    const { status } = updateStatusSchema.parse(await request.json())
    const result = await prisma.loanApplication.updateMany({
      where: { id, status: { in: ['SUBMITTED', 'UNDER_REVIEW'] } },
      data: { status },
    })

    if (result.count === 0) {
      return fail('Application not found or already finalized', 409)
    }

    return ok({ id, status })
  } catch (error) {
    return handleErr(error)
  }
}
