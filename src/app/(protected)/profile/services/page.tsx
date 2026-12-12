import { prisma } from '@/lib/prisma/prisma'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { DeleteServiceButton } from '@/features/services/ui/DeleteServiceButton'
import { Edit, Plus } from 'lucide-react'

export default async function MyServicesPage() {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) redirect('/login')

  const services = await prisma.services.findMany({
    where: { authorId: session.user.id },
    orderBy: { createdAt: 'desc' },
  })

  return (
    <div className='container mx-auto py-8 max-w-5xl px-4'>
      <div className='flex items-center justify-between mb-8'>
        <h1 className='text-3xl font-extrabold'>Мои услуги</h1>
        <Link
          href='/services/create'
          className='bg-primary text-white px-4 py-2 rounded-xl flex items-center gap-2'
        >
          <Plus className='w-5 h-5' /> Создать
        </Link>
      </div>

      {services.length === 0 ? (
        <p className='text-on-surface-variant'>У вас пока нет услуг.</p>
      ) : (
        <div className='space-y-4'>
          {services.map(service => (
            <div
              key={service.id}
              className='bg-surface-container-lowest p-4 rounded-2xl flex items-center justify-between shadow-sm border border-outline-variant/30'
            >
              <div>
                <Link
                  href={`/services/${service.id}`}
                  className='font-bold text-lg hover:text-primary'
                >
                  {service.title}
                </Link>
                <p className='text-sm text-on-surface-variant'>
                  {service.categories} / {service.subcategories}
                </p>
                <p className='text-xs text-on-surface-variant mt-1'>
                  {service.published ? 'Опубликовано' : 'Черновик'}
                </p>
              </div>

              <div className='flex items-center gap-2'>
                <Link
                  href={`/services/${service.id}/edit`}
                  className='p-2 text-on-surface-variant hover:bg-surface-container rounded-lg transition-colors'
                >
                  <Edit className='w-5 h-5' />
                </Link>
                <DeleteServiceButton serviceId={service.id} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
