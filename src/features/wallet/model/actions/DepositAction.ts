'use server'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma/prisma'
import { getServerSession } from 'next-auth'
import { revalidatePath } from 'next/cache'

export const depositFunds = async (amount: number) => {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) return { error: 'Не авторизован' }

  if (amount <= 0) return { error: 'Сумма должна быть больше 0' }

  await prisma.$transaction([
    prisma.user.update({
      where: { id: session.user.id },
      data: { balance: { increment: amount } },
    }),
    prisma.transaction.create({
      data: {
        amount: amount,
        type: 'DEPOSIT',
        description: 'Пополнение кошелька',
        userId: session.user.id,
      },
    }),
  ])

  revalidatePath('/profile')
  revalidatePath('/')

  return { success: true }
}
