'use server'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma/prisma'
import { getServerSession } from 'next-auth'
import { revalidatePath } from 'next/cache'

export const deleteService = async (serviceId: string) => {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) return { error: 'Не авторизован' }

  const service = await prisma.services.findUnique({
    where: { id: serviceId },
  })
  if (!service || service.authorId !== session.user.id) {
    return { error: 'Услуга не найдена или нет прав' }
  }

  try {
    await prisma.services.delete({ where: { id: serviceId } })
    revalidatePath('/profile/services')
    return { success: true }
  } catch (error) {
    return { error: 'Нельзя удалить услугу, на которую уже есть заказы' }
  }
}
