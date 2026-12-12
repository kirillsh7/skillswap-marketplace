'use server'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma/prisma'
import { getServerSession } from 'next-auth'
import { revalidatePath } from 'next/cache'

export const createReview = async (orderId: string, rating: number, text: string) => {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) return { error: 'Не авторизован' }

  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: { service: true, review: true },
  })

  if (!order) return { error: 'Заказ не найден' }

  if (order.clientId !== session.user.id) return { error: 'Только заказчик может оставить отзыв' }
  if (order.status !== 'COMPLETED') return { error: 'Заказ еще не завершен' }
  if (order.review) return { error: 'Вы уже оставили отзыв' }

  await prisma.review.create({
    data: {
      orderId: order.id,
      rating,
      text,
      authorId: session.user.id,
      targetId: order.service.authorId,
    },
  })

  revalidatePath(`/orders/${orderId}`)
  return { success: true }
}
