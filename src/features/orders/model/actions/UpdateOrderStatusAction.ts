'use server'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma/prisma'
import { getServerSession } from 'next-auth'
import { revalidatePath } from 'next/cache'

export const updateOrderStatus = async (orderId: string, newStatus: string) => {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) return { error: 'Не авторизован' }

  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: { service: true },
  })
  if (!order) return { error: 'Заказ не найден' }

  const isClient = order.clientId === session.user.id
  const isProvider = order.service.authorId === session.user.id
  if (!isClient && !isProvider) return { error: 'Нет доступа' }

  await prisma.order.update({
    where: { id: orderId },
    data: { status: newStatus },
  })

  revalidatePath(`/orders/${orderId}`)
  revalidatePath(`/profile/orders`)
  return { success: true }
}
