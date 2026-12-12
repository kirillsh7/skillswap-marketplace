'use server'

import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma/prisma'
import { getServerSession } from 'next-auth'
import { revalidatePath } from 'next/cache'

export const sendMessage = async (orderId: string, text: string) => {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) return { success: false, error: 'Не авторизован' }

    const message = await prisma.message.create({
      data: {
        text,
        orderId,
        senderId: session.user.id,
      },
    })

    revalidatePath(`/orders/${orderId}`)
    return { success: true, message }
  } catch (error) {
    return { success: false, error: 'Ошибка отправки' }
  }
}
