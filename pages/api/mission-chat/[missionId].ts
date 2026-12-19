import type { Prisma } from '@prisma/client'
import type { NextApiRequest, NextApiResponse } from 'next'
import { requireActiveUser, requirePermission, withTenantApiRoute } from '../../../lib/auth/authorization'
import { permissions } from '../../../lib/auth/permissions'
import { readMissionChatImage } from '../../../lib/dispatch/mission-chat-image'
import { prisma } from '../../../lib/prisma'

export const config = { api: { bodyParser: { sizeLimit: '4300kb' } } }
const metadata = { id: true, authorKind: true, body: true, imageMime: true, createdAt: true } as const
const safeMimes = ['image/png', 'image/jpeg', 'image/webp']

async function handler(req: NextApiRequest, res: NextApiResponse) {
  res.setHeader('Cache-Control', 'private, no-store')
  if (req.method !== 'GET' && req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST')
    return res.status(405).end()
  }
  const user = await requireActiveUser(req, res)
  if (!user) return
  const driver = user.role === 'DRIVER'
  if (driver) {
    if (!user.driverId || !user.enabledModules.includes('PLANNING')) return res.status(403).end()
  } else if (!(await requirePermission(req, res, req.method === 'POST' ? permissions.missionsEdit : permissions.missionsView))) return

  const missionId = req.query.missionId
  const imageId = req.query.image
  if (typeof missionId !== 'string' || !missionId || (imageId !== undefined && typeof imageId !== 'string')) {
    return res.status(400).end()
  }
  const scope = { missionId, organizationId: user.organizationId }
  const missionScope: Prisma.MissionWhereInput = {
    id: missionId,
    organizationId: user.organizationId,
    ...(driver ? {
      assignment: { is: { organizationId: user.organizationId, OR: [
        { driverId: user.driverId },
        { driverId: null, planningRow: { is: { organizationId: user.organizationId, driverId: user.driverId } } },
      ] } },
    } : {}),
  }
  const member = await prisma.mission.findFirst({ where: missionScope, select: { id: true } })
  if (!member) return res.status(404).end()
  const readScope = { ...scope, mission: { is: missionScope } }

  if (req.method === 'GET') {
    if (typeof imageId === 'string') {
      const photo = await prisma.missionChatMessage.findFirst({
        where: { ...readScope, id: imageId },
        select: { imageBytes: true, imageMime: true },
      })
      if (!photo?.imageBytes || !photo.imageMime || !safeMimes.includes(photo.imageMime)) return res.status(404).end()
      res.setHeader('Content-Type', photo.imageMime)
      res.setHeader('X-Content-Type-Options', 'nosniff')
      res.setHeader('Content-Security-Policy', "default-src 'none'; sandbox")
      return res.status(200).send(Buffer.from(photo.imageBytes))
    }
    const items = await prisma.missionChatMessage.findMany({
      where: readScope,
      select: metadata,
      orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
      take: 100,
    })
    return res.status(200).json({ items: items.reverse() })
  }

  if ((req.headers['content-type'] ?? '').split(';')[0].trim() !== 'application/json' || imageId !== undefined) {
    return res.status(415).end()
  }
  const input = req.body
  const body = typeof input?.body === 'string' ? input.body.trim() : ''
  const photo = input?.photo == null ? null : readMissionChatImage(input.photo)
  if (body.length > 2000 || (input?.photo != null && !photo) || (!body && !photo)) return res.status(400).end()
  const item = await prisma.$transaction(async tx => {
    // Recheck the assignment in the transaction before allowing this write.
    const current = await tx.mission.findFirst({ where: missionScope, select: { id: true } })
    if (!current) return null
    return tx.missionChatMessage.create({
      data: {
        ...scope, authorId: user.id, authorKind: driver ? 'DRIVER' : 'DISPATCH',
        body, imageBytes: photo ? new Uint8Array(photo.bytes) : undefined, imageMime: photo?.mime,
      },
      select: metadata,
    })
  }, { isolationLevel: 'Serializable' })
  if (!item) return res.status(404).end()
  return res.status(201).json({ item })
}
export default withTenantApiRoute(handler)
