'use server'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma/prisma'
import { getServerSession } from 'next-auth'
import { revalidatePath } from 'next/cache'

export const updateService = async (serviceId: string, formData: FormData) => {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) return { error: 'Не авторизован' }

  const existing = await prisma.services.findUnique({ where: { id: serviceId } })
  if (!existing || existing.authorId !== session.user.id) return { error: 'Нет прав' }

  const title = formData.get('title') as string
  const categories = formData.get('categories') as string
  const subcategories = formData.get('subcategories') as string
  const description = formData.get('description') as string
  const tagsJson = (formData.get('tags') as string) || '[]'
  const packagesJson = (formData.get('packages') as string) || '[]'
  const faqJson = (formData.get('faq') as string) || '[]'

  await prisma.services.update({
    where: { id: serviceId },
    data: {
      title,
      categories,
      subcategories,
      description,
      tags: JSON.parse(tagsJson),
      packages: JSON.parse(packagesJson),
      faq: JSON.parse(faqJson),
    },
  })

  revalidatePath(`/services/${serviceId}`)
  revalidatePath('/profile/services')
  return { success: true }
}
