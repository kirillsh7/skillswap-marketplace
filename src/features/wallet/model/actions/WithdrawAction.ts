'use server'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma/prisma'
import { getServerSession } from 'next-auth'
import { revalidatePath } from 'next/cache'

export const withdrawFunds = async (amount: number) => {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) return { error: 'Не авторизован' }

  if (amount <= 0) return { error: 'Сумма должна быть больше 0' }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { balance: true },
  })

  if (!user || user.balance < amount) {
    return { error: 'Недостаточно средств на балансе' }
  }

  try {
    await prisma.$transaction([
      prisma.user.update({
        where: { id: session.user.id },
        data: { balance: { decrement: amount } },
      }),
      prisma.transaction.create({
        data: {
          amount: -amount,
          type: 'WITHDRAW',
          description: 'Вывод средств на карту',
          userId: session.user.id,
        },
      }),
    ])

    revalidatePath('/wallet')
    revalidatePath('/profile')
    return { success: true }
  } catch (error) {
    return { error: 'Ошибка при выводе средств' }
  }
}
