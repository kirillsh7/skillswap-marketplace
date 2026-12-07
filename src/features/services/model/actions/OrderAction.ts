'use server'

import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma/prisma'
import { getServerSession } from 'next-auth'
import { revalidatePath } from 'next/cache'

export const OrderAction = async (serviceId: string, price: number) => {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return { success: false, error: 'Пользователь не авторизован' }
    }

    const newOrder = await prisma.order.create({
      data: {
        clientId: session.user.id,
        serviceId: serviceId,
        price: price,
        status: 'PENDING',
      },
    })

    revalidatePath(`/services/${serviceId}`)

    return { success: true, orderId: newOrder.id }
  } catch (error) {
    console.log(error)
    return { success: false, error: 'Ошибка при создании заказа' }
  }
}
