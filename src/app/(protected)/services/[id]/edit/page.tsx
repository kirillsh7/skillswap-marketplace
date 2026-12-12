import { prisma } from '@/lib/prisma/prisma'
import { notFound } from 'next/navigation'
import { ServicesForm } from '@/features'

export default async function EditServicePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  const service = await prisma.services.findUnique({
    where: { id },
  })

  if (!service) notFound()

  return (
    <div className='container mx-auto py-8'>
      <h1 className='text-3xl font-bold mb-6'>Редактирование услуги</h1>
      <ServicesForm initialData={service} />
    </div>
  )
}
