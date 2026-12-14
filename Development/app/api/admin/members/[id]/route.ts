import { z } from 'zod'
import { prisma } from '@/lib/db'
import { fail, handleErr, ok, requireAdmin } from '@/lib/api'

const updateKycSchema = z.object({
  kycStatus: z.enum(['VERIFIED', 'REJECTED']),
})

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const authorization = await requireAdmin()
    if (authorization instanceof Response) return authorization

    const { id } = await params
    const { kycStatus } = updateKycSchema.parse(await request.json())
    const result = await prisma.member.updateMany({
      where: { id, role: 'MEMBER', kycStatus: 'PENDING' },
      data: { kycStatus },
    })

    if (result.count === 0) {
      return fail('Member not found or KYC is no longer pending', 409)
    }

    return ok({ id, kycStatus })
  } catch (error) {
    return handleErr(error)
  }
}
